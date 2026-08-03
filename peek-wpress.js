// Dry-run lister for .wpress archives: prints entry headers without writing files.
const fs = require('fs');

const [, , archivePath, limitArg] = process.argv;
const limit = parseInt(limitArg, 10) || 30;

const HEADER_SIZE = 4377;
const NAME_SIZE = 255;
const SIZE_SIZE = 14;
const MTIME_SIZE = 12;

const fd = fs.openSync(archivePath, 'r');
const stat = fs.fstatSync(fd);
const totalSize = stat.size;

let pos = 0;
let count = 0;
const headerBuf = Buffer.alloc(HEADER_SIZE);
const cut = (s) => s.split('\0')[0].trim();

while (pos < totalSize && count < limit) {
  const read = fs.readSync(fd, headerBuf, 0, HEADER_SIZE, pos);
  if (read < HEADER_SIZE) break;
  pos += HEADER_SIZE;

  const name = cut(headerBuf.toString('utf8', 0, NAME_SIZE));
  if (!name) {
    console.log('--- end-of-archive marker at pos', pos - HEADER_SIZE);
    break;
  }
  const sizeStr = cut(headerBuf.toString('utf8', NAME_SIZE, NAME_SIZE + SIZE_SIZE));
  const fileSize = parseInt(sizeStr, 10) || 0;
  const prefix = cut(headerBuf.toString('utf8', NAME_SIZE + SIZE_SIZE + MTIME_SIZE, HEADER_SIZE));

  console.log(`${prefix}/${name}  (${fileSize} bytes)`);
  pos += fileSize;
  count++;
}

fs.closeSync(fd);
console.log(`\nStopped after ${count} entries, pos=${pos} / ${totalSize}`);
