/**
 * DEMO DATA — local, static course catalogue for the demo phase.
 *
 * Nothing here comes from Supabase. When production content is ready, replace
 * the exports below (getSubject / getLesson / etc.) with data-layer calls and
 * keep the same types, so the pages need no changes.
 *
 * `videoUrl` and `pdfUrl` are intentionally absent on every lesson: no video or
 * PDF exists yet, so the UI shows "Coming Soon". Add real URLs here later.
 */

export type Lesson = {
  slug: string
  title: string
  description: string
  minutes: number
  /** Future: Hindi video lecture URL. Leave undefined until it exists. */
  videoUrl?: string
  /** Future: PDF resource URL. Leave undefined until it exists. */
  pdfUrl?: string
  notes: string[]
}

export type CourseModule = {
  title: string
  description: string
  lessons: Lesson[]
}

export type Subject = {
  slug: string
  name: string
  tagline: string
  intro: string
  outcomes: string[]
  icon: string
  iconBg: string
  iconColor: string
  modules: CourseModule[]
}

export type ComingSoonSubject = {
  slug: string
  name: string
  tagline: string
  icon: string
}

/* ---------- helpers ---------- */

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

type LessonInput = [title: string, description: string, minutes: number, notes: string[]]

function mod(title: string, description: string, lessons: LessonInput[]): CourseModule {
  return {
    title,
    description,
    lessons: lessons.map(([t, d, minutes, notes]) => ({
      slug: slugify(t),
      title: t,
      description: d,
      minutes,
      notes,
    })),
  }
}

/* ---------- catalogue ---------- */

export const SUBJECTS: Subject[] = [
  {
    slug: 'excel',
    name: 'Excel',
    tagline: 'VLOOKUP, pivot tables, dashboards and data analysis',
    intro:
      'Excel is the most-used analytics tool in Indian workplaces. Learn to clean data, write lookup and logical formulas, summarise with pivot tables and build simple dashboards.',
    outcomes: [
      'Clean and structure raw data',
      'Use lookup, logical and text functions confidently',
      'Summarise data with pivot tables',
      'Build a basic interactive dashboard',
    ],
    icon: 'table_chart',
    iconBg: 'bg-[#d8f3dc]',
    iconColor: 'text-[#004a31]',
    modules: [
      mod('Excel Foundations', 'Get comfortable with the workbook and core formulas.', [
        ['Interface, Rows and Cells', 'Navigate workbooks, sheets, ranges and shortcuts.', 12, ['Workbook, worksheet, cell and range', 'Keyboard shortcuts that save time']],
        ['Basic Formulas and Functions', 'SUM, AVERAGE, COUNT, MIN and MAX with absolute references.', 18, ['Relative vs absolute references', 'Auto-fill and formula copying']],
        ['Formatting and Data Types', 'Number, date and text formats; conditional formatting.', 15, ['Common date-format pitfalls', 'Conditional formatting rules']],
      ]),
      mod('Data Cleaning', 'Turn messy data into analysis-ready tables.', [
        ['Sorting and Filtering', 'Sort, multi-level sort and advanced filters.', 14, ['Custom sort order', 'Filter by colour and condition']],
        ['Text Functions', 'TRIM, CLEAN, LEFT, RIGHT, MID, TEXTJOIN and Flash Fill.', 20, ['Splitting full names', 'Removing extra spaces']],
        ['Removing Duplicates and Errors', 'Find duplicates, handle blanks and fix common errors.', 16, ['Remove Duplicates tool', 'IFERROR and ISBLANK']],
      ]),
      mod('Lookups and Logic', 'Combine data from multiple tables and apply rules.', [
        ['IF, AND, OR and Nested IF', 'Build decision logic into your sheets.', 20, ['Nested IF vs IFS', 'Combining AND/OR']],
        ['VLOOKUP and HLOOKUP', 'Fetch matching values from another table.', 22, ['Exact vs approximate match', 'Common VLOOKUP errors']],
        ['XLOOKUP and INDEX-MATCH', 'Modern, flexible lookups.', 22, ['Why INDEX-MATCH still matters', 'XLOOKUP return arrays']],
      ]),
      mod('Pivot Tables and Dashboards', 'Summarise and present your results.', [
        ['Creating Pivot Tables', 'Rows, columns, values and filters.', 20, ['Grouping dates and numbers', 'Refreshing pivots']],
        ['Charts and Slicers', 'Pick the right chart and add interactivity.', 18, ['Chart selection guide', 'Connecting slicers to pivots']],
        ['Build a Mini Dashboard', 'Combine pivots, charts and slicers into one view.', 25, ['Dashboard layout principles', 'Keeping it print-ready']],
      ]),
    ],
  },
  {
    slug: 'sql',
    name: 'SQL',
    tagline: 'Master SQL queries, joins, aggregations and window functions',
    intro:
      'SQL is the core skill for every data analyst role. Start from SELECT and finish with joins, subqueries and window functions that interviewers love to ask about.',
    outcomes: [
      'Write SELECT queries with filters and sorting',
      'Aggregate data with GROUP BY and HAVING',
      'Combine tables using JOINs',
      'Use subqueries, CTEs and window functions',
    ],
    icon: 'storage',
    iconBg: 'bg-[#dae2fd]',
    iconColor: 'text-[#00236f]',
    modules: [
      mod('SQL Basics', 'Read data from a single table.', [
        ['What is a Database', 'Tables, rows, columns, keys and relational databases.', 10, ['Primary and foreign keys', 'SQL vs spreadsheets']],
        ['SELECT and FROM', 'Choose columns, aliases and DISTINCT.', 14, ['Selecting specific columns', 'Using aliases']],
        ['WHERE, ORDER BY and LIMIT', 'Filter, sort and limit results.', 18, ['Comparison and logical operators', 'LIKE, IN, BETWEEN']],
      ]),
      mod('Aggregations', 'Summarise data into insights.', [
        ['Aggregate Functions', 'COUNT, SUM, AVG, MIN and MAX.', 14, ['COUNT(*) vs COUNT(column)', 'NULL behaviour']],
        ['GROUP BY and HAVING', 'Group rows and filter groups.', 20, ['WHERE vs HAVING', 'Grouping by multiple columns']],
        ['CASE Expressions', 'Conditional logic inside queries.', 16, ['Bucketing values', 'Conditional aggregation']],
      ]),
      mod('Joins', 'Combine data from multiple tables.', [
        ['INNER JOIN', 'Match rows across tables.', 18, ['Join conditions', 'Table aliases']],
        ['LEFT, RIGHT and FULL JOIN', 'Keep unmatched rows when you need them.', 22, ['Finding missing records', 'NULLs after outer joins']],
        ['Self Joins and Cross Joins', 'Join a table to itself and generate combinations.', 16, ['Employee-manager example', 'When to avoid cross joins']],
      ]),
      mod('Advanced SQL', 'Techniques asked in most interviews.', [
        ['Subqueries', 'Use queries inside queries.', 20, ['Scalar vs table subqueries', 'Correlated subqueries']],
        ['CTEs', 'Write readable multi-step queries with WITH.', 18, ['CTE vs subquery', 'Chaining CTEs']],
        ['Window Functions', 'ROW_NUMBER, RANK, LAG, LEAD and running totals.', 28, ['PARTITION BY and ORDER BY', 'Top-N per group']],
      ]),
    ],
  },
  {
    slug: 'python',
    name: 'Python',
    tagline: 'Pandas, NumPy, data cleaning and exploratory analysis',
    intro:
      'Python lets you automate analysis and handle data far beyond what a spreadsheet can. Learn the language basics, then move to NumPy, Pandas and visualisation.',
    outcomes: [
      'Write Python with variables, loops and functions',
      'Work with lists, dictionaries and files',
      'Clean and analyse data with Pandas',
      'Create basic charts for exploratory analysis',
    ],
    icon: 'code',
    iconBg: 'bg-[#fff3e0]',
    iconColor: 'text-[#e65100]',
    modules: [
      mod('Python Basics', 'Learn the language fundamentals.', [
        ['Setup and First Program', 'Install Python, use notebooks and print output.', 12, ['Anaconda vs plain Python', 'Jupyter notebook basics']],
        ['Variables and Data Types', 'Numbers, strings, booleans and type conversion.', 16, ['Naming rules', 'f-strings']],
        ['Conditions and Loops', 'if/else, for and while loops.', 20, ['Indentation rules', 'break and continue']],
        ['Functions', 'Define reusable code with parameters and return values.', 18, ['Default arguments', 'Scope basics']],
      ]),
      mod('Data Structures', 'Store and organise data.', [
        ['Lists and Tuples', 'Indexing, slicing and common methods.', 16, ['List comprehensions', 'Mutable vs immutable']],
        ['Dictionaries and Sets', 'Key-value data and unique collections.', 16, ['Looping over dicts', 'Set operations']],
        ['Reading and Writing Files', 'Work with text and CSV files.', 14, ['with open()', 'CSV module basics']],
      ]),
      mod('NumPy and Pandas', 'The core analytics libraries.', [
        ['NumPy Arrays', 'Create arrays and use vectorised operations.', 18, ['Array vs list', 'Broadcasting basics']],
        ['Pandas DataFrames', 'Load, inspect and select data.', 22, ['head, info, describe', 'loc vs iloc']],
        ['Cleaning Data with Pandas', 'Handle missing values, duplicates and types.', 24, ['fillna and dropna', 'Fixing dtypes']],
        ['GroupBy and Merge', 'Aggregate and combine DataFrames.', 24, ['groupby + agg', 'merge types like SQL joins']],
      ]),
      mod('Exploratory Analysis', 'Understand data visually.', [
        ['Visualisation with Matplotlib', 'Line, bar and scatter plots.', 20, ['Labels and titles', 'Choosing chart types']],
        ['EDA Mini Project', 'Explore a dataset end to end.', 30, ['Question-driven EDA', 'Summarising findings']],
      ]),
    ],
  },
  {
    slug: 'power-bi',
    name: 'Power BI',
    tagline: 'DAX formulas, data modeling and interactive dashboards',
    intro:
      'Power BI is the leading business-intelligence tool in India. Connect data, model relationships, write DAX measures and publish interactive dashboards.',
    outcomes: [
      'Connect and transform data with Power Query',
      'Design a star-schema data model',
      'Write core DAX measures',
      'Build and polish an interactive report',
    ],
    icon: 'bar_chart',
    iconBg: 'bg-[#fce4ec]',
    iconColor: 'text-[#c2185b]',
    modules: [
      mod('Getting Started', 'Understand Power BI and load data.', [
        ['Power BI Overview', 'Desktop, Service and the report workflow.', 12, ['Report, dataset, dashboard', 'Desktop vs Service']],
        ['Connecting to Data', 'Import Excel and CSV sources.', 14, ['Import vs DirectQuery', 'Refreshing data']],
      ]),
      mod('Power Query', 'Transform data before analysis.', [
        ['Power Query Editor Basics', 'Applied steps, types and column operations.', 18, ['Applied steps pane', 'Promote headers']],
        ['Merge and Append Queries', 'Combine tables the right way.', 20, ['Merge vs append', 'Join kinds']],
        ['Cleaning Messy Data', 'Split, replace, unpivot and fix errors.', 22, ['Unpivot columns', 'Handling nulls']],
      ]),
      mod('Data Modeling and DAX', 'Build a model and calculate measures.', [
        ['Relationships and Star Schema', 'Fact and dimension tables.', 20, ['Cardinality', 'Cross-filter direction']],
        ['DAX Basics', 'Calculated columns vs measures.', 22, ['SUM, COUNT, DIVIDE', 'Row vs filter context']],
        ['CALCULATE and Time Intelligence', 'Filter logic and date calculations.', 26, ['CALCULATE with filters', 'YTD and previous-period']],
      ]),
      mod('Visualisation and Reports', 'Present insights clearly.', [
        ['Charts and Visuals', 'Pick the right visual for the question.', 18, ['Cards, bars, lines, maps', 'Formatting basics']],
        ['Slicers, Filters and Drill-through', 'Make reports interactive.', 18, ['Sync slicers', 'Drill-through pages']],
        ['Build a Sales Dashboard', 'Create a complete report page.', 30, ['Layout and colour tips', 'Publishing basics']],
      ]),
    ],
  },
  {
    slug: 'statistics',
    name: 'Statistics',
    tagline: 'Descriptive stats, probability, distributions and hypothesis testing',
    intro:
      'Statistics is the reasoning layer behind every analysis. Learn to describe data, understand probability and test whether a pattern is real.',
    outcomes: [
      'Summarise data with mean, median and spread',
      'Reason about probability and distributions',
      'Understand sampling and confidence intervals',
      'Run and interpret a hypothesis test',
    ],
    icon: 'functions',
    iconBg: 'bg-[#ede7f6]',
    iconColor: 'text-[#6200ea]',
    modules: [
      mod('Descriptive Statistics', 'Summarise and describe data.', [
        ['Types of Data', 'Categorical, numerical, discrete and continuous.', 10, ['Nominal vs ordinal', 'Choosing summaries by data type']],
        ['Mean, Median and Mode', 'Measures of central tendency.', 14, ['When the mean misleads', 'Outliers']],
        ['Variance and Standard Deviation', 'Measures of spread.', 18, ['Population vs sample', 'Range and IQR']],
      ]),
      mod('Probability', 'The language of uncertainty.', [
        ['Probability Basics', 'Events, sample spaces and rules.', 16, ['Addition and multiplication rules', 'Independent events']],
        ['Conditional Probability and Bayes', 'Update beliefs with new information.', 22, ['Bayes theorem example', 'Common misconceptions']],
      ]),
      mod('Distributions', 'Patterns that data follows.', [
        ['Normal Distribution', 'The bell curve and z-scores.', 20, ['68-95-99.7 rule', 'Standardisation']],
        ['Binomial and Poisson', 'Counting successes and events.', 18, ['When to use which', 'Real-world examples']],
      ]),
      mod('Inference', 'Draw conclusions from samples.', [
        ['Sampling and Central Limit Theorem', 'Why samples work.', 18, ['Sampling methods', 'CLT intuition']],
        ['Confidence Intervals', 'Quantify uncertainty around estimates.', 18, ['Interpreting 95%', 'Margin of error']],
        ['Hypothesis Testing', 'Null, alternative, p-value and errors.', 26, ['t-test overview', 'Type I and II errors']],
      ]),
    ],
  },
]

export const COMING_SOON_SUBJECTS: ComingSoonSubject[] = [
  {
    slug: 'data-science',
    name: 'Data Science',
    tagline: 'Machine learning, model validation and applied AI',
    icon: 'psychology',
  },
]

/* ---------- lookups ---------- */

export function getSubject(slug: string): Subject | undefined {
  return SUBJECTS.find((s) => s.slug === slug)
}

export function getAllLessons(subject: Subject): Lesson[] {
  return subject.modules.flatMap((m) => m.lessons)
}

export function countLessons(subject: Subject): number {
  return getAllLessons(subject).length
}

export function getLessonContext(subjectSlug: string, lessonSlug: string) {
  const subject = getSubject(subjectSlug)
  if (!subject) return undefined
  const lessons = getAllLessons(subject)
  const index = lessons.findIndex((l) => l.slug === lessonSlug)
  if (index === -1) return undefined
  const lesson = lessons[index]
  const parent = subject.modules.find((m) => m.lessons.includes(lesson))!
  return {
    subject,
    lesson,
    module: parent,
    index,
    total: lessons.length,
    prev: lessons[index - 1],
    next: lessons[index + 1],
  }
}
