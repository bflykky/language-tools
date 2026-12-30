// the 42 large components, fixed by their number in list.txt; throws when one is missing or is not what it was
import * as fs from 'node:fs';
const ids = [4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 23, 27, 28, 30, 32, 35, 36, 38, 40, 41, 43, 44, 47, 48, 50, 51, 52, 54, 56, 57, 58, 59, 62, 64, 67, 69];
export const files = ids.map(i => [i + '.vue', fs.readFileSync(process.argv[4] + '/' + i + '.vue', 'utf8')]); if (files.length !== 42 || files.some(([, t]) => !t.includes('<template') || t.split('\n').length <= 150)) throw new Error('the 42 files are not what they were');
export const { createContentMapper } = await import(process.argv[2] + '/packages/content-mapper/lib/mapper/contentMapper.js');
const mapper = createContentMapper({ name: 'test' }); mapper.openProject({ projectHandle: 'p', configFileName: process.argv[2] + '/test-workspace/tsc/tsconfig.json', compilerOptions: {}, languageFeatures: process.argv[5] !== 'check' });
export const run = (f, t) => mapper.transform({ projectHandle: 'p', fileName: '/x/' + f, content: t }); export const cpu = f => { const c = process.cpuUsage(); f(); const u = process.cpuUsage(c); return (u.user + u.system) / 1000; }; export const median = a => [...a].sort((x, y) => x - y)[a.length >> 1];
