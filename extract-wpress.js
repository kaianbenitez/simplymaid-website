// Extracts an All-in-One WP Migration .wpress archive.
// Format: repeated entries of [4377-byte header][file content bytes].
// Header layout: name(255) + size(14, ascii decimal) + mtime(12, ascii) + path(4096).
// Archive ends at an entry whose name is empty.
const fs = require('fs');
const path = require('path');

const [, , archivePath, outDir] = process.argv;
if (!archivePath || !outDir) {
  console.error('Usage: node extract-wpress.js <archive.wpress> <outDir>');
  process.exit(1);
}

const HEADER_SIZE = 4377;
const NAME_SIZE = 255;
const SIZE_SIZE = 14;
const MTIME_SIZE = 12;
const PREFIX_SIZE = 4096;
const COPY_CHUNK = 64 * 1024 * 1024;

const fd = fs.openSync(archivePath, 'r');
const stat = fs.fstatSync(fd);
const totalSize = stat.size;

let pos = 0;
let fileCount = 0;
let lastLog = Date.now();
const headerBuf = Buffer.alloc(HEADER_SIZE);

while (pos < totalSize) {
  const read = fs.readSync(fd, headerBuf, 0, HEADER_SIZE, pos);
  if (read < HEADER_SIZE) break;
  pos += HEADER_SIZE;

  // Fields may contain leftover garbage after the null terminator (buffer reuse
  // quirk in the original exporter), so always cut at the FIRST null byte.
  const cut = (s) => s.split('\0')[0].trim();

  const name = cut(headerBuf.toString('utf8', 0, NAME_SIZE));
  if (!name) break; // end-of-archive marker

  const sizeStr = cut(headerBuf.toString('utf8', NAME_SIZE, NAME_SIZE + SIZE_SIZE));
  const fileSize = parseInt(sizeStr, 10) || 0;
  const prefix = cut(headerBuf.toString('utf8', NAME_SIZE + SIZE_SIZE + MTIME_SIZE, HEADER_SIZE));

  const relDir = prefix ? prefix.replace(/\\/g, '/') : '';
  const destDir = path.join(outDir, relDir);
  fs.mkdirSync(destDir, { recursive: true });
  const destPath = path.join(destDir, name);

  const outFd = fs.openSync(destPath, 'w');
  let remaining = fileSize;
  const chunkBuf = Buffer.alloc(Math.min(COPY_CHUNK, fileSize) || 1);
  while (remaining > 0) {
    const toRead = Math.min(COPY_CHUNK, remaining);
    const n = fs.readSync(fd, chunkBuf, 0, toRead, pos);
    fs.writeSync(outFd, chunkBuf, 0, n);
    pos += n;
    remaining -= n;
    if (n === 0) break; // safety against infinite loop on truncated archive
  }
  fs.closeSync(outFd);
  fileCount++;

  if (Date.now() - lastLog > 3000) {
    const pct = ((pos / totalSize) * 100).toFixed(1);
    console.log(`... ${pct}% (${fileCount} files) - ${relDir}/${name}`);
    lastLog = Date.now();
  }
}

fs.closeSync(fd);
console.log(`Done. Extracted ${fileCount} files to ${outDir}`);
