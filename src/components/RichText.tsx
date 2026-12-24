import { Fragment } from 'react'

type Block =
  | { kind: 'text'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'table'; head: string[]; rows: string[][] }

const FENCE = /^\s*```/
const TABLE_ROW = /^\s*\|.*\|\s*$/
const TABLE_RULE = /^\s*\|(\s*:?-+:?\s*\|)+\s*$/

/** Splits a table line into cells. `\|` is a pipe inside a cell. */
function splitRow(line: string): string[] {
  return line
    .trim()
    .slice(1, -1)
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replaceAll('\\|', '|'))
}

function parseBlocks(source: string): Block[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n')
  const blocks: Block[] = []
  let text: string[] = []

  function endText() {
    const joined = text.join('\n').replace(/^\n+|\n+$/g, '')
    if (joined) blocks.push({ kind: 'text', text: joined })
    text = []
  }

  for (let i = 0; i < lines.length; i++) {
    if (FENCE.test(lines[i])) {
      endText()
      const code: string[] = []
      while (++i < lines.length && !FENCE.test(lines[i])) code.push(lines[i])
      blocks.push({ kind: 'code', text: code.join('\n') })
    } else if (TABLE_ROW.test(lines[i]) && TABLE_RULE.test(lines[i + 1] ?? '')) {
      endText()
      const head = splitRow(lines[i])
      const rows: string[][] = []
      i++
      while (TABLE_ROW.test(lines[i + 1] ?? '')) rows.push(splitRow(lines[++i]))
      blocks.push({ kind: 'table', head, rows })
    } else {
      text.push(lines[i])
    }
  }
  endText()
  return blocks
}

/** Text with `code` between single backticks. */
function Inline({ text }: { text: string }) {
  return text.split(/`([^`\n]+)`/).map((part, i) =>
    i % 2 ? (
      <code
        key={i}
        className="rounded bg-ground border border-line px-1 py-px font-mono text-[0.9em] font-normal"
      >
        {part}
      </code>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  )
}

/**
 * Shows text from the database that may hold ``` code blocks, small | tables | and `code`.
 * React escapes all of it, so HTML in the text is never run.
 */
export default function RichText({ children }: { children: string }) {
  return (
    <div className="min-w-0 space-y-3 break-words">
      {parseBlocks(children).map((block, i) => {
        if (block.kind === 'text') {
          return (
            <p key={i} className="whitespace-pre-line">
              <Inline text={block.text} />
            </p>
          )
        }
        if (block.kind === 'code') {
          return (
            <pre
              key={i}
              tabIndex={0}
              className="overflow-x-auto whitespace-pre-wrap sm:whitespace-pre rounded-lg bg-ground border border-line px-4 py-2.5 text-sm leading-relaxed font-mono font-normal text-ink"
            >
              {block.text}
            </pre>
          )
        }
        return (
          <div key={i} tabIndex={0} className="overflow-x-auto">
            <table className="text-left text-sm font-normal text-ink">
              <thead>
                <tr className="bg-azure-soft text-navy">
                  {block.head.map((cell, j) => (
                    <th key={j} scope="col" className="font-semibold px-3 py-1">
                      <Inline text={cell} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, j) => (
                  <tr key={j} className="border-b border-line">
                    {row.map((cell, k) => (
                      <td
                        key={k}
                        className={`px-3 py-1 tabular-nums ${cell === 'NULL' ? 'text-faint' : ''}`}
                      >
                        <Inline text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      })}
    </div>
  )
}
