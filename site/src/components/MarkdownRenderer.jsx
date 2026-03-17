import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

export default function MarkdownRenderer({ content, basePath }) {
  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          img: ({ src, alt, ...props }) => {
            // Rewrite relative image paths to the correct base path
            let resolvedSrc = src;
            if (src && !src.startsWith('http') && !src.startsWith('/') && !src.startsWith('data:')) {
              resolvedSrc = `${basePath}/images/${src.replace(/^images\//, '')}`;
            }
            return (
              <img
                src={resolvedSrc}
                alt={alt || ''}
                loading="lazy"
                className="slide-image"
                {...props}
              />
            );
          },
          code: ({ children, className, node, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            const isInline = !match && !className;

            if (isInline) {
              // Check for [[concept]] links inside inline code
              const text = String(children);
              const conceptMatch = text.match(/^\[\[(.+)\]\]$/);
              if (conceptMatch) {
                return (
                  <a
                    href={`#/graph?q=${encodeURIComponent(conceptMatch[1])}`}
                    className="concept-link"
                  >
                    {conceptMatch[1]}
                  </a>
                );
              }
              return <code className="inline-code" {...props}>{children}</code>;
            }

            return (
              <div className="code-block">
                {match && <span className="code-lang">{match[1]}</span>}
                <pre>
                  <code className={className} {...props}>
                    {children}
                  </code>
                </pre>
              </div>
            );
          },
          table: ({ children, ...props }) => (
            <div className="table-wrapper">
              <table {...props}>{children}</table>
            </div>
          ),
          a: ({ href, children, ...props }) => {
            // Open external links in new tab
            if (href && href.startsWith('http')) {
              return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
            }
            return <a href={href} {...props}>{children}</a>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
