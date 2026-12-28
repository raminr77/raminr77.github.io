import { readFile, writeFile } from 'node:fs/promises';

import { fetchMentorship } from './fetch-mentorship.ts';

const SNAPSHOT_URL = new URL('../../src/data/generated/mentorship.json', import.meta.url);

async function readSnapshot(): Promise<string> {
  const content = await readFile(SNAPSHOT_URL, 'utf-8').catch(() => '');
  // Git may check the file out with CRLF on Windows.
  return content.replaceAll('\r\n', '\n');
}

async function syncMentorship(): Promise<void> {
  const mentorship = await fetchMentorship();
  const content = `${JSON.stringify(mentorship, null, 2)}\n`;

  if (content === (await readSnapshot())) {
    console.log('Mentorship reviews are already up to date.');
    return;
  }

  await writeFile(SNAPSHOT_URL, content);
  console.log(`Mentorship reviews updated (${mentorship.reviews.length} reviews).`);
}

syncMentorship().catch((error: unknown) => {
  // An ADPList outage must not block a deploy: the committed snapshot is still valid.
  console.warn('Could not reach ADPList, keeping the stored mentorship reviews.', error);
});
