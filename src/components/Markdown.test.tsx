import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Markdown } from "./Markdown";

describe("Markdown", () => {
  it("escapes raw HTML, so model-written lessons can't inject markup", () => {
    const html = renderToStaticMarkup(<Markdown>{"Hi <script>alert(1)</script> <img src=x onerror=alert(1)>"}</Markdown>);
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;script&gt;");
  });
});
