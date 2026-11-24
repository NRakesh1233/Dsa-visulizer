import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '../common/Icons';
import './CodeEditor.css';

// Syntax tokenizer for JavaScript code
function highlightSyntax(lineText) {
  if (!lineText) return '\u00A0';

  // Check for full line comments
  if (lineText.trim().startsWith('//')) {
    return <span className="syn-cmt">{lineText}</span>;
  }

  // Tokenize line using regex match groups
  const regex = /(\/\/.*$|\b(?:function|class|constructor|const|let|var|for|while|if|else|return|new|throw|try|catch|break|continue|import|export|from|default)\b|\b(?:Math|floor|slice|push|pop|shift|unshift|Set|Array|Infinity|null|true|false)\b|\b\d+\b|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`|=>|[+\-*/%=<>!&|^~]+|[(),;{}[\]])/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(lineText)) !== null) {
    if (match.index > lastIndex) {
      parts.push(lineText.substring(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('//')) {
      parts.push(<span key={match.index} className="syn-cmt">{token}</span>);
    } else if (/^(?:function|class|constructor|const|let|var|for|while|if|else|return|new|throw|try|catch|break|continue|import|export|from|default)$/.test(token)) {
      parts.push(<span key={match.index} className="syn-kw">{token}</span>);
    } else if (/^(?:Math|floor|slice|push|pop|shift|unshift|Set|Array|Infinity|null|true|false)$/.test(token)) {
      parts.push(<span key={match.index} className="syn-builtin">{token}</span>);
    } else if (/^\d+$/.test(token)) {
      parts.push(<span key={match.index} className="syn-num">{token}</span>);
    } else if (/^["'`]/.test(token)) {
      parts.push(<span key={match.index} className="syn-str">{token}</span>);
    } else if (/^[+\-*/%=<>!&|^~]+$/.test(token) || token === '=>') {
      parts.push(<span key={match.index} className="syn-op">{token}</span>);
    } else if (/^[(),;{}[\]]$/.test(token)) {
      parts.push(<span key={match.index} className="syn-punct">{token}</span>);
    } else {
      parts.push(token);
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < lineText.length) {
    parts.push(lineText.substring(lastIndex));
  }

  return parts;
}

export function CodeEditor({ code, activeLine = 1, codeBlock = null, filename = 'algorithm.js', onReset }) {
  const [copied, setCopied] = useState(false);
  const bodyRef = useRef(null);
  const rowRefs = useRef({});

  const lines = (code || '').split('\n');

  // Auto-scroll to active line
  useEffect(() => {
    if (activeLine && rowRefs.current[activeLine]) {
      const lineEl = rowRefs.current[activeLine];
      lineEl.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }, [activeLine]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-editor-panel">
      {/* Editor Header */}
      <div className="code-editor-header">
        <div className="code-file-info">
          <Icon name="code" size={16} color="var(--primary-light)" />
          <span className="code-filename">{filename}</span>
          <span className="code-lang-tag">JS</span>
        </div>

        <div className="code-header-actions">
          <button className="btn-code-action" onClick={handleCopy} title="Copy JavaScript Source">
            <Icon name={copied ? 'check' : 'copy'} size={13} color={copied ? 'var(--accent-emerald-light)' : 'currentColor'} />
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
          {onReset && (
            <button className="btn-code-action" onClick={onReset} title="Reset to Initial State">
              <Icon name="refresh" size={13} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Editor Body */}
      <div className="code-editor-body" ref={bodyRef}>
        {lines.map((lineText, idx) => {
          const lineNum = idx + 1;
          const isActive = lineNum === activeLine;
          const isInBlock = codeBlock && lineNum >= codeBlock[0] && lineNum <= codeBlock[1];

          return (
            <div
              key={lineNum}
              ref={(el) => (rowRefs.current[lineNum] = el)}
              className={`editor-line-row ${isActive ? 'active' : ''} ${isInBlock ? 'in-block' : ''}`}
            >
              <span className="editor-line-num">{lineNum}</span>
              <span className="editor-line-text">
                {highlightSyntax(lineText)}
              </span>
              {isActive && (
                <span className="active-line-pill">
                  <span>EXEC</span>
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
