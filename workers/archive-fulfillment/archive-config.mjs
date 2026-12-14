import { readFile } from 'node:fs/promises';
import { onlineSessions } from '../../src/lib/salon-schedule.ts';

// Pipe to Wrangler's secret command. Do not print the output in logs or commit it.
const guide = await readFile(new URL('../../../../content/単発チケット運用ガイド.md', import.meta.url), 'utf8');
const section = guide.split('#### 視聴リンク一覧（単発チケット購入者向け）')[1]?.split('####')[0];
if (!section) throw new Error('Archive links section is missing');

const links = {};
for (const line of section.split('\n').filter(line => /^\| 第\d+回/.test(line))) {
  const row = line.match(/^\| 第(\d+)回 \| ([^|]+) \| \[第(\d+)回のアーカイブを視聴する\]\((https:\/\/youtu\.be\/[\w-]{11})\) \|$/);
  if (!row || row[1] !== row[3] || onlineSessions[Number(row[1]) - 1]?.title !== row[2] || links[row[1]]) {
    throw new Error('Invalid or duplicate archive link row');
  }
  links[row[1]] = row[4];
}
if (Object.keys(links).length === 0) throw new Error('No archive links were found');
process.stdout.write(JSON.stringify(links));
