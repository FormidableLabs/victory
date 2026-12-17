import {
  Collection,
  Data,
  Domain,
  Helpers,
  LabelHelpers,
  Scale,
  VictoryClipContainer,
} from "victory-core";
import { getBarWidth } from "./bar-helper-methods";

export const getBarPosition = (props, datum) => {
  const getDefaultMin = (axis) => {
    const defaultZero =
      Scale.getType(props.scale[axis]) === "log"
        ? 1 / Number.MAX_SAFE_INTEGER
        : 0;
    let defaultMin = defaultZero;
    const minY = Collection.getMinValue(props.domain[axis]) as number;
    const maxY = Collection.getMaxValue(props.domain[axis]) as number;

    if (minY < 0 && maxY <= 0) {
      defaultMin = maxY;
    } else if (minY >= 0 && maxY > 0) {
      defaultMin = minY;
    }

    return datum[`_${axis}`] instanceof Date
      ? new Date(defaultMin)
      : defaultMin;
  };
  const _y0 = datum._y0 === undefined ? getDefaultMin("y") : datum._y0;
  const _x0 = datum._x0 === undefined ? getDefaultMin("x") : datum._x0;
  return Helpers.scalePoint(props, Object.assign({}, datum, { _y0, _x0 }));
};

const getCalculatedValues = (props) => {
  const { polar } = props;
  const defaultStyles = Helpers.getDefaultStyles(props, "bar");
  const style = !props.disableInlineStyles
    ? Helpers.getStyles(props.style, defaultStyles)
    : {};
  const range = props.range || {
    x: Helpers.getRange(props, "x"),
    y: Helpers.getRange(props, "y"),
  };
  const domain = {
    x: Domain.getDomainWithZero(props, "x"),
    y: Domain.getDomainWithZero(props, "y"),
  };
  const scale = {
    x: Scale.getBaseScale(props, "x")
      .domain(domain.x)
      .range(props.horizontal ? range.y : range.x),
    y: Scale.getBaseScale(props, "y")
      .domain(domain.y)
      .range(props.horizontal ? range.x : range.y),
  };
  const origin = polar
    ? props.origin || Helpers.getPolarOrigin(props)
    : undefined;

  // Normalize input baselines before the domain formatter can mark a bar as
  // out of range with null. The position helper must retain that marker.
  const points = Data.getData(props).map((datum) =>
    datum._x0 === null || datum._y0 === null
      ? {
          ...datum,
          _x0: datum._x0 === null ? undefined : datum._x0,
          _y0: datum._y0 === null ? undefined : datum._y0,
        }
      : datum,
  );
  let data = Data.formatDataFromDomain(points, domain, 0);

  // when inside a zoom container, reset the _x and _y properties of each datum to the original
  // x and y property values so they will not be clipped. See https://github.com/FormidableLabs/victory/pull/2970
  if (props.groupComponent?.type === VictoryClipContainer) {
    data = data.map((datum) => ({ ...datum, _x: datum.x, _y: datum.y }));
  }

  return { style, data, scale, domain, origin };
};

const getSeriesBarWidth = (props) => {
  const { barRatio, barWidth, data, polar, scale, style } = props;
  if (
    polar ||
    barWidth ||
    style.data?.width ||
    barRatio > 1 ||
    data.length < 2
  ) {
    return barWidth;
  }

  // Missing x values can put neighboring bars closer than the count-based width.
  const positions = data
    .map((datum) => scale.x(datum._x1 ?? datum._x))
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  let spacing = Infinity;
  for (let i = 1; i < positions.length; i++) {
    const gap = positions[i] - positions[i - 1];
    if (gap > 0) {
      spacing = Math.min(spacing, gap);
    }
  }

  const width = getBarWidth(undefined, { data, scale, barRatio, style: {} });
  return width > spacing ? Math.max(1, spacing * (barRatio || 0.5)) : barWidth;
};

export const getBaseProps = (initialProps, fallbackProps) => {
  const modifiedProps = Helpers.modifyProps(initialProps, fallbackProps, "bar");
  const props = Object.assign(
    {},
    modifiedProps,
    getCalculatedValues(modifiedProps),
  );
  const {
    alignment,
    barRatio,
    cornerRadius,
    data,
    disableInlineStyles,
    domain,
    events,
    height,
    horizontal,
    origin,
    padding,
    polar,
    scale,
    sharedEvents,
    standalone,
    style,
    theme,
    width,
    labels,
    name,
    getPath,
  } = props;
  const barWidth = getSeriesBarWidth(props);
  const initialChildProps = {
    parent: {
      horizontal,
      domain,
      scale,
      width,
      height,
      data,
      standalone,
      name,
      theme,
      polar,
      origin,
      padding,
      style: style.parent,
    },
  };

  return data.reduce((childProps, datum, index) => {
    const eventKey = !Helpers.isNil(datum.eventKey) ? datum.eventKey : index;
    const { x, y, y0, x0 } = getBarPosition(props, datum);

    const dataProps = {
      alignment,
      barRatio,
      barWidth,
      cornerRadius,
      data,
      datum,
      disableInlineStyles,
      getPath,
      horizontal,
      index,
      polar,
      origin,
      scale,
      style: style.data,
      width,
      height,
      x,
      y,
      y0,
      x0,
    };

    childProps[eventKey] = {
      data: dataProps,
    };

    const text = LabelHelpers.getText(props, datum, index);
    if (
      (text !== undefined && text !== null) ||
      (labels && (events || sharedEvents))
    ) {
      childProps[eventKey].labels = LabelHelpers.getProps(props, index);
    }

    return childProps;
  }, initialChildProps);
};
