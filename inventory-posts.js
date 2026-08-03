// Parses the wp_posts INSERT lines out of database.sql (All-in-One WP Migration
// dump, one row per line) and prints a content inventory: pages/posts with
// title, slug, type, status.
const fs = require('fs');
const readline = require('readline');

const [, , sqlPath] = process.argv;

// Minimal SQL tuple parser: splits "col1,'col2 with , and \' escapes',NULL,123"
// into fields, respecting single-quoted strings with backslash escapes.
function parseTuple(str) {
  const fields = [];
  let i = 0;
  const n = str.length;
  while (i < n) {
    if (str[i] === "'") {
      let j = i + 1;
      let buf = '';
      while (j < n) {
        if (str[j] === '\\') {
          buf += str[j + 1];
          j += 2;
          continue;
        }
        if (str[j] === "'") {
          if (str[j + 1] === "'") {
            buf += "'";
            j += 2;
            continue;
          }
          break;
        }
        buf += str[j];
        j++;
      }
      fields.push(buf);
      i = j + 1;
      if (str[i] === ',') i++;
    } else {
      let j = i;
      while (j < n && str[j] !== ',') j++;
      fields.push(str.slice(i, j) === 'NULL' ? null : str.slice(i, j));
      i = j + 1;
    }
  }
  return fields;
}

const COLS = [
  'ID', 'post_author', 'post_date', 'post_date_gmt', 'post_content', 'post_title',
  'post_excerpt', 'post_status', 'comment_status', 'ping_status', 'post_password',
  'post_name', 'to_ping', 'pinged', 'post_modified', 'post_modified_gmt',
  'post_content_filtered', 'post_parent', 'guid', 'menu_order', 'post_type',
  'post_mime_type', 'comment_count',
];

async function main() {
  const rl = readline.createInterface({ input: fs.createReadStream(sqlPath), crlfDelay: Infinity });
  const prefixMatch = /INSERT INTO `(\w+)_posts` VALUES \((.*)\);\s*$/;
  const rows = [];
  for await (const line of rl) {
    const m = prefixMatch.exec(line);
    if (!m) continue;
    const fields = parseTuple(m[2]);
    if (fields.length !== COLS.length) continue;
    const row = {};
    COLS.forEach((c, idx) => (row[c] = fields[idx]));
    rows.push(row);
  }

  const wanted = rows.filter(
    (r) => ['page', 'post'].includes(r.post_type) && r.post_status === 'publish'
  );

  console.log(`Total post rows: ${rows.length}`);
  const byType = {};
  for (const r of rows) byType[r.post_type] = (byType[r.post_type] || 0) + 1;
  console.log('By post_type:', JSON.stringify(byType, null, 2));

  console.log(`\nPublished pages/posts (${wanted.length}):`);
  for (const r of wanted) {
    console.log(`[${r.post_type}] ${r.ID}\t/${r.post_name}\t${r.post_title}`);
  }
}

main();
