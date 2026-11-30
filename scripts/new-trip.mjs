#!/usr/bin/env node
/* Create an independent trip from the editorial template (Node 18+). */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [slug, ...nameTokens] = process.argv.slice(2);
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug === '_starter') {
  console.error('用法：node scripts/new-trip.mjs osaka-2027 "大阪之旅"');
  process.exit(1);
}
const title = nameTokens.join(' ').trim() || '［請填入旅程名稱］';
const tripsDir = path.join(root, 'trips');
const output = path.join(tripsDir, slug);
if (fs.existsSync(output)) {
  console.error('旅程已存在，不覆蓋：' + output);
  process.exit(1);
}
const catalogFile = path.join(tripsDir, 'catalog.json');
const catalog = JSON.parse(fs.readFileSync(catalogFile, 'utf8'));
if (catalog.some(trip => trip.id === slug)) {
  console.error('旅行書庫已有相同代號：' + slug);
  process.exit(1);
}
const source = path.join(tripsDir, '_starter');
const content = fs.readFileSync(path.join(source, 'trip-data.js'), 'utf8');
const match = content.match(/window\.TRIP_DATA\s*=\s*(\{[\s\S]*\});\s*$/);
if (!match) throw Error('空白旅程資料格式已更動，無法安全複製');
const data = JSON.parse(match[1]);
data.id = slug;
data.title = title;
fs.mkdirSync(output);
fs.copyFileSync(path.join(source, 'index.html'), path.join(output, 'index.html'));
fs.writeFileSync(path.join(output, 'trip-data.js'),
  '/* Edit ONLY this data for your destination, plus images in assets/. */\nwindow.TRIP_DATA = '
  + JSON.stringify(data, null, 2) + ';\n');
fs.mkdirSync(path.join(output, 'assets'));
catalog.push({ id: slug, title, date: '［旅行日期待填］',
  description: '新旅程，行程資料待補齊', url: './' + slug + '/' });
fs.writeFileSync(catalogFile, JSON.stringify(catalog, null, 2) + '\n');
console.log('已建立：trips/' + slug + '/');
console.log('只要修改 trips/' + slug + '/trip-data.js 與圖片，版型保持不變。');
console.log('旅行書庫清單已更新；完成後提交 GitHub 即可發布。');
