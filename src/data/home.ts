/** The words of the docs front page. Every fact here is on the page it links. */
export const HOME_UPDATED = '2026-12-20';

export interface HomeLink {
  readonly title: string;
  readonly to: string;
  readonly text: string;
}

export const STEPS: readonly { name: string; text: string }[] = [
  {
    name: 'Get a key',
    text: 'FilesHub opens by request. Once your project exists, make a key for it in the dashboard and give it permission to write. Keep that key on your server.',
  },
  {
    name: 'Send a file',
    text: 'Post the file as ordinary form data with your key in the X-API-Key header. Add visibility=public if anyone with the link may open it.',
  },
  {
    name: 'Keep the URL',
    text: 'The answer is a 201 with the address of the file. Save that address next to the user or the order it belongs to, and use it wherever the file is shown.',
  },
];

export const START: readonly HomeLink[] = [
  { title: 'Quick start', to: '/getting-started/quick-start', text: 'From no key to a stored file you can open, in about five minutes.' },
  { title: 'Authentication', to: '/getting-started/authentication', text: 'What a key can do, and how to give it less.' },
  { title: 'Public and private files', to: '/getting-started/file-visibility', text: 'Who can open a file, and how to lend a private one for a day.' },
  { title: 'Keys in a website or app', to: '/getting-started/api-key-restrictions', text: 'The one kind of key that may leave your server.' },
];

export const GUIDES: readonly HomeLink[] = [
  { title: 'Add uploads to the app you have', to: '/guides/integrate-from-any-app', text: 'Code for TypeScript, React, Laravel and mobile. Upload, store the URL, show the file, delete it with its record.' },
  { title: 'Upload from a browser or a phone', to: '/guides/browser-and-mobile-uploads', text: 'Straight from the page with a client key, or through your own backend.' },
  { title: 'Send a receipt or a sign-in code', to: '/api/emails-send', text: 'One call, with your own HTML or a saved template. It queues the email and tells you what happened to it.' },
  { title: 'Let a coding agent do the wiring', to: '/management-api/agent-workflow', text: 'The steps an agent follows to find your project and tie its key to the right origins.' },
  { title: 'Connect Claude or ChatGPT to your project', to: '/other-apps/assistants', text: 'One address to paste. Every delete it asks for waits for your yes.' },
  { title: 'Make a QR code, a short link or a PDF', to: '/platform-services', text: 'The small jobs, with the key you already have.' },
];

export const QUESTIONS: readonly { question: string; answer: string }[] = [
  {
    question: 'Do I have to replace my backend?',
    answer: 'No. FilesHub sits beside it. Your users, your database and your business rules stay where they are; your server calls FilesHub when it needs to store a file, send an email or make a QR code.',
  },
  {
    question: 'Is there an SDK?',
    answer: 'No, and you do not need one. Every call is plain HTTP, so curl, fetch, axios or Guzzle will do. The OpenAPI 3.1 file can generate a typed client if you want one.',
  },
  {
    question: 'Can I put a key in my website?',
    answer: 'Only a client key. It can upload and cannot list, open or delete anything. A key that can read or delete belongs on your server, even if you have limited it to your domain.',
  },
  {
    question: 'How large can a file be?',
    answer: 'The default limit is 10 MB for each upload. FilesHub is meant for avatars, attachments, exports and app assets. It runs in one region, so it is the wrong place for a video library.',
  },
  {
    question: 'What does it cost?',
    answer: 'Each service has its own monthly price, from $1 for a developer utility to $10 for email marketing, and a project pays for the ones it uses. File storage is $5 a month.',
  },
];
