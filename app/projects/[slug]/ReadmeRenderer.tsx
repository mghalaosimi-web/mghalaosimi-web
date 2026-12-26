import React from 'react';

type RepositoryContext = { owner: string; repository: string; branch: string };

function getRepositoryContext(readmeUrl?: string): RepositoryContext | null {
  if (!readmeUrl) return null;
  try {
    const url = new URL(readmeUrl);
    if (url.protocol !== 'https:' || url.hostname !== 'github.com') return null;
    const match = /^\/([^/]+)\/([^/]+)\/blob\/(.+)\/README\.md$/i.exec(url.pathname);
    if (!match) return null;
    return {
      owner: match[1],
      repository: match[2].replace(/\.git$/i, ''),
      branch: match[3],
    };
  } catch {
    return null;
  }
}

function safeExternalUrl(value: string, image = false): string | null {
  const candidate = value.trim();
  if (!candidate || /[\u0000-\u001f\u007f\\]/.test(candidate) || candidate.startsWith('//')) return null;
  try {
    const parsed = new URL(candidate);
    const allowed = image ? ['https:', 'http:'] : ['https:', 'http:', 'mailto:'];
    return allowed.includes(parsed.protocol) ? parsed.href : null;
  } catch {
    return null;
  }
}

function resolveRepositoryUrl(rawUrl: string, context: RepositoryContext | null, image = false): string | null {
  const external = safeExternalUrl(rawUrl, image);
  if (external) return external;
  if (!context) return null;

  const path = rawUrl.trim().replace(/^(?:\.\/)+/, '').replace(/^\.\//, '');
  if (!path || path.startsWith('/')) return null;
  const decodedParts = path.split('/').map(decodeURIComponentSafe);
  if (decodedParts.some((part) => part === '..' || part === '.' || part.includes('/') || part.includes('\\\\'))) return null;
  const encodedPath = decodedParts.map((part) => encodeURIComponent(part)).join('/');
  const base = image
    ? `https://raw.githubusercontent.com/${context.owner}/${context.repository}/${context.branch}`
    : `https://github.com/${context.owner}/${context.repository}/blob/${context.branch}`;
  return `${base}/${encodedPath}`;
}

function decodeURIComponentSafe(value: string): string {
  try { return decodeURIComponent(value); } catch { return value; }
}

function renderInline(text: string, context: RepositoryContext | null): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /(!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|(?<!\*)\*[^*]+\*(?!\*))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith('![')) {
      const image = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/.exec(token);
      const src = image ? resolveRepositoryUrl(image[2], context, true) : null;
      if (image && src) {
        nodes.push(<img key={`img-${key++}`} className="p2-readme-inline-img" src={src} alt={image[1] || 'README image'} loading="lazy" referrerPolicy="no-referrer" />);
      } else {
        nodes.push(image?.[1] || 'Image unavailable');
      }
    } else if (token.startsWith('[')) {
      const link = /^\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/.exec(token);
      const href = link ? resolveRepositoryUrl(link[2], context, false) : null;
      if (link && href) {
        nodes.push(<a key={`link-${key++}`} href={href} target="_blank" rel="noopener noreferrer nofollow">{link[1]}</a>);
      } else {
        nodes.push(link?.[1] || token);
      }
    } else if (token.startsWith('`')) {
      nodes.push(<code key={`code-${key++}`} className="p2-readme-inline-code" dir="ltr">{token.slice(1, -1)}</code>);
    } else if (token.startsWith('**')) {
      nodes.push(<strong key={`strong-${key++}`}>{token.slice(2, -2)}</strong>);
    } else {
      nodes.push(<em key={`em-${key++}`}>{token.slice(1, -1)}</em>);
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells: string[] = [];
  let current = '';
  let escaped = false;
  for (const char of trimmed) {
    if (char === '|' && !escaped) {
      cells.push(current.trim());
      current = '';
    } else {
      current += char;
    }
    escaped = char === '\\' && !escaped;
    if (char !== '\\') escaped = false;
  }
  cells.push(current.trim());
  return cells;
}

function parseTable(lines: string[]): { headers: string[]; rows: string[][] } | null {
  if (lines.length < 2) return null;
  const headers = splitTableRow(lines[0]);
  const separator = splitTableRow(lines[1]);
  if (!headers.length || separator.length !== headers.length || !separator.every((cell) => /^:?-{2,}:?$/.test(cell))) return null;
  return { headers, rows: lines.slice(2).map(splitTableRow) };
}

export default function ReadmeRenderer({ markdown, repoUrl }: { markdown: string; repoUrl?: string }) {
  const normalized = markdown.replace(/\r\n?/g, '\n');
  const context = getRepositoryContext(repoUrl);
  const fencePattern = /^\s*```([^\n]*)\n([\s\S]*?)^\s*```\s*$/gm;
  const chunks: Array<{ type: 'text'; value: string } | { type: 'code'; language: string; value: string }> = [];
  let cursor = 0;
  let fence: RegExpExecArray | null;
  while ((fence = fencePattern.exec(normalized)) !== null) {
    if (fence.index > cursor) chunks.push({ type: 'text', value: normalized.slice(cursor, fence.index) });
    chunks.push({ type: 'code', language: fence[1].trim().toLowerCase(), value: fence[2] });
    cursor = fencePattern.lastIndex;
  }
  if (cursor < normalized.length) chunks.push({ type: 'text', value: normalized.slice(cursor) });

  return (
    <div className="p2-readme-doc-body">
      {chunks.map((chunk, chunkIndex) => {
        if (chunk.type === 'code') {
          const isDiagram = chunk.language === 'mermaid' || /[┌┐└┘│─►▼▲◄╔╗╚╝║═]/.test(chunk.value);
          return (
            <div key={`code-${chunkIndex}`} className={isDiagram ? 'p2-readme-diagram' : 'p2-readme-code-wrap'}>
              {(chunk.language || isDiagram) && <div className="p2-readme-code-label" dir="ltr">{isDiagram ? `DIAGRAM · ${chunk.language.toUpperCase()}` : chunk.language.toUpperCase()}</div>}
              <pre className="p2-readme-code" dir="ltr"><code>{chunk.value}</code></pre>
            </div>
          );
        }

        return chunk.value.split(/\n{2,}/).map((rawBlock, blockIndex) => {
          const block = rawBlock.trim();
          if (!block) return null;
          const key = `block-${chunkIndex}-${blockIndex}`;
          const lines = block.split('\n');

          if (lines.length >= 2 && lines[0].includes('|')) {
            const table = parseTable(lines);
            if (table) return (
              <div key={key} className="p2-readme-table-wrap">
                <table className="p2-readme-table">
                  <thead><tr>{table.headers.map((header, index) => <th key={index}>{renderInline(header, context)}</th>)}</tr></thead>
                  <tbody>{table.rows.map((row, rowIndex) => <tr key={rowIndex}>{table.headers.map((_, cellIndex) => <td key={cellIndex}>{renderInline(row[cellIndex] ?? '', context)}</td>)}</tr>)}</tbody>
                </table>
              </div>
            );
          }

          const heading = /^(#{1,6})\s+(.+)$/.exec(block);
          if (heading) {
            const level = Math.min(heading[1].length + 1, 6);
            const content = renderInline(heading[2], context);
            if (level === 2) return <h2 key={key}>{content}</h2>;
            if (level === 3) return <h3 key={key}>{content}</h3>;
            if (level === 4) return <h4 key={key}>{content}</h4>;
            if (level === 5) return <h5 key={key}>{content}</h5>;
            return <h6 key={key}>{content}</h6>;
          }
          if (/^([-*_])\1{2,}$/.test(block)) return <hr key={key} />;
          if (lines.every((line) => /^\s*>/.test(line))) {
            return <blockquote key={key} className="p2-readme-quote">{lines.map((line) => line.replace(/^\s*>\s?/, '')).map((line, index) => <React.Fragment key={index}>{index > 0 ? ' ' : ''}{renderInline(line, context)}</React.Fragment>)}</blockquote>;
          }
          if (lines.every((line) => /^\s*[-*+]\s+/.test(line))) {
            return <ul key={key}>{lines.map((line, index) => <li key={index}>{renderInline(line.replace(/^\s*[-*+]\s+/, ''), context)}</li>)}</ul>;
          }
          if (lines.every((line) => /^\s*\d+[.)]\s+/.test(line))) {
            return <ol key={key} className="p2-readme-ol">{lines.map((line, index) => <li key={index}>{renderInline(line.replace(/^\s*\d+[.)]\s+/, ''), context)}</li>)}</ol>;
          }
          return <p key={key}>{renderInline(block.replace(/\s*\n\s*/g, ' '), context)}</p>;
        });
      })}
    </div>
  );
}
