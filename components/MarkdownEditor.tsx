
import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Eye, Edit3, Image as ImageIcon, Type, Code, List } from 'lucide-react';

interface MarkdownEditorProps {
  initialValue: string;
  onChange: (value: string) => void;
}

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({ initialValue, onChange }) => {
  const [markdown, setMarkdown] = useState(initialValue);
  const [mode, setMode] = useState<'write' | 'preview'>('write');

  useEffect(() => {
    onChange(markdown);
  }, [markdown, onChange]);

  const insertMarkdown = (prefix: string, suffix: string = '') => {
    const textarea = document.getElementById('md-editor') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selection = text.substring(start, end);
    const before = text.substring(0, start);
    const after = text.substring(end);

    const newValue = `${before}${prefix}${selection}${suffix}${after}`;
    setMarkdown(newValue);
    
    // Reset focus and selection
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + prefix.length,
        start + prefix.length + selection.length
      );
    }, 0);
  };

  return (
    <div className="w-full border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setMode('write')}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              mode === 'write' ? 'bg-white dark:bg-gray-800 text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>Write</span>
          </button>
          <button
            onClick={() => setMode('preview')}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              mode === 'preview' ? 'bg-white dark:bg-gray-800 text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </button>
        </div>

        {mode === 'write' && (
          <div className="hidden sm:flex items-center space-x-4 border-l border-gray-200 dark:border-gray-700 ml-4 pl-4">
            <button onClick={() => insertMarkdown('# ', '')} title="Heading" className="text-gray-500 hover:text-indigo-600"><Type className="w-4 h-4" /></button>
            <button onClick={() => insertMarkdown('**', '**')} title="Bold" className="text-gray-500 hover:text-indigo-600 font-bold">B</button>
            <button onClick={() => insertMarkdown('_', '_')} title="Italic" className="text-gray-500 hover:text-indigo-600 italic">I</button>
            <button onClick={() => insertMarkdown('```\n', '\n```')} title="Code Block" className="text-gray-500 hover:text-indigo-600"><Code className="w-4 h-4" /></button>
            <button onClick={() => insertMarkdown('- ', '')} title="List" className="text-gray-500 hover:text-indigo-600"><List className="w-4 h-4" /></button>
            <button onClick={() => insertMarkdown('![alt text](', ')')} title="Image" className="text-gray-500 hover:text-indigo-600"><ImageIcon className="w-4 h-4" /></button>
          </div>
        )}
      </div>

      {/* Editor/Preview Area */}
      <div className="relative min-h-[400px]">
        {mode === 'write' ? (
          <textarea
            id="md-editor"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Tell your story..."
            className="w-full h-full min-h-[400px] p-6 focus:outline-none resize-none bg-transparent dark:text-gray-100 font-mono text-sm leading-relaxed"
          />
        ) : (
          <div className="prose dark:prose-invert max-w-none p-6 markdown-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {markdown || '*Nothing to preview...*'}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarkdownEditor;
