import React from 'react';

function resolveAssetUrl(rawUrl: string, repoUrl?: string): string {
  if (/^https?:\/\//i.test(rawUrl)) return rawUrl;
  if (!repoUrl) return rawUrl;
  const clean = rawUrl.replace(/^\.\//, '').replace(/^\//, '');
  const rawBase = repoUrl.replace('https://github.com/', 'https://raw.githubusercontent.com/');
  return `${rawBase}/main/${clean}`;
}

function renderInline(text: string, repoUrl?: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /(!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let k = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith('![')) {
      const m = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/.exec(token);
      if (m) {
        nodes.push(
          <img
            key={`img-${k++}`}
            className="p2-readme-inline-img"
            src={resolveAssetUrl(m[2], repoUrl)}
            alt={m[1] || 'README asset'}
            loading="lazy"
          />,
        );
      }
    } else if (token.startsWith('[')) {
      const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(token);
      if (m) {
        const href = /^https?:\/\//i.test(m[2]) ? m[2] : resolveAssetUrl(m[2], repoUrl);
        nodes.push(
          <a key={`a-${k++}`} href={href} target="_blank" rel="noreferrer">
            {m[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith('`')) {
      nodes.push(
        <code key={`c-${k++}`} className="p2-readme-inline-code" dir="ltr">
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('**')) {
      nodes.push(<strong key={`b-${k++}`}>{token.slice(2, -2)}</strong>);
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function parseTable(lines: string[]): { headers: string[]; rows: string[][] } | null {
  if (lines.length < 2) return null;
  const splitRow = (line: string) =>
    line
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => cell.trim());
  const headers = splitRow(lines[0]);
  const sep = splitRow(lines[1]);
  if (!headers.length || !sep.every((cell) => /^:?-{2,}:?$/.test(cell))) return null;
  const rows = lines.slice(2).map(splitRow);
  return { headers, rows };
}

export default function ReadmeRenderer({
  markdown,
  repoUrl,
}: {
  markdown: string;
  repoUrl?: string;
}) {
  const normalized = markdown.replace(/\r\n/g, '\n');
  const codeChunks = normalized.split(/\n```/);

  return (
    <div className="p2-readme-doc-body">
      {codeChunks.map((chunk, chunkIdx) => {
        if (chunkIdx % 2 === 1) {
          const nl = chunk.indexOf('\n');
          const lang = (nl >= 0 ? chunk.slice(0, nl) : '').trim().toLowerCase();
          const code = nl >= 0 ? chunk.slice(nl + 1) : chunk;
          const isDiagram = lang === 'mermaid' || /[┌┐└┘│─►▼▲◄╔╗╚╝║═]/.test(code);
          return (
            <div key={`code-${chunkIdx}`} className={isDiagram ? 'p2-readme-diagram' : 'p2-readme-code-wrap'}>
              {(lang || isDiagram) && (
                <div className="p2-readme-code-label" dir="ltr">
                  {isDiagram ? (lang ? `DIAGRAM · ${lang.toUpperCase()}` : 'ARCHITECTURE DIAGRAM') : lang.toUpperCase()}
                </div>
              )}
              <pre className="p2-readme-code" dir="ltr">
                <code>{code}</code>
              </pre>
            </div>
          );
        }

        const blocks = chunk.split(/\n{2,}/);
        return blocks.map((rawBlock, bIdx) => {
          const block = rawBlock.trim();
          if (!block) return null;
          const key = `b-${chunkIdx}-${bIdx}`;
          const lines = block.split('\n');

          if (lines.length >= 2 && lines[0].includes('|')) {
            const tbl = parseTable(lines);
            if (tbl) {
              return (
                <div key={key} className="p2-readme-table-wrap">
                  <table className="p2-readme-table">
                    <thead>
                      <tr>
                        {tbl.headers.map((h, i) => (
                          <th key={i}>{renderInline(h, repoUrl)}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {tbl.headers.map((_, cIdx) => (
                            <td key={cIdx}>{renderInline(row[cIdx] ?? '', repoUrl)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
          }

          if (block.startsWith('#### ')) return <h4 key={key}>{renderInline(block.slice(5), repoUrl)}</h4>;
          if (block.startsWith('### ')) return <h4 key={key}>{renderInline(block.slice(4), repoUrl)}</h4>;
          if (block.startsWith('## ')) return <h3 key={key}>{renderInline(block.slice(3), repoUrl)}</h3>;
          if (block.startsWith('# ')) return <h2 key={key}>{renderInline(block.slice(2), repoUrl)}</h2>;
          if (/^[-*_]{3,}$/.test(block)) return <hr key={key} />;

          if (lines.every((l) => l.trim().startsWith('>'))) {
            return (
              <blockquote key={key} className="p2-readme-quote">
                {renderInline(lines.map((l) => l.replace(/^\s*>\s?/, '')).join('\n'), repoUrl)}
              </blockquote>
            );
          }

          if (lines.every((l) => /^\s*[-*•]\s+/.test(l))) {
            return (
              <ul key={key}>
                {lines.map((l, i) => (
                  <li key={i}>{renderInline(l.replace(/^\s*[-*•]\s+/, ''), repoUrl)}</li>
                ))}
              </ul>
            );
          }

          if (lines.every((l) => /^\s*\d+\.\s+/.test(l))) {
            return (
              <ol key={key} className="p2-readme-ol">
                {lines.map((l, i) => (
                  <li key={i}>{renderInline(l.replace(/^\s*\d+\.\s+/, ''), repoUrl)}</li>
                ))}
              </ol>
            );
          }

          return <p key={key}>{renderInline(block, repoUrl)}</p>;
        });
      })}
    </div>
  );
}
