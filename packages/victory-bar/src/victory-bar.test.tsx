import * as React from "react";
import { act, render, fireEvent, screen } from "@testing-library/react";
import { VictoryChart } from "victory-chart";
import {
  Helpers,
  Timer,
  TimerContext,
  Transitions,
  VictoryClipContainer,
} from "victory-core";

import { isBar, getBarHeight } from "../../../test/helpers";
import { Bar } from "./bar";
import { VictoryBar } from "./victory-bar";

describe("components/victory-bar", () => {
  describe("default component rendering", () => {
    it("uses the default baseline for a null range endpoint", () => {
      const bar = (y0: number | null) => (
        <VictoryBar
          data={[{ x: 1, y: -8, y0 }]}
          domain={{ x: [0, 2], y: [-10, -2] }}
        />
      );
      const { container, rerender } = render(bar(-2));
      const expected = container.querySelector("path")?.getAttribute("d");
      expect(getBarHeight(expected ?? null)).toBeGreaterThan(0);

      rerender(bar(null));
      expect(container.querySelector("path")?.getAttribute("d")).toBe(expected);
    });

    it("uses the default baseline for a null y0 in a positive domain", () => {
      const bar = (y0: number | null) => (
        <VictoryBar
          data={[{ x: 1, y: 4, y0 }]}
          domain={{ x: [0, 2], y: [0, 10] }}
        />
      );
      const { container, rerender } = render(bar(0));
      const expected = container.querySelector("path")?.getAttribute("d");
      expect(getBarHeight(expected ?? null)).toBeGreaterThan(0);

      rerender(bar(null));
      expect(container.querySelector("path")?.getAttribute("d")).toBe(expected);
    });

    it("keeps a bar above the y domain empty inside a zoom container", () => {
      const { container } = render(
        <VictoryBar
          groupComponent={<VictoryClipContainer />}
          data={[{ x: 1, y: 12, y0: 11 }]}
          domain={{ x: [0, 2], y: [5, 10] }}
        />,
      );
      const path = container.querySelector("path");
      expect(path).not.toBeNull();
      expect(getBarHeight(path?.getAttribute("d") ?? null)).toBe(0);
    });

    it("renders finite paths for the animations guide's exit transition", () => {
      const before = vi.fn(() => ({ _y: 0, fill: "orange", label: "BYE" }));
      const animate = { duration: 500, onExit: { duration: 500, before } };
      const previous = (
        <VictoryBar
          animate={animate}
          data={[
            { x: 1, y: 4 },
            { x: 2, y: 9 },
            { x: 3, y: 6 },
          ]}
        />
      );
      const next = <VictoryBar animate={animate} data={[{ x: 1, y: 3 }]} />;
      const transition = Transitions.getInitialTransitionState(previous, next);
      expect(transition.nodesWillExit).toBe(true);
      const getTransitionProps = Transitions.getTransitionPropsFactory(
        { animate },
        { ...transition, nodesDoneLoad: true },
        vi.fn(),
      );
      const exiting = getTransitionProps(previous, 0);
      expect(before).toHaveBeenCalledTimes(2);
      expect(
        exiting.data.filter((datum) => datum.label === "BYE"),
      ).toHaveLength(2);

      const { container } = render(
        <VictoryBar data={exiting.data} domain={{ x: [0, 4], y: [2, 10] }} />,
      );
      const paths = [...container.querySelectorAll("path")];
      expect(paths.length).toBeGreaterThan(0);
      for (const path of paths) {
        expect(path.getAttribute("d")).toMatch(/^M/);
        expect(path.getAttribute("d")).not.toMatch(/undefined|NaN|Infinity/);
      }
    });

    it("keeps intermediate paths finite when data shrinks after load", () => {
      const timers = {
        animationTimer: new Timer(),
        transitionTimer: new Timer(),
      };
      // Step the chart without waiting for real animation frames.
      const frames = new Map<number, (elapsed: number) => void>();
      let id = 0;
      timers.animationTimer.subscribe = (callback, duration) => {
        frames.set(++id, (elapsed) => callback(elapsed, duration));
        return id;
      };
      timers.animationTimer.unsubscribe = (key) => frames.delete(key);
      const tick = (elapsed: number) => {
        act(() => {
          for (const frame of [...frames.values()]) frame(elapsed);
        });
      };

      const chart = (ys: number[]) => (
        <TimerContext.Provider value={timers}>
          <VictoryChart animate={{ duration: 500 }}>
            <VictoryBar
              data={ys.map((y, x) => ({ x, y }))}
              animate={{ onExit: { duration: 500, before: () => ({ _y: 0 }) } }}
            />
          </VictoryChart>
        </TimerContext.Provider>
      );

      const { container, rerender } = render(chart([3, 4, 8]));
      // Finish the axes and then the bars, as in the Animations guide.
      tick(1000);
      tick(2000);
      const lastBar = () =>
        container.querySelectorAll("path")[2].getAttribute("d");
      const initialHeight = getBarHeight(lastBar());
      rerender(chart([3, 4]));
      tick(250);
      const exiting = lastBar();
      expect(exiting).not.toMatch(/undefined|NaN|Infinity/);
      expect(getBarHeight(exiting)).toBeGreaterThan(0);
      expect(getBarHeight(exiting)).toBeLessThan(initialHeight);
    });

    it.each(["onLoad", "onEnter"] as const)(
      "starts both endpoints of range bars at zero on %s",
      (transition) => {
        const { before } = VictoryBar.defaultTransitions[transition];
        expect(before({ _y: 8, _y0: 2, _y1: 8 })).toEqual({
          _y: 0,
          _y0: 0,
          _y1: 0,
        });
      },
    );

    it("attaches safe user props to the container component", () => {
      render(
        <VictoryBar
          data-testid="victory-bar"
          aria-label="Chart"
          unsafe-prop="test"
        />,
      );

      const container = screen.getByTestId("victory-bar");
      expect(screen.getByLabelText("Chart")).toBeDefined();
      expect(container).not.toHaveAttribute("unsafe-prop");
      expect(container.tagName).toEqual("svg");
    });

    it("attaches safe user props to the group component if the component is rendered inside a VictoryChart", () => {
      render(
        <VictoryBar
          data-testid="victory-bar"
          aria-label="Chart"
          unsafe-prop="test"
        />,
        { wrapper: VictoryChart },
      );

      const container = screen.getByTestId("victory-bar");
      expect(screen.getByLabelText("Chart")).toBeDefined();
      expect(container).not.toHaveAttribute("unsafe-prop");
      expect(container.tagName).toEqual("g");
    });

    it("renders an svg with the correct width and height", () => {
      const { container } = render(<VictoryBar />);
      const svg = container.querySelector("svg");
      expect(svg?.getAttribute("style")).toContain("width: 100%; height: 100%");
    });

    it("renders an svg with the correct viewBox", () => {
      const { container } = render(<VictoryBar />);
      const svg = container.querySelector("svg");
      const viewBoxValue = `0 0 ${450} ${300}`;
      expect(svg?.getAttribute("viewBox")).toEqual(viewBoxValue);
    });

    it("renders 4 bars", () => {
      const { container } = render(<VictoryBar />);
      const bars = container.querySelectorAll("path");
      expect(bars.length).toEqual(4);
    });

    it("renders each bar as a rectangle", () => {
      const { container } = render(<VictoryBar />);
      const barCommandStrings = Array.from(
        container.querySelectorAll("path"),
      ).map((bar) => bar.getAttribute("d"));
      barCommandStrings.forEach((commandString) => {
        expect(isBar(commandString)).toBeTruthy();
      });
    });
  });

  describe("rendering data", () => {
    it("renders bars for {x, y} shaped data (default)", () => {
      const data = Helpers.range(10).map((i) => ({ x: i, y: i }));
      const { container } = render(<VictoryBar data={data} />);
      const bars = container.querySelectorAll("path");
      expect(bars.length).toEqual(10);
    });

    it("renders ordered bars when sortKey is passed", () => {
      const data = Helpers.range(5)
        .map((i) => ({ x: i, y: i }))
        .reverse();
      const { container } = render(<VictoryBar data={data} sortKey="x" />);
      const barHeight = Array.from(container.querySelectorAll("path")).map(
        (bar) => {
          const commandString = bar.getAttribute("d");
          return getBarHeight(commandString);
        },
      );

      const ascendingBars = [...barHeight].sort((a, b) => a - b);

      expect(barHeight).toEqual(ascendingBars);
    });

    it("renders reverse ordered bars when sortOrder is descending", () => {
      const data = Helpers.range(5)
        .map((i) => ({ x: i, y: i }))
        .reverse();
      const { container } = render(
        <VictoryBar data={data} sortKey="x" sortOrder="descending" />,
      );
      const barHeight = Array.from(container.querySelectorAll("path")).map(
        (bar) => {
          const commandString = bar.getAttribute("d");
          return getBarHeight(commandString);
        },
      );
      const descendingBars = [...barHeight].sort((a, b) => b - a);

      expect(barHeight).toEqual(descendingBars);
    });

    it("renders bars for array-shaped data", () => {
      const data = Helpers.range(20).map((i) => [i, i]);
      const { container } = render(<VictoryBar data={data} x={0} y={1} />);
      const bars = container.querySelectorAll("path");
      expect(bars).toHaveLength(20);
    });

    it("renders bars for deeply-nested data", () => {
      const data = Helpers.range(8).map((i) => ({
        a: { b: [{ x: i, y: i }] },
      }));
      const { container } = render(
        <VictoryBar data={data} x="a.b[0].x" y="a.b[0].y" />,
      );
      const bars = container.querySelectorAll("path");
      expect(bars).toHaveLength(8);
    });

    it("renders bars values with null accessor", () => {
      const data = Helpers.range(8);
      const { container } = render(
        // @ts-expect-error "'null' is not assignable to 'x'"
        <VictoryBar data={data} x={null} y={null} />,
      );
      const bars = container.querySelectorAll("path");
      expect(bars).toHaveLength(8);
    });

    it("renders bars with appropriate relative heights", () => {
      const { container } = render(
        <VictoryBar
          data={[
            { x: 1, y: 1 },
            { x: 2, y: 2 },
            { x: 3, y: 3 },
          ]}
        />,
      );
      const bars = Array.from(container.querySelectorAll("path"));
      const heights = bars.map((bar) => {
        const commandString = bar.getAttribute("d");
        return getBarHeight(commandString);
      });

      expect(Math.trunc(heights[1] / 2)).toEqual(Math.trunc(heights[0]));
      expect(((heights[2] / 3) * 2).toFixed(3)).toEqual(heights[1].toFixed(3));
    });

    it("does not render data with null x or y values", () => {
      const data = [
        { x: 1, y: 2 },
        { x: null, y: 4 },
        { x: 5, y: null },
      ];
      const { container } = render(<VictoryBar data={data} />);
      expect(container.querySelectorAll("path")).toHaveLength(1);
    });
  });

  describe("event handling", () => {
    const clickHandler = vi.fn();

    beforeEach(() => {
      clickHandler.mockReset();
    });

    it("attaches an event to the parent svg", () => {
      const { container } = render(
        <VictoryBar
          events={[
            {
              target: "parent",
              eventHandlers: { onClick: clickHandler },
            },
          ]}
        />,
      );
      const bar = container.querySelector("path");
      fireEvent.click(bar!);

      expect(clickHandler).toHaveBeenCalled();
    });

    it("attaches an event to data", () => {
      const data = [
        { x: 0, y: 0, label: "0" },
        { x: 1, y: 1, label: "1" },
        { x: 2, y: 2, label: "2" },
      ];
      const { container } = render(
        <VictoryBar
          data={data}
          events={[
            {
              target: "data",
              eventHandlers: { onClick: clickHandler },
            },
          ]}
        />,
      );
      const bars = container.querySelectorAll("path");
      bars.forEach((bar, index) => {
        clickHandler.mockReset();
        fireEvent.click(bar);
        expect(clickHandler).toHaveBeenCalled();

        const barContext = clickHandler.mock.calls[0][1];
        expect(barContext.datum.x).toEqual(data[index].x);
      });
    });

    it("attaches an event to a label", () => {
      const data = [
        { x: 0, y: 0, label: "label 0" },
        { x: 1, y: 1, label: "label 1" },
        { x: 2, y: 2, label: "label 2" },
      ];

      render(
        <VictoryBar
          data={data}
          labels={({ datum }) => datum.label}
          events={[
            {
              target: "labels",
              eventHandlers: { onClick: clickHandler },
            },
          ]}
        />,
      );
      const label = screen.getByText("label 1");

      fireEvent.click(label);

      expect(clickHandler).toHaveBeenCalled();
    });
  });

  describe("accessibility", () => {
    it("adds an aria role to each bar in the series", () => {
      const data = Helpers.range(10).map((y, x) => ({ x, y }));
      render(<VictoryBar data={data} />);
      const presentationElements = screen.getAllByRole("presentation");
      expect(presentationElements).toHaveLength(11); // bars plus container
    });

    it("applies aria-label and tabIndex to the Bar primitive", () => {
      const data = Helpers.range(5, 11).map((y, x) => ({ y, x }));
      const { container } = render(
        <VictoryBar
          data={data}
          dataComponent={
            <Bar
              ariaLabel={({ datum }) => `x: ${datum.x}`}
              tabIndex={({ index }) => (index as number) + 1}
            />
          }
        />,
      );

      container.querySelectorAll("path").forEach((bar, index) => {
        expect(parseInt(bar.getAttribute("tabindex")!)).toEqual(index + 1);
        expect(bar.getAttribute("aria-label")).toEqual(`x: ${data[index].x}`);
      });
    });
  });
});
