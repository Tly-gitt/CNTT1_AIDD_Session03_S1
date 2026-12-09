'use strict';
const { spawnSync } = require('child_process');

const checks = [
  { name: 'Liệt kê việc đến hạn 10/12', command: 'node src/app.js --ngay 2026-12-10', expect: ['Sửa lỗi đăng nhập', 'Cập nhật thư viện'] },
  { name: 'Liệt kê việc đến hạn 14/12', command: 'node src/app.js --ngay 2026-12-14', expect: ['Chuẩn bị demo'] },
  { name: 'Từ chối ngày sai', command: 'node src/app.js --ngay 2026-13-40', expect: ['Ngày không hợp lệ'], exitNonZero: true },
  { name: 'Báo cáo tuần cũ', command: 'node src/app.js 2026-12-11', expect: ['Tổng số việc: 7', 'Quá hạn: 4'] },
  { name: 'Báo cáo cá nhân cũ', command: 'node src/app.js 2026-12-11 Nam', expect: ['Báo cáo tuần của Nam', 'Gửi báo cáo tuần'] },
  { name: 'Bộ test cũ', command: 'npm test', expect: ['pass 4', 'fail 0'] },
];

let passed = 0;
for (const check of checks) {
  const r = spawnSync(check.command, { cwd: __dirname, shell: true, encoding: 'utf8' });
  const output = (r.stdout || '') + (r.stderr || '');
  const exitOk = check.exitNonZero ? r.status !== 0 : r.status === 0;
  const ok = exitOk && check.expect.every(text => output.includes(text));
  console.log(`${ok ? 'Đạt' : 'Chưa đạt'} - ${check.name}`);
  if (!ok) console.log(output.trim());
  if (ok) passed++;
}
console.log(`Kết quả: ${passed}/${checks.length} lệnh đạt`);
process.exitCode = passed === checks.length ? 0 : 1;
