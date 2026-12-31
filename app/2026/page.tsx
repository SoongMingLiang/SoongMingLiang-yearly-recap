import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { CSSProperties } from 'react'
import { closes, counted, days, letter, name, type Day } from './content'

const kinds = { went: 'Went', made: 'Made', together: 'Together', live: 'Live' }
const ratio = { wide: 4 / 3, square: 1, tall: 3 / 4 }

const utc = (date: string) => new Date(`${date}T00:00:00Z`)
const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' })
const vars = (values: Record<string, string | number>) => values as CSSProperties
const asset = (file: string) => `/2026/${file}`

// Every date of the year, in order.
const year = Array.from({ length: 365 }, (_, i) => {
  const date = new Date(Date.UTC(2026, 0, i + 1))
  const iso = date.toISOString().slice(0, 10)
  return { iso, month: date.getUTCMonth(), day: date.getUTCDate() - 1, kept: days.filter((d) => d.date === iso) }
})

const months = Array.from({ length: 12 }, (_, m) => ({
  name: format(new Date(Date.UTC(2026, m, 1)), { month: 'long' }),
  dates: year.filter((d) => d.month === m),
}))

// Digits on an 8 x 15 grid, strokes 3 thick, corners off.
const numeral = (text: string) => [...text].flatMap((digit, g) =>
  Array.from({ length: 8 * 15 }, (_, i) => ({ g, c: Math.floor(i / 15), r: i % 15 })).filter(({ c, r }) => {
    if ((c === 0 || c === 7) && (r === 0 || r === 14)) return false
    const left = c < 3
    const right = c > 4
    const upper = r >= 3 && r <= 5
    const middle = r >= 6 && r <= 8
    const lower = r >= 9 && r <= 11
    if (digit === '7') return right || r < 3
    if (digit === '0') return left || right || r < 3 || r > 11
    if (upper) return digit === '2' ? right : left
    if (lower) return digit === '2' ? left : left || right
    return middle || r < 3 || r > 11
  }),
)
// "2026" is exactly 365 tiles. "2027" is 327, and the line of 38 under it makes 365 again.
const cells = numeral('2026')
const nextCells = [
  ...Array.from({ length: 38 }, (_, c) => ({ g: 0, c, r: 16 })),
  ...numeral('2027'),
]
for (const { length } of [cells, nextCells]) if (length !== 365) throw new Error(`Numeral has ${length} tiles, expected 365`)
const stray = days.find((d) => !year.some((y) => y.iso === d.date))
if (stray) throw new Error(`"${stray.title}" has a date outside 2026: ${stray.date}`)

const keptDates = new Set(days.map((d) => d.date)).size

// How a photo sits in its month's bento box (12 columns wide).
//   tall 3 x 2, low 6 x 1, big 6 x 2, duo and full: caption beside the photo, solo: caption gets its own cell
type Size = 'tall' | 'low' | 'big' | 'duo' | 'full' | 'solo'

const widths: Record<Size, string> = { tall: '25vw', low: '28vw', big: '50vw', duo: '28vw', full: '50vw', solo: '60vw' }

// Every mix below fills its box completely, so any number of photos packs without holes.
function sizes(items: Day[], withName: boolean): Size[] {
  if (!items.length) return []
  if (items.length === 1) return [withName ? 'solo' : 'full']
  if (items.length === 2) return items.map(() => (withName ? 'tall' : 'duo'))
  if (items.length === 4) return items.map(() => 'tall')
  // Of three, the widest photo takes the double-width cell.
  const widest = items.reduce((best, d) => (ratio[d.shape] > ratio[best.shape] ? d : best))
  return items.map((d) => (d !== widest ? 'tall' : withName ? 'low' : 'big'))
}

// Rows of up to four, as even as possible: 7 photos become 4 and 3.
function toRows(items: Day[]) {
  const count = Math.ceil(items.length / 4)
  return Array.from({ length: count }, (_, r) => items.filter((_, i) => Math.floor((i * count) / items.length) === r))
}

function Moment({ day, size }: { day: Day; size: Size }) {
  const date = utc(day.date)
  const nth = days.filter((d) => d.date === day.date).indexOf(day)
  const style = vars({ '--ratio': ratio[day.shape], '--focus': day.focus ?? '50% 50%' })
  return (
    <article className={`moment ${size} ${day.kind}`} style={style}>
      <div id={nth ? `${day.date}-${nth + 1}` : day.date} className="frame">
        {day.video ? (
          <video src={asset(day.video)} poster={day.photo && asset(day.photo)} aria-label={day.title} controls playsInline preload="none" />
        ) : day.photo ? (
          <Image src={asset(day.photo)} alt={day.title} fill sizes={`(max-width: 900px) ${size === 'tall' ? 50 : 95}vw, ${widths[size]}`} />
        ) : (
          <span aria-hidden>{date.getUTCDate()}</span>
        )}
      </div>
      <div className="caption">
        <p className="when">
          {day.place && `${day.place}, `}
          {format(date, { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
        <h3>{day.title}</h3>
        {day.note && <p>{day.note}</p>}
      </div>
    </article>
  )
}

function Month({ month }: { month: (typeof months)[number] }) {
  const kept = month.dates.flatMap((d) => d.kept)
  const first = kept.length > 4 ? kept.slice(0, 3) : kept.length === 4 ? kept.slice(0, 2) : kept
  const rest = kept.slice(first.length)
  const firstSizes = sizes(first, true)
  // Short names are set wider, and --em is how wide the name ends up, so it always fits its cell.
  const stretch = Math.min(150, Math.max(80, 60 + 270 / month.name.length))
  const em = month.name.length * stretch * 0.0076
  const shape = first.length === 1 ? ` ${first[0].shape}` : ''
  return (
    <section className={`bento month n${first.length}${shape}`}>
      <div className="head">
        <h2 style={vars({ '--stretch': stretch, '--em': em })}>{month.name}</h2>
        <div className="strip" aria-hidden>
          {month.dates.map((d) => (
            <i key={d.iso} className={d.kept[0]?.kind} />
          ))}
        </div>
      </div>
      {first.map((d, i) => (
        <Moment key={d.title} day={d} size={firstSizes[i]} />
      ))}
      {!kept.length && <p className="ordinary">Ordinary, all {month.dates.length} of them. That was the good part.</p>}
      {rest.length > 0 &&
        toRows(rest).flatMap((row) => {
          const rowSizes = sizes(row, false)
          return row.map((d, i) => <Moment key={d.title} day={d} size={rowSizes[i]} />)
        })}
    </section>
  )
}

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  // ponytail: a closed door, not a lock. Photos still open by direct link; use a password if this must be private.
  const { view } = await searchParams
  if (Date.now() >= closes.getTime() && view !== 'true') notFound()

  return (
    <main>
      <header className="cover">
        <div className="pin">
          <h1>{name}’s 2026</h1>
          <nav className="tiles" aria-label="Days I kept">
            {months.map((m, i) => (
              <span key={m.name} className="label" style={vars({ '--m': i })} aria-hidden>
                {m.name}
              </span>
            ))}
            {year.map((d, i) => {
              const { g, c, r } = cells[i]
              const style = vars({ '--i': i, '--c': c, '--r': r, '--m': d.month, '--d': d.day })
              const kept = d.kept[0]
              return kept ? (
                <a
                  key={d.iso}
                  href={`#${d.iso}`}
                  className={`g${g} ${kept.kind}${d.day > 15 ? ' late' : ''}`}
                  style={style}
                  aria-label={`${format(utc(d.iso), { day: 'numeric', month: 'long' })}: ${kept.title}`}
                  data-title={kept.title}
                />
              ) : (
                <i key={d.iso} className={`g${g}`} style={style} />
              )
            })}
          </nav>
          <div className="captions">
            <p className="before">Drawn with 365 tiles, one for every day of it.</p>
            <div className="after">
              <p>Within ordinary days, these {keptDates} stayed with me.</p>
              <ul>
                {Object.entries(kinds).map(([kind, label]) => (
                  <li key={kind} className={kind}>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>

      {months.map((m) => (
        <Month key={m.name} month={m} />
      ))}

      <section className="bento counted">
        <div className="title">
          <h2>Counted in days</h2>
        </div>
        {[...counted]
          .sort((a, b) => b.days - a.days)
          .map((c) => (
            <div key={c.label} className={`stat ${c.kind ?? ''}`}>
              <strong>{c.days}</strong>
              <h3>{c.label}</h3>
              <p>{c.note}</p>
              <div aria-hidden>
                {Array.from({ length: c.days }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
            </div>
          ))}
      </section>

      <footer className="bento letter">
        <div className="lessons">
          <h2>{letter.title}</h2>
          <ul>
            {letter.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="thanks">
          <p>{letter.close}</p>
          <p>{name}</p>
        </div>
        <div className="next">
          <div aria-hidden>
            {nextCells.map(({ g, c, r }, i) => (
              <i
                key={i}
                className={Object.keys(kinds)[((i * i) % 37) % 5]}
                style={vars({ gridArea: `${r + 1} / ${g * 10 + c + 1}`, '--i': i })}
              />
            ))}
          </div>
          <h3>{letter.next}</h3>
        </div>
      </footer>
    </main>
  )
}
