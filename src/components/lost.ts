// Everyone the 404 page asks. Written out from the app's components/LostPage.tsx: change one, change both.
// A head is one circle, 71 across the middle at 130,118. "back" goes behind the fours.
export const FOUR = 'M98 0h42v124h25v38h-25v38H98v-38H0v-36Zm0 58-46 66h46Z';
export const HEAD = 'translate(300 152) scale(1.36) translate(-130 -118)';

export const asked = [
  {
    who: 'Its manager',
    says: 'Would I work with it again? I’d have to find it first.',
    back: ``,
    face: `<circle cx="130" cy="118" r="71" fill="#8f5a38"/><path d="M58 118a72 72 0 0 1 144 0c-6-18-14-28-26-34-32 6-62 2-84-12-18 10-28 24-34 46Z" fill="#a7a29b"/><g fill="#1b1916" opacity="1"><circle cx="103.68" cy="122" r="28"/><circle cx="156.32" cy="122" r="28"/></g><g class="lost-eye"><circle cx="103.68" cy="122" r="16.8" fill="#fff"/><circle class="lost-pupil" cx="103.68" cy="122" r="8.4" fill="#1b1916"/></g><g class="lost-eye"><circle cx="156.32" cy="122" r="16.8" fill="#fff"/><circle class="lost-pupil" cx="156.32" cy="122" r="8.4" fill="#1b1916"/></g><path d="M117 161h26" stroke="#1b1916" stroke-width="6" stroke-linecap="round"/>`,
  },
  {
    who: 'A teammate',
    says: 'It always said it was nearly there. It never was.',
    back: ``,
    face: `<circle cx="62" cy="98" r="26" fill="#1d1512"/><circle cx="78" cy="62" r="28" fill="#1d1512"/><circle cx="112" cy="40" r="30" fill="#1d1512"/><circle cx="150" cy="40" r="30" fill="#1d1512"/><circle cx="184" cy="64" r="28" fill="#1d1512"/><circle cx="198" cy="98" r="26" fill="#1d1512"/><circle cx="130" cy="118" r="71" fill="#a86f47"/><circle cx="130" cy="54" r="20" fill="#1d1512"/><circle cx="102" cy="60" r="17" fill="#1d1512"/><circle cx="158" cy="60" r="17" fill="#1d1512"/><circle cx="82" cy="78" r="19" fill="#1d1512"/><circle cx="112" cy="66" r="21" fill="#1d1512"/><circle cx="146" cy="66" r="21" fill="#1d1512"/><circle cx="177" cy="78" r="19" fill="#1d1512"/><g fill="#1b1916" opacity="0.24"><circle cx="103.68" cy="122" r="28"/><circle cx="156.32" cy="122" r="28"/></g><g class="lost-eye"><circle cx="103.68" cy="122" r="16.8" fill="#fff"/><circle class="lost-pupil" cx="103.68" cy="122" r="8.4" fill="#1b1916"/></g><g class="lost-eye"><circle cx="156.32" cy="122" r="16.8" fill="#fff"/><circle class="lost-pupil" cx="156.32" cy="122" r="8.4" fill="#1b1916"/></g><path d="M117 161h26" stroke="#1b1916" stroke-width="6" stroke-linecap="round"/>`,
  },
  {
    who: 'A client',
    says: 'It was on leave the day we met. And every day since.',
    back: ``,
    face: `<circle cx="130" cy="118" r="71" fill="#c4895c"/><path d="M58 118a72 72 0 0 0 144 0c-24 18-48 22-72 22s-48-4-72-22Z" fill="#231713"/><path d="M92 92l38-42 38 42c-24-8-52-8-76 0Z" fill="#1b1916"/><path d="M50 112C34 46 78 2 130 2s96 44 80 110c-14-22-44-34-80-56-36 22-66 34-80 56Z" fill="#c0902f"/><path d="M130 56C100 40 76 46 55 77M130 56C106 24 82 22 58 44M130 56c30-16 54-8 75 20M130 56c4-30 22-44 46-38" fill="none" stroke="#1b1916" stroke-opacity=".32" stroke-width="5" stroke-linecap="round"/><g fill="#1b1916" opacity="0.24"><circle cx="103.68" cy="122" r="28"/><circle cx="156.32" cy="122" r="28"/></g><g class="lost-eye"><circle cx="103.68" cy="122" r="16.8" fill="#fff"/><circle class="lost-pupil" cx="103.68" cy="122" r="8.4" fill="#1b1916"/></g><g class="lost-eye"><circle cx="156.32" cy="122" r="16.8" fill="#fff"/><circle class="lost-pupil" cx="156.32" cy="122" r="8.4" fill="#1b1916"/></g><path d="M119 161h22" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
  },
  {
    who: 'Someone in its team',
    says: 'It taught me everything I know about disappearing.',
    back: `<path d="M176 60c34-26 66-8 66 34 0 38-8 62-26 84-14-16-10-34-8-52 2-24-10-40-32-44Z" fill="#241713"/>`,
    face: `<circle cx="130" cy="118" r="71" fill="#d6a077"/><path d="M58 118a72 72 0 0 1 144 0c-22-4-68-14-92-48-10 24-28 42-52 48Z" fill="#241713"/><g fill="#1b1916" opacity="0.24"><circle cx="103.68" cy="122" r="28"/><circle cx="156.32" cy="122" r="28"/></g><g class="lost-eye"><circle cx="103.68" cy="122" r="16.8" fill="#fff"/><circle class="lost-pupil" cx="103.68" cy="122" r="8.4" fill="#1b1916"/></g><g class="lost-eye"><circle cx="156.32" cy="122" r="16.8" fill="#fff"/><circle class="lost-pupil" cx="156.32" cy="122" r="8.4" fill="#1b1916"/></g><path d="M117 161h26" stroke="#1b1916" stroke-width="6" stroke-linecap="round"/>`,
  },
  {
    who: 'An AI agent',
    says: 'I read this page from start to finish. It took no time at all.',
    back: ``,
    face: `<path d="M130 48V18" stroke="#1b1916" stroke-width="7"/><circle cx="130" cy="12" r="12" fill="#d4a442"/><rect x="50" y="44" width="160" height="148" rx="40" fill="#1b1916"/><g fill="#fff" opacity="1"><circle cx="101.8" cy="106" r="30"/><circle cx="158.2" cy="106" r="30"/></g><g class="lost-eye"><circle cx="101.8" cy="106" r="18" fill="#1b1916"/><circle class="lost-pupil" cx="101.8" cy="106" r="9" fill="#d4a442"/></g><g class="lost-eye"><circle cx="158.2" cy="106" r="18" fill="#1b1916"/><circle class="lost-pupil" cx="158.2" cy="106" r="9" fill="#d4a442"/></g><path d="M112 158h36" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
  },
];
