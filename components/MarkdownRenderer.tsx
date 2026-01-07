import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  return (
    <div className="prose prose-invert prose-lg max-w-none text-slate-300">
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({node, ...props}) => <h1 className="text-3xl font-bold text-indigo-400 border-b border-indigo-500/30 pb-4 mt-8 mb-6" {...props} />,
          h2: ({node, ...props}) => <h2 className="text-2xl font-semibold text-white mt-10 mb-4 flex items-center" {...props} />,
          h3: ({node, ...props}) => <h3 className="text-xl font-medium text-indigo-200 mt-6 mb-3" {...props} />,
          h4: ({node, ...props}) => <h4 className="text-lg font-medium text-slate-200 mt-4 mb-2 uppercase tracking-wide" {...props} />,
          strong: ({node, ...props}) => <strong className="text-indigo-300 font-bold" {...props} />,
          ul: ({node, ...props}) => <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-300" {...props} />,
          ol: ({node, ...props}) => <ol className="list-decimal pl-6 space-y-2 mb-6 text-slate-300" {...props} />,
          blockquote: ({node, ...props}) => (
            <blockquote className="border-l-4 border-indigo-500 bg-indigo-500/10 pl-4 py-3 my-6 italic text-slate-200 rounded-r-lg" {...props} />
          ),
          code: ({node, className, children, ...props}) => {
            const match = /language-(\w+)/.exec(className || '')
            return !match ? (
              <code className="bg-slate-800 px-1.5 py-0.5 rounded text-sm text-indigo-300 font-mono" {...props}>
                {children}
              </code>
            ) : (
              <pre className="bg-slate-900 p-4 rounded-lg overflow-x-auto border border-slate-700 my-6">
                <code className={className} {...props}>
                  {children}
                </code>
              </pre>
            )
          },
          hr: ({node, ...props}) => <hr className="border-slate-700 my-8" {...props} />
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
