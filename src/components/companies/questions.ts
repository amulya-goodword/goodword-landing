// The questions a company asks first. Shown on the home page and given to search engines word for word.
export const questions: { q: string; a: string; more?: [string, string] }[] = [
  { q: 'What is GoodWord?', a: 'GoodWord helps companies know who to meet. We ask the people an applicant has worked with, such as managers, peers and clients, and put what they say in one short report. You read it before the interview.' },
  { q: 'How does it help us shortlist?', a: 'When the resumes all look the same, you see how each person works, in the words of people who were there. GoodWord gives no score and makes no choice for you. You decide who to meet.', more: ['/guides/how-to-shortlist-candidates/', 'How to shortlist candidates'] },
  { q: 'Do we have to replace our ATS?', a: 'No. GoodWord sits on top of the systems you already have. You can connect your ATS, upload an Excel sheet or put one link in the reply every applicant gets. Your team keeps working where it works today.', more: ['/use-cases/', 'See it for your kind of hiring'] },
  { q: 'What does the applicant have to do?', a: 'Choose the people to ask. We send the request and the reminders. Each person answers a short set of questions in about 5 minutes. It is free for the applicant.', more: ['/how-it-works/', 'How it works for applicants'] },
  { q: 'How do we know it is genuine?', a: 'The applicant cannot change a word. You see how each person knows them, and we look for signs that a reference is not real or not independent.', more: ['/questions/', 'More questions, answered'] },
  { q: 'Is it a background check?', a: 'No. A background check confirms facts such as dates, degrees and identity. GoodWord tells you what someone is like to work with. Many companies will want both, at different stages.' },
];
