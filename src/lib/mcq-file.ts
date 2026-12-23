/** Reads an MCQ sheet (.xlsx or .csv) in the browser and checks every row. */

export const MCQ_COLUMNS = [
  'topic',
  'question',
  'option_a',
  'option_b',
  'option_c',
  'option_d',
  'correct_answer',
  'explanation',
  'difficulty',
] as const

export type McqRow = Record<(typeof MCQ_COLUMNS)[number], string>
export type McqFile = { rows: McqRow[]; problems: string[] }

const REQUIRED = ['question', 'option_a', 'option_b', 'option_c', 'option_d', 'correct_answer']

const LEVELS: Record<string, string> = {
  '': 'Beginner',
  beginner: 'Beginner',
  easy: 'Beginner',
  intermediate: 'Intermediate',
  medium: 'Intermediate',
  advanced: 'Advanced',
  hard: 'Advanced',
}

export const SAMPLE_CSV =
  MCQ_COLUMNS.join(',') +
  '\r\nSQL Basics,Which clause filters rows?,ORDER BY,GROUP BY,WHERE,HAVING,C,WHERE keeps only the rows that match a condition.,Beginner\r\n'

export async function readMcqFile(file: File): Promise<McqFile> {
  return checkRows(await readCells(file))
}

async function readCells(file: File): Promise<string[][]> {
  if (/\.csv$/i.test(file.name)) return parseCsv(await file.text())
  const { readSheet } = await import('read-excel-file/browser')
  const sheet = await readSheet(file)
  return sheet.map((row) => row.map((cell) => (cell === null ? '' : String(cell))))
}

/** Handles quoted cells, which may hold commas, line breaks and doubled quotes. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [[]]
  let cell = ''
  let quoted = false
  const source = text.replace(/^\uFEFF/, '')

  for (let i = 0; i < source.length; i++) {
    const char = source[i]
    if (quoted) {
      if (char !== '"') cell += char
      else if (source[i + 1] === '"') {
        cell += '"'
        i++
      } else quoted = false
    } else if (char === '"' && cell === '') {
      quoted = true
    } else if (char === ',' || char === '\n') {
      rows[rows.length - 1].push(cell.replace(/\r$/, ''))
      cell = ''
      if (char === '\n') rows.push([])
    } else {
      cell += char
    }
  }
  rows[rows.length - 1].push(cell.replace(/\r$/, ''))
  return rows
}

export function checkRows(cells: string[][]): McqFile {
  const header = (cells[0] ?? []).map((h) =>
    h
      .trim()
      .toLowerCase()
      .replace(/[^a-z]+/g, '_')
      .replace(/^(correct|answer)$/, 'correct_answer')
      .replace(/^level$/, 'difficulty')
  )
  const missing = REQUIRED.filter((name) => !header.includes(name))
  if (missing.length > 0) {
    return { rows: [], problems: [`These columns are missing: ${missing.join(', ')}.`] }
  }

  const rows: McqRow[] = []
  const problems: string[] = []
  const seen = new Set<string>()

  cells.slice(1).forEach((line, i) => {
    if (line.every((value) => !value.trim())) return
    const row = Object.fromEntries(
      MCQ_COLUMNS.map((name) => [name, (line[header.indexOf(name)] ?? '').trim()])
    ) as McqRow

    const empty = REQUIRED.filter((name) => !row[name as keyof McqRow])
    const answer = row.correct_answer.toUpperCase().replace(/^OPTION[ _]*/, '')
    const level = LEVELS[row.difficulty.toLowerCase()]
    const problem =
      empty.length > 0
        ? `${empty.join(', ')} is empty`
        : !/^[ABCD]$/.test(answer)
          ? `correct_answer must be A, B, C or D, not “${row.correct_answer}”`
          : !level
            ? `difficulty must be Beginner, Intermediate or Advanced, not “${row.difficulty}”`
            : seen.has(row.question)
              ? 'the same question is already above'
              : null

    if (problem) {
      problems.push(`Row ${i + 2}: ${problem}.`)
      return
    }
    seen.add(row.question)
    rows.push({ ...row, correct_answer: answer, difficulty: level })
  })
  return { rows, problems }
}
