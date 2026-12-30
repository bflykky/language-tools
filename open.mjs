// node open.mjs <checkout> - <vue> [check] : CPU ms of opening the 42 files, cold, and warm under other names
import { cpu, files, median, run } from './large.mjs'; const R = []; for (let n = 0; n < 12; n++) R.push(cpu(() => { for (const [f, t] of files) run(n + f, t); })); console.log(R[0].toFixed(1), R[1].toFixed(1), median(R.slice(4)).toFixed(1), `(${files.length} files)`); process.exit();
