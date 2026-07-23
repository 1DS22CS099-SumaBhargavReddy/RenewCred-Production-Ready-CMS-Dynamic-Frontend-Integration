import React, { useState } from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import {
  Trash2, ArrowUp, ArrowDown, Plus, Heading, Type, List,
  Table as TableIcon, Binary, BookOpen, GripVertical, Check
} from 'lucide-react';

const BlockEditor = ({ blocks, onChange }) => {
  const [activeTab, setActiveTab] = useState('edit');

  const addBlock = (type) => {
    let initialData = {};

    switch (type) {
      case 'header':
        initialData = { level: 2, text: 'New Section Header' };
        break;
      case 'paragraph':
        initialData = { text: 'Enter long-form text or description paragraph...' };
        break;
      case 'list':
        initialData = { style: 'bullet', items: ['Item 1', 'Item 2', 'Item 3'] };
        break;
      case 'table':
        initialData = {
          headers: ['Header 1', 'Header 2', 'Header 3'],
          rows: [
            ['Row 1 Cell 1', 'Row 1 Cell 2', 'Row 1 Cell 3'],
            ['Row 2 Cell 1', 'Row 2 Cell 2', 'Row 2 Cell 3']
          ]
        };
        break;
      case 'equation':
        initialData = { equation: 'f(x) = \\int_{-\\infty}^{\\infty} e^{-x^2} dx', displayMode: true, caption: 'Sample Gaussian Integral' };
        break;
      case 'documentation':
        initialData = { title: 'Technical Documentation Note', content: 'Detailed technical specification or architectural guide entry.' };
        break;
      default:
        initialData = { text: '' };
    }

    const newBlock = {
      _id: 'temp_' + Date.now(),
      type,
      order: blocks.length,
      data: initialData
    };

    onChange([...blocks, newBlock]);
  };

  const updateBlockData = (index, newData) => {
    const updated = [...blocks];
    updated[index] = { ...updated[index], data: newData };
    onChange(updated);
  };

  const removeBlock = (index) => {
    const updated = blocks.filter((_, i) => i !== index);
    // Recalculate order indices
    const reordered = updated.map((b, i) => ({ ...b, order: i }));
    onChange(reordered);
  };

  const moveBlock = (index, direction) => {
    if (
      (direction === -1 && index === 0) ||
      (direction === 1 && index === blocks.length - 1)
    ) {
      return;
    }

    const updated = [...blocks];
    const targetIndex = index + direction;
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    // Recalculate order indices
    const reordered = updated.map((b, i) => ({ ...b, order: i }));
    onChange(reordered);
  };

  return (
    <div className="space-y-6">
      {/* Action Toolbar to Add Blocks */}
      <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Add Content Block</p>
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-700 text-xs">
            <button
              onClick={() => setActiveTab('edit')}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${activeTab === 'edit' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Block Editor ({blocks.length})
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${activeTab === 'preview' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Live KaTeX Preview
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          <button
            onClick={() => addBlock('header')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
          >
            <Heading className="w-4 h-4 text-sky-400" />
            Header
          </button>
          <button
            onClick={() => addBlock('paragraph')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
          >
            <Type className="w-4 h-4 text-blue-400" />
            Paragraph
          </button>
          <button
            onClick={() => addBlock('list')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
          >
            <List className="w-4 h-4 text-indigo-400" />
            List Items
          </button>
          <button
            onClick={() => addBlock('table')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
          >
            <TableIcon className="w-4 h-4 text-emerald-400" />
            Data Table
          </button>
          <button
            onClick={() => addBlock('equation')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
          >
            <Binary className="w-4 h-4 text-purple-400" />
            LaTeX Math
          </button>
          <button
            onClick={() => addBlock('documentation')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            Doc Note
          </button>
        </div>
      </div>

      {/* Editor view vs Preview View */}
      {activeTab === 'edit' ? (
        <div className="space-y-4">
          {blocks.length === 0 ? (
            <div className="text-center py-12 bg-slate-900/50 rounded-xl border border-dashed border-slate-700">
              <p className="text-sm text-slate-400">No content blocks added yet.</p>
              <p className="text-xs text-slate-500 mt-1">Use the toolbar above to add headers, tables, lists, or math equations.</p>
            </div>
          ) : (
            blocks.map((block, index) => (
              <div
                key={block._id || index}
                className="bg-slate-900 rounded-xl border border-slate-800 p-4 shadow-lg transition-all hover:border-slate-700"
              >
                {/* Block Controls Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="cursor-grab text-slate-600 hover:text-slate-400">
                      <GripVertical className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                      Block #{index + 1}: {block.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => moveBlock(index, -1)}
                      disabled={index === 0}
                      title="Move Up"
                      className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-30"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveBlock(index, 1)}
                      disabled={index === blocks.length - 1}
                      title="Move Down"
                      className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-30"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeBlock(index)}
                      title="Delete Block"
                      className="p-1 rounded text-slate-400 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Block Specific Form Controls */}
                {block.type === 'header' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <label className="text-xs text-slate-400 w-24">Heading Level:</label>
                      <select
                        value={block.data.level || 2}
                        onChange={(e) => updateBlockData(index, { ...block.data, level: parseInt(e.target.value) })}
                        className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg p-2 focus:ring-sky-500"
                      >
                        <option value={1}>H1 - Primary Title</option>
                        <option value={2}>H2 - Major Section</option>
                        <option value={3}>H3 - Subsection</option>
                      </select>
                    </div>
                    <input
                      type="text"
                      value={block.data.text || ''}
                      onChange={(e) => updateBlockData(index, { ...block.data, text: e.target.value })}
                      placeholder="Header Title Text..."
                      className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                )}

                {block.type === 'paragraph' && (
                  <div>
                    <textarea
                      rows={3}
                      value={block.data.text || ''}
                      onChange={(e) => updateBlockData(index, { ...block.data, text: e.target.value })}
                      placeholder="Enter paragraph text..."
                      className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                )}

                {block.type === 'list' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <label className="text-xs text-slate-400">List Style:</label>
                      <select
                        value={block.data.style || 'bullet'}
                        onChange={(e) => updateBlockData(index, { ...block.data, style: e.target.value })}
                        className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg p-2"
                      >
                        <option value="bullet">Bulleted List (•)</option>
                        <option value="numbered">Numbered List (1, 2, 3)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      {(block.data.items || []).map((item, itemIdx) => (
                        <div key={itemIdx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => {
                              const newItems = [...block.data.items];
                              newItems[itemIdx] = e.target.value;
                              updateBlockData(index, { ...block.data, items: newItems });
                            }}
                            className="flex-1 bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg p-2"
                          />
                          <button
                            onClick={() => {
                              const newItems = block.data.items.filter((_, i) => i !== itemIdx);
                              updateBlockData(index, { ...block.data, items: newItems });
                            }}
                            className="text-slate-500 hover:text-red-400 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => updateBlockData(index, { ...block.data, items: [...(block.data.items || []), ''] })}
                        className="inline-flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 pt-1 font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add List Item
                      </button>
                    </div>
                  </div>
                )}

                {block.type === 'equation' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs text-slate-400 font-mono">LaTeX Equation Input:</label>
                      <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={block.data.displayMode !== false}
                          onChange={(e) => updateBlockData(index, { ...block.data, displayMode: e.target.checked })}
                          className="rounded bg-slate-800 border-slate-700 text-sky-500 focus:ring-sky-500"
                        />
                        Block Mode (Centered)
                      </label>
                    </div>

                    <input
                      type="text"
                      value={block.data.equation || ''}
                      onChange={(e) => updateBlockData(index, { ...block.data, equation: e.target.value })}
                      placeholder="e.g. \int_0^\infty x^2 dx"
                      className="w-full font-mono bg-slate-950 border border-purple-900/50 text-purple-200 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                    />

                    <input
                      type="text"
                      value={block.data.caption || ''}
                      onChange={(e) => updateBlockData(index, { ...block.data, caption: e.target.value })}
                      placeholder="Formula Caption (optional)..."
                      className="w-full bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-lg p-2"
                    />

                    {/* Live Preview Box */}
                    {block.data.equation && (
                      <div className="p-3 bg-slate-950/80 rounded-lg border border-purple-900/30 overflow-x-auto">
                        <p className="text-[10px] uppercase font-bold text-purple-400 mb-1">Live Rendered KaTeX:</p>
                        {block.data.displayMode !== false ? (
                          <BlockMath math={block.data.equation} />
                        ) : (
                          <InlineMath math={block.data.equation} />
                        )}
                      </div>
                    )}
                  </div>
                )}

                {block.type === 'table' && (
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-slate-300">Table Structure Setup:</p>

                    {/* Column Headers */}
                    <div className="space-y-2">
                      <p className="text-[11px] text-slate-400 font-medium">Table Headers:</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {(block.data.headers || []).map((header, hIdx) => (
                          <input
                            key={hIdx}
                            type="text"
                            value={header}
                            onChange={(e) => {
                              const newHeaders = [...block.data.headers];
                              newHeaders[hIdx] = e.target.value;
                              updateBlockData(index, { ...block.data, headers: newHeaders });
                            }}
                            className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded p-2"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Rows */}
                    <div className="space-y-2 pt-2">
                      <p className="text-[11px] text-slate-400 font-medium">Table Rows ({(block.data.rows || []).length}):</p>
                      {(block.data.rows || []).map((row, rIdx) => (
                        <div key={rIdx} className="grid grid-cols-2 md:grid-cols-4 gap-2 items-center">
                          {row.map((cell, cIdx) => (
                            <input
                              key={cIdx}
                              type="text"
                              value={cell}
                              onChange={(e) => {
                                const newRows = [...block.data.rows];
                                newRows[rIdx][cIdx] = e.target.value;
                                updateBlockData(index, { ...block.data, rows: newRows });
                              }}
                              className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded p-2"
                            />
                          ))}
                        </div>
                      ))}

                      <button
                        onClick={() => {
                          const colCount = (block.data.headers || ['Col 1', 'Col 2']).length;
                          const newRow = Array(colCount).fill('Cell Data');
                          updateBlockData(index, { ...block.data, rows: [...(block.data.rows || []), newRow] });
                        }}
                        className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 pt-1 font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Table Row
                      </button>
                    </div>
                  </div>
                )}

                {block.type === 'documentation' && (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={block.data.title || ''}
                      onChange={(e) => updateBlockData(index, { ...block.data, title: e.target.value })}
                      placeholder="Doc Note Title..."
                      className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-lg p-2 text-sm font-semibold"
                    />
                    <textarea
                      rows={3}
                      value={block.data.content || ''}
                      onChange={(e) => updateBlockData(index, { ...block.data, content: e.target.value })}
                      placeholder="Documentation content details..."
                      className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg p-2.5 text-xs"
                    />
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      ) : (
        /* Full Preview Tab */
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-6">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-400 pb-3 border-b border-slate-800">
            Render Preview Mode
          </p>
          {blocks.map((block, idx) => (
            <div key={idx} className="space-y-2">
              {block.type === 'header' && (
                <h2 className="text-xl font-bold text-white">{block.data.text}</h2>
              )}
              {block.type === 'paragraph' && (
                <p className="text-sm text-slate-300 leading-relaxed">{block.data.text}</p>
              )}
              {block.type === 'list' && (
                <ul className="list-disc pl-5 text-sm text-slate-300 space-y-1">
                  {(block.data.items || []).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
              {block.type === 'equation' && (
                <div className="p-4 bg-slate-900 rounded-lg border border-purple-900/30 overflow-x-auto text-center">
                  <BlockMath math={block.data.equation || 'E=mc^2'} />
                  {block.data.caption && <p className="text-xs text-slate-400 mt-2 font-mono">{block.data.caption}</p>}
                </div>
              )}
              {block.type === 'table' && (
                <div className="overflow-x-auto border border-slate-800 rounded-lg">
                  <table className="min-w-full divide-y divide-slate-800 text-xs">
                    <thead className="bg-slate-900">
                      <tr>
                        {(block.data.headers || []).map((h, i) => (
                          <th key={i} className="px-4 py-2 text-left font-semibold text-slate-300">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {(block.data.rows || []).map((r, ri) => (
                        <tr key={ri}>
                          {r.map((cell, ci) => (
                            <td key={ci} className="px-4 py-2 text-slate-400">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlockEditor;
