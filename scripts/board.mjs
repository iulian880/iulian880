// Draws the test board on the profile page: one light for every automated test.
// Runs every morning on GitHub Actions and has no dependencies. Node 20 or later.
//   GITHUB_TOKEN=... node scripts/board.mjs OUT_DIR
import fs from 'node:fs'
import path from 'node:path'

const owner = 'iulian880'

// Tests that passed in the latest CI run of each repository, counted from its log.
// Terafolio runs most of its browser tests on several screens. Each test is counted once.
// `width` is the size of the legend text in pixels.
const counted = '2026-12-25'
const suites = [
  { repo: 'terafolio', name: 'Terafolio', tests: 1402, color: '#6c8efc', width: 99 },
  { repo: 'finance-os', name: 'Finance OS', tests: 531, color: '#95ce78', width: 107 },
  { repo: 'tgmt5', name: 'TGMT5', tests: 299, color: '#4fbdb6', width: 80 },
  { repo: 'noti-relay', name: 'NotiRelay', tests: 176, color: '#b490fb', width: 93 },
  { repo: 'monster-slayer', name: 'Monster Slayer', tests: 3, color: '#e36348', width: 117 },
]
// These have a build to check, but no counted tests.
const builds = [...suites.map((s) => s.repo), 'food-heals', 'between-layers-therapy-demo']

const themes = {
  dark: { bg: '#131419', ink: '#f7f5ef', muted: '#b0b1bc', off: '#2b2e37', accent: '#ff6b39' },
  light: { bg: '#f8f7f2', ink: '#1d1d1b', muted: '#62625e', off: '#dcdbd3', accent: '#e8431a' },
}

async function api(url) {
  const headers = { accept: 'application/vnd.github+json', 'user-agent': 'profile-board' }
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const res = await fetch(`https://api.github.com/${url}`, { headers })
  if (!res.ok) throw new Error(`${res.status} for ${url}`)
  return res.json()
}

// A build passes when the newest finished run of every workflow on the default branch passed.
async function passes(repo) {
  const { default_branch: branch } = await api(`repos/${owner}/${repo}`)
  const { workflow_runs: runs } = await api(
    `repos/${owner}/${repo}/actions/runs?branch=${branch}&status=completed&per_page=50`,
  )
  const latest = new Map()
  for (const run of runs) {
    if (run.event === 'pull_request' || ['cancelled', 'skipped'].includes(run.conclusion)) continue
    if (!latest.has(run.workflow_id)) latest.set(run.workflow_id, run.conclusion)
  }
  if (!latest.size) throw new Error(`No finished runs in ${repo}`)
  return [...latest.values()].every((c) => c === 'success' || c === 'neutral')
}

const font = fs
  .readFileSync(new URL('./fonts/geist-latin.woff2', import.meta.url))
  .toString('base64')
const n = (value) => value.toLocaleString('en-US')

export function draw({ theme, phone, status, date }) {
  const c = themes[theme]
  const total = suites.reduce((sum, s) => sum + s.tests, 0)
  const lit = suites.reduce((sum, s) => sum + (status[s.repo] ? s.tests : 0), 0)
  const good = builds.filter((repo) => status[repo]).length

  const width = phone ? 390 : 846
  const left = phone ? 22 : 40
  const pitch = phone ? 7 : 9
  const size = phone ? 5 : 6
  const cols = Math.floor((width - left * 2 + pitch - size) / pitch)
  const rows = Math.ceil(total / cols)
  const top = phone ? 112 : 100

  // Lights fill the board column by column, so each project is one block.
  let i = 0
  const groups = suites.map((s, index) => {
    const parts = Array.from({ length: 7 }, () => '')
    for (let k = 0; k < s.tests; k++, i++) {
      const x = left + Math.floor(i / rows) * pitch
      const y = top + (i % rows) * pitch
      // A fixed shuffle, so the same lights blink every day.
      let hash = Math.imul(i + 1, 0x9e3779b1)
      hash = Math.imul(hash ^ (hash >>> 15), 0x85ebca6b)
      const slot = ((hash ^ (hash >>> 13)) >>> 0) % 60
      parts[slot < 6 ? slot + 1 : 0] += `M${x} ${y}h${size}v${size}h-${size}z`
    }
    const on = status[s.repo]
    return parts
      .map((d, slot) => d && `<path${slot && on ? ` class="t t${slot}"` : ''} fill="${on ? s.color : c.off}" d="${d}"/>`)
      .join('')
      .concat(index === suites.length - 1 ? '' : '\n')
  })

  const text = (x, y, value, attrs = '') => `<text x="${x}" y="${y}" ${attrs}>${value}</text>`
  const title = phone
    ? text(left, 50, 'One light per test.', 'class="h" font-size="31"') +
      text(left, 84, `${n(lit)} are on.`, 'class="h a" font-size="31"')
    : text(left, 66, `One light per automated test. <tspan class="a">${n(lit)} are on.</tspan>`, 'class="h" font-size="35.5"')

  let y = top + rows * pitch + (phone ? 28 : 34)
  let legend = ''
  if (phone) {
    suites.forEach((s, k) => {
      const x = left + (k % 2) * 176
      legend += `<rect x="${x}" y="${y - 9}" width="9" height="9" fill="${status[s.repo] ? s.color : c.off}"/>`
      legend += text(x + 17, y, `${s.name} <tspan class="u">${n(s.tests)}</tspan>`, 'font-size="14"')
      if (k % 2) y += 25
    })
    y += 38
  } else {
    let x = left
    for (const s of suites) {
      legend += `<rect x="${x}" y="${y - 10}" width="10" height="10" fill="${status[s.repo] ? s.color : c.off}"/>`
      legend += text(x + 18, y, `${s.name} <tspan class="u">${n(s.tests)}</tspan>`, 'font-size="15"')
      x += 18 + s.width + 32
    }
    y += 34
  }
  const words = (value) =>
    new Date(`${value}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  const state = `${good} of ${builds.length} public projects pass their latest checks`
  legend += phone
    ? text(left, y, state, 'class="u" font-size="13.5"') +
      text(left, y + 20, `on GitHub, read on ${words(date)}.`, 'class="u" font-size="13.5"') +
      text(left, y + 40, `Tests counted on ${words(counted)}.`, 'class="u" font-size="13.5"')
    : text(left, y, `${state}, read on ${words(date)}. Tests counted on ${words(counted)}.`, 'class="u" font-size="14"')
  const height = y + (phone ? 64 : 28)

  const blink = [1, 2, 3, 4, 5, 6]
    .map((k) => `.t${k}{animation-duration:${2.6 + k * 0.7}s;animation-delay:-${(k * 1.3).toFixed(1)}s}`)
    .join('')
  const label = `${n(lit)} of ${n(total)} automated tests in public repositories are passing: ${suites.map((s) => `${s.name} ${n(s.tests)}`).join(', ')}. ${state}, read on ${words(date)}. Tests counted on ${words(counted)}.`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}"><title>${label}</title>
<style>@font-face{font-family:G;font-weight:400 700;src:url(data:font/woff2;base64,${font})}
text{font-family:G,system-ui,sans-serif;fill:${c.ink}}.h{font-weight:650;letter-spacing:-${phone ? 1.1 : 1.35}px}.u{fill:${c.muted}}.a{fill:${c.accent}}
.t{animation:t 4s steps(1) infinite}${blink}@keyframes t{0%{opacity:1}70%{opacity:.35}82%{opacity:1}88%{opacity:.35}94%{opacity:1}}
.s{animation:s 9s steps(${Math.round((width + 120) / pitch / 2)}) infinite}@keyframes s{0%{transform:translateX(-120px)}70%,to{transform:translateX(${width}px)}}
@media(prefers-reduced-motion:reduce){.t,.s{animation:none}.s{display:none}}</style>
<defs><linearGradient id="g"><stop stop-color="${c.bg}" stop-opacity="0"/><stop offset=".5" stop-color="${theme === 'dark' ? '#fff' : c.bg}" stop-opacity="${theme === 'dark' ? 0.5 : 0.75}"/><stop offset="1" stop-color="${c.bg}" stop-opacity="0"/></linearGradient><clipPath id="c"><path d="${groups.join('').match(/ d="[^"]+"/g).map((d) => d.slice(4, -1)).join('')}"/></clipPath></defs>
<rect width="${width}" height="${height}" fill="${c.bg}"/>${title}
${groups.join('')}<g clip-path="url(#c)"><rect class="s" y="${top}" width="120" height="${rows * pitch}" fill="url(#g)"/></g>
${legend}</svg>
`
}

if (process.argv[2]) {
  const out = process.argv[2]
  const status = Object.fromEntries(
    await Promise.all(builds.map(async (repo) => [repo, await passes(repo)])),
  )
  const date = new Date().toISOString().slice(0, 10)
  fs.mkdirSync(out, { recursive: true })
  for (const theme of Object.keys(themes)) {
    for (const phone of [false, true]) {
      const file = path.join(out, `board${phone ? '-phone' : ''}-${theme}.svg`)
      fs.writeFileSync(file, draw({ theme, phone, status, date }))
    }
  }
  console.log(status, `tests counted on ${counted}`)
}
