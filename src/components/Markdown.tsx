import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

type HastNode = { type: string; tagName?: string; value?: string; children?: HastNode[] };

function startsWithCareful(node: HastNode | undefined): boolean {
  const p = node?.children?.find((c) => c.type === "element");
  const strong = p?.children?.find((c) => c.type === "element");
  const text = strong?.tagName === "strong" ? strong.children?.[0]?.value : undefined;
  return text === "Careful:";
}

// Rendered on the server only, so react-markdown never ships to the browser.
// Scrollable blocks are focusable regions so keyboard users can scroll them.
const components: Components = {
  table: ({ node: _node, ...props }) => (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  ),
  pre: ({ node: _node, ...props }) => <pre tabIndex={0} {...props} />,
  blockquote: ({ node, ...props }) => (
    <blockquote className={startsWithCareful(node as HastNode | undefined) ? "callout" : undefined} {...props} />
  ),
};

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}

/** Inline markdown for one-paragraph fields such as the TL;DR. */
export function InlineMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ p: ({ node: _node, ...props }) => <p {...props} /> }}>
      {children}
    </ReactMarkdown>
  );
}
