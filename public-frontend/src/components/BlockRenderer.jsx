import React from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';
import { BookOpen, Table as TableIcon, Layers, FileText } from 'lucide-react';

const BlockRenderer = ({ blocks = [] }) => {
  if (!blocks || blocks.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-900/50 rounded-2xl border border-dashed border-slate-800 text-slate-500 text-sm">
        No content blocks available for this page layout.
      </div>
    );
  }

  // Sort blocks based on sequence order
  const sortedBlocks = [...blocks].sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <div className="space-y-8">
      {sortedBlocks.map((block, idx) => {
        const blockKey = block._id || block.id || idx;

        switch (block.type) {
          case 'header': {
            const level = block.data.level || 2;
            if (level === 1) {
              return (
                <h1 key={blockKey} className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight pt-4 pb-2 border-b border-slate-800">
                  {block.data.text}
                </h1>
              );
            }
            if (level === 2) {
              return (
                <h2 key={blockKey} className="text-2xl font-bold text-sky-400 tracking-tight pt-2">
                  {block.data.text}
                </h2>
              );
            }
            return (
              <h3 key={blockKey} className="text-lg font-bold text-slate-200 pt-1">
                {block.data.text}
              </h3>
            );
          }

          case 'paragraph': {
            return (
              <p key={blockKey} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {block.data.text}
              </p>
            );
          }

          case 'list': {
            const isNumbered = block.data.style === 'numbered';
            const ListTag = isNumbered ? 'ol' : 'ul';

            return (
              <div key={blockKey} className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/80">
                <ListTag className={`pl-6 space-y-2 text-sm text-slate-200 ${isNumbered ? 'list-decimal' : 'list-disc'}`}>
                  {(block.data.items || []).map((item, itemIdx) => (
                    <li key={itemIdx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ListTag>
              </div>
            );
          }

          case 'equation': {
            const { equation, displayMode, caption } = block.data;
            return (
              <div key={blockKey} className="my-6 p-6 bg-slate-900/80 backdrop-blur border border-purple-900/40 rounded-2xl shadow-xl overflow-x-auto">
                <div className="flex items-center gap-2 text-xs font-mono text-purple-400 font-bold uppercase mb-3">
                  <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse"></span>
                  LaTeX Mathematical Expression
                </div>
                {displayMode !== false ? (
                  <div className="py-2 text-center text-purple-100 text-lg">
                    <BlockMath math={equation || ''} />
                  </div>
                ) : (
                  <p className="flex items-center gap-2 text-slate-200">
                    <span className="text-xs text-slate-500 font-mono">[Formula]:</span>
                    <InlineMath math={equation || ''} />
                  </p>
                )}
                {caption && (
                  <p className="text-xs text-slate-400 text-center mt-3 font-mono border-t border-purple-900/20 pt-2">
                    Figure: {caption}
                  </p>
                )}
              </div>
            );
          }

          case 'table': {
            const { headers = [], rows = [] } = block.data;
            return (
              <div key={blockKey} className="my-6 overflow-x-auto border border-slate-800 rounded-2xl shadow-2xl bg-slate-900/60">
                <table className="min-w-full divide-y divide-slate-800">
                  <thead className="bg-slate-900">
                    <tr>
                      {headers.map((header, hIdx) => (
                        <th key={hIdx} className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-sky-400 border-b border-slate-800">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 bg-slate-950/40">
                    {rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-800/30 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="whitespace-nowrap px-6 py-4 text-xs sm:text-sm text-slate-300">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          case 'documentation': {
            const { title, content } = block.data;
            return (
              <div key={blockKey} className="p-6 bg-slate-900/90 border-l-4 border-l-sky-500 border border-slate-800 rounded-r-2xl shadow-lg space-y-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  <h4 className="text-sm font-bold text-white">{title || 'Technical Note'}</h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{content}</p>
              </div>
            );
          }

          default: {
            return (
              <div key={blockKey} className="p-4 bg-amber-500/10 text-amber-400 text-xs rounded-xl border border-amber-500/20">
                Unknown content block structure: <code className="font-mono">{block.type}</code>
              </div>
            );
          }
        }
      })}
    </div>
  );
};

export default BlockRenderer;
