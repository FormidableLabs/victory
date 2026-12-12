import React from "react";
import { VictoryAxis } from "victory-axis";
import { Circle, Line, Path, Rect, Text } from "victory-core";
import { render, screen, fireEvent } from "@testing-library/react";

import { VictoryChart } from "./victory-chart";

describe("components/victory-chart", () => {
  describe("default component rendering", () => {
    it("renders an svg with the correct width and height", () => {
      const { container } = render(<VictoryChart />);
      const svg = container.querySelector("svg")!;

      expect(svg.getAttribute("style")).toContain("width: 100%; height: 100%");
    });

    it("renders an svg with the correct viewBox", () => {
      const { container } = render(<VictoryChart />);
      const svg = container.querySelector("svg")!;
      const viewBoxValue = `0 0 ${450} ${300}`;

      expect(svg.getAttribute("viewBox")).toEqual(viewBoxValue);
    });
  });

  describe("axis rendering", () => {
    it("renders two axes by default", () => {
      const props = {
        defaultAxes: {
          independent: <VictoryAxis data-testid="axis" />,
          dependent: <VictoryAxis data-testid="axis" dependentAxis />,
        },
      };
      render(<VictoryChart {...props} />);

      const axes = screen.getAllByTestId("axis");

      expect(axes).toHaveLength(2);
    });

    it("renders one axis if one axis is given", () => {
      render(
        <VictoryChart>
          <VictoryAxis data-testid="axis" />
        </VictoryChart>,
      );
      const axes = screen.getAllByTestId("axis");

      expect(axes).toHaveLength(1);
    });

    // TODO: Is this test useful? It's hard to test this with react testing library, which
    // may mean it should be removed.
    it("allows axis to control the crossAxis, and offset props", () => {
      render(
        <VictoryChart>
          <VictoryAxis
            data-testid="axis"
            crossAxis={false}
            offsetX={50}
            offsetY={50}
            data-cross-axis={(props) => props.crossAxis}
            data-offset-x={(props) => props.offsetX}
            data-offset-y={(props) => props.offsetY}
          />
        </VictoryChart>,
      );
      const axis = screen.getByTestId("axis");

      expect(axis.getAttribute("data-cross-axis")).toEqual("false");
      expect(axis.getAttribute("data-offset-x")).toEqual("50");
      expect(axis.getAttribute("data-offset-y")).toEqual("50");
    });

    it("accepts user props", () => {
      render(<VictoryChart data-testid="victory-chart" aria-label="Chart" />);

      expect(screen.getByTestId("victory-chart")).toBeDefined();
      expect(screen.getByLabelText("Chart")).toBeDefined();
    });
  });

  describe("event handling", () => {
    it("attaches an event to the parent svg", () => {
      const clickHandler = vi.fn();
      const { container } = render(
        <VictoryChart
          events={[
            {
              target: "parent",
              eventHandlers: { onClick: clickHandler },
            },
          ]}
        />,
      );
      const svg = container.querySelector("svg")!;

      fireEvent.click(svg);

      expect(clickHandler).toHaveBeenCalled();
    });
  });

  describe("animation", () => {
    it("handles basic animation parameters without crashing", () => {
      const { container } = render(
        <VictoryChart animate={{ duration: 2000, easing: "bounce" }} />,
      );

      expect(container.querySelector("svg")).toBeInTheDocument();
    });
  });

  describe("primitive children", () => {
    it("keeps width and height set on primitive children (#3121)", () => {
      const { container } = render(
        <VictoryChart>
          <Rect {...{ x: 0, y: 0, width: 10, height: 10 }} className="p" />
        </VictoryChart>,
      );
      const rect = container.querySelector("rect.p")!;

      expect(rect.getAttribute("width")).toEqual("10");
      expect(rect.getAttribute("height")).toEqual("10");
    });

    it("keeps child width and height when the chart sets its own (#3121)", () => {
      const { container } = render(
        <VictoryChart width={300} height={200}>
          <Rect {...{ x: 0, y: 0, width: 10, height: 10 }} className="p" />
        </VictoryChart>,
      );
      const rect = container.querySelector("rect.p")!;

      expect(rect.getAttribute("width")).toEqual("10");
      expect(rect.getAttribute("height")).toEqual("10");
    });

    it("doesn't write chart props to their DOM elements (#3118)", () => {
      const error = vi.spyOn(console, "error").mockImplementation(() => {});
      // Spread: the primitives' prop types don't declare SVG attributes.
      const { container } = render(
        <VictoryChart polar={false}>
          <Line {...{ x1: 25, x2: 425, y1: 270, y2: 270 }} className="p" />
          <Rect {...{ x: 0, y: 0, width: 10, height: 10 }} className="p" />
          <Circle {...{ cx: 5, cy: 5, r: 5 }} className="p" />
          <Path {...{ d: "M0,0L10,10" }} className="p" />
          <Text {...{ x: 5, y: 5 }} className="p">
            label
          </Text>
        </VictoryChart>,
      );
      const elements = container.querySelectorAll(".p");

      expect(elements).toHaveLength(5);
      for (const element of elements) {
        for (const name of [
          "standalone",
          "polar",
          "theme",
          "stringmap",
          "name",
          "padding",
          "domain",
          "scale",
        ]) {
          expect(element.hasAttribute(name)).toBe(false);
        }
      }
      expect(error).not.toHaveBeenCalled();
      error.mockRestore();
    });
  });
});
