import { CARD, Icon } from '@/components/ui'
import type { Language } from '@/lib/modules'

type Table = { name: string; columns: string[]; rows: (string | number | null)[][] }

/** The tables that the practical questions are about. Orders is also used in the notes. */
const TABLES: Table[] = [
  {
    name: 'orders',
    columns: ['order_id', 'order_date', 'city', 'product', 'category', 'qty', 'price', 'amount'],
    rows: [
      [1001, '2026-04-01', 'Ahmedabad', 'Tea', 'Drinks', 10, 120, 1200],
      [1002, '2026-04-01', 'Mumbai', 'Biscuit', 'Snacks', 25, 60, 1500],
      [1003, '2026-04-02', 'Delhi', 'Rice', 'Grocery', 5, 450, 2250],
      [1004, '2026-04-03', 'Ahmedabad', 'Biscuit', 'Snacks', 15, 60, 900],
      [1005, '2026-04-04', 'Pune', 'Tea', 'Drinks', 8, 120, 960],
      [1006, '2026-04-05', 'Mumbai', 'Rice', 'Grocery', 10, 450, 4500],
      [1007, '2026-04-06', 'Delhi', 'Chips', 'Snacks', 14, 80, 1120],
      [1008, '2026-04-07', 'Mumbai', 'Tea', 'Drinks', 20, 120, 2400],
      [1009, '2026-04-08', 'Ahmedabad', 'Rice', 'Grocery', 4, 450, 1800],
      [1010, '2026-04-09', 'Pune', 'Chips', 'Snacks', 9, 80, 720],
    ],
  },
  {
    name: 'employees',
    columns: ['emp_id', 'name', 'dept_id', 'salary'],
    rows: [
      [101, 'Asha', 1, 90000],
      [102, 'Ravi', 1, 60000],
      [103, 'Meena', 2, 75000],
      [104, 'Imran', 2, 75000],
      [105, 'Kavya', 3, 40000],
      [106, 'John', null, 50000],
    ],
  },
  {
    name: 'departments',
    columns: ['dept_id', 'dept_name'],
    rows: [
      [1, 'Sales'],
      [2, 'Finance'],
      [3, 'HR'],
      [4, 'IT'],
    ],
  },
]

const RIGHT_ALIGNED = ['qty', 'price', 'amount', 'salary']

function SampleTable({ name, columns, rows }: Table) {
  return (
    <section>
      <h3 className="font-semibold text-navy">{name}</h3>
      <div tabIndex={0} role="group" aria-label={`${name} table`} className="mt-1 overflow-x-auto">
        <table className="w-full text-sm whitespace-nowrap">
          <thead>
            <tr className="border-b border-line-strong text-left text-navy">
              {columns.map((c) => (
                <th
                  key={c}
                  scope="col"
                  className={`py-2 pr-4 font-semibold ${RIGHT_ALIGNED.includes(c) ? 'text-right' : ''}`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-b border-line last:border-0">
                {row.map((value, i) => (
                  <td
                    key={columns[i]}
                    className={`py-2 pr-4 ${RIGHT_ALIGNED.includes(columns[i]) ? 'text-right tabular-nums' : ''}`}
                  >
                    {value ?? 'NULL'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default function SampleTables({ lang }: { lang: Language }) {
  return (
    <details className={`${CARD} group border-azure`}>
      <summary className="flex items-center gap-3 p-4 sm:p-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <Icon name="table_chart" className="shrink-0 text-azure" />
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-navy">
            {lang === 'hi' ? 'Pehle yeh tables dekho' : 'See these tables first'}
          </span>
          <span className="block text-sm text-muted">
            {lang === 'hi'
              ? 'Neeche ke questions inhi tables par hain.'
              : 'The questions below use them.'}
          </span>
        </span>
        <Icon
          name="chevron_right"
          className="shrink-0 text-azure transition-transform group-open:rotate-90"
        />
      </summary>
      <div className="px-4 sm:px-5 pb-5">
        <div className="grid gap-6 lg:grid-cols-2">
          {TABLES.map((t) => (
            <div key={t.name} className="min-w-0 lg:first:col-span-2">
              <SampleTable {...t} />
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">
          {lang === 'hi'
            ? 'orders ka naam Python mein df hai aur Power BI mein Orders. Excel mein orders ka data A1 se H11 tak hai, isliye amount column H mein hai.'
            : 'The orders table is called df in Python and Orders in Power BI. In Excel its data is in A1 to H11, so amount is in column H.'}
        </p>
      </div>
    </details>
  )
}
