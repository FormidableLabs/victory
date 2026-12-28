// @vitest-environment node
import { VictoryLegend } from "./victory-legend";

describe("multiline legend rows", () => {
  it.each(["vertical", "horizontal"] as const)(
    "keeps the gaps between %s legend rows consistent",
    (orientation) => {
      const columns = orientation === "horizontal" ? 2 : 1;
      const data = ["One", "Two", "Three", "Four", "Five", "Six"]
        .slice(0, 3 * columns)
        .map((name) => ({ name }));
      data[columns - 1].name += "\nNext";
      const layout = VictoryLegend.getBaseProps({
        ...VictoryLegend.defaultProps,
        orientation,
        itemsPerRow: columns === 2 ? 2 : undefined,
        rowGutter: 4,
        data,
      });
      const rows = [1, 2, 3].map((i) => layout[i * columns - 1].labels);
      const gap = (i: number) => {
        const above = rows[i];
        const below = rows[i + 1];
        return (
          below.y -
          above.y -
          (above.datum.textSize.height + below.datum.textSize.height) / 2
        );
      };

      expect(gap(0)).toBeCloseTo(gap(1));
      expect(gap(0)).toBeCloseTo(rows[0].datum.symbolSpacer + 4);
      for (let i = 0; i < columns; i++) {
        expect(layout[i].data.y).toBe(rows[0].y);
        expect(layout[i].labels.y).toBe(rows[0].y);
      }
    },
  );

  it("preserves the top anchor for start-aligned labels", () => {
    const firstY = (name: string) =>
      VictoryLegend.getBaseProps({
        ...VictoryLegend.defaultProps,
        data: [{ name }],
        style: { labels: { verticalAnchor: "start" } },
      })[0].labels.y;

    expect(firstY("One\nNext")).toBe(firstY("One"));
  });
});
