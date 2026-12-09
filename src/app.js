const { tasks } = require('./tasks');
const { weeklyReport, personalReport, dueReport } = require('./report');

// node src/app.js [--ngay yyyy-mm-dd] [ngày] [tên]
// Không có tùy chọn thì in báo cáo theo nhóm hoặc báo cáo cá nhân cũ.
const [date, name] = process.argv.slice(2);
if (date === '--ngay') {
  const dueDate = name;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate || '') || new Date(dueDate + 'T00:00:00').toString() === 'Invalid Date') {
    console.error('Ngày không hợp lệ. Dùng định dạng yyyy-mm-dd.');
    process.exitCode = 1;
  } else {
    console.log(dueReport(tasks, dueDate));
  }
} else {
  const now = date ? new Date(date + 'T17:00:00') : new Date();
  console.log(name ? personalReport(tasks, now, name) : weeklyReport(tasks, now));
}
