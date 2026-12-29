// The four who read an application: what each thinks with only a resume, and then with a GoodWord.
import { INK, GOLD, CANVAS, WHITE, eyes, mouth } from './eyes';

const svg = (inside: string) => `<svg viewBox="0 0 260 270" aria-hidden="true"><g class="bob">${inside}</g></svg>`;

const recruiter = `<path d="M22 310v-30a108 82 0 0 1 216 0v30Z" fill="${INK}"/><circle cx="130" cy="36" r="26" fill="${INK}"/>
<circle cx="130" cy="124" r="75" fill="#d6a077"/><path d="M54 124a76 76 0 0 1 152 0c-30-6-62-22-82-46-14 24-42 42-70 46Z" fill="${INK}"/>
${eyes(130, 132, { r: 30 })}${mouth(130, 174)}`;

const agent = `<path d="M130 60V26" stroke="${INK}" stroke-width="7"/><circle cx="130" cy="20" r="12" fill="${WHITE}"/>
<path d="M62 310v-70a30 30 0 0 1 30-30h76a30 30 0 0 1 30 30v70Z" fill="#37332d"/><rect x="38" y="56" width="184" height="150" rx="38" fill="${INK}"/>
${eyes(130, 118, { ring: WHITE, eye: INK, pupil: GOLD })}${mouth(130, 170, 22, WHITE)}`;

const ats = `<g class="y1"><path d="M78 70V22h50l10 12h44v36Z" fill="${INK}"/><path d="M94 48h60" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/></g>
<rect x="50" y="62" width="160" height="250" rx="12" fill="${CANVAS}"/><path d="M50 184h160" stroke="${INK}" stroke-width="6"/><rect x="104" y="214" width="52" height="13" rx="6.5" fill="${INK}"/>
${eyes(130, 112)}${mouth(130, 158)}`;

// Every bar is a little longer than the one above it, the way a ranking looks
const ranker = [[116, 122], [140, 151], [164, 180], [188, 209], [212, 238], [236, 267], [252, 296]]
  .map(([w, y], i) => `<rect x="${130 - w / 2}" y="${y}" width="${w}" height="25" rx="6" fill="${i % 2 ? INK : WHITE}"/>`).join('')
  + eyes(130, 92) + mouth(130, 132, 14);

export const readers = [
  { who: 'The recruiter', before: 'Forty resumes. All good. All the same.', after: 'Now I know what they’re really like.', art: svg(recruiter) },
  { who: 'The AI agent', before: 'They all say “team player”.', after: 'Now I know how they’ll fit into the team.', art: svg(agent) },
  { who: 'The ATS', before: 'Another file.', after: 'Now there’s a person in the file.', art: svg(ats) },
  { who: 'The stack ranker', before: 'Same keyword. Again.', after: 'Now I know who to meet first and why.', art: svg(ranker) },
];
