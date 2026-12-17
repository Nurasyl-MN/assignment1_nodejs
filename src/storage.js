const fs = require('node:fs/promises');
const path = require('node:path');
const { resource } = require('./config');

const file = path.join(__dirname, '..', 'data', resource + '.json');

async function readAll() {
  try {
    const raw = await fs.readFile(file, 'utf8');
    const records = JSON.parse(raw);
    if (!Array.isArray(records)) throw new Error('Data file must contain an array');
    return records;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await writeAll([]);
    return [];
  }
}

async function writeAll(records) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const temporary = file + '.tmp';
  await fs.writeFile(temporary, JSON.stringify(records, null, 2) + '\n', 'utf8');
  await fs.rename(temporary, file);
}

// Queue file operations so simultaneous updates
let queue = Promise.resolve();
function withStorage(operation) {
  const result = queue.then(operation);
  queue = result.catch(() => {});
  return result;
}

module.exports = { readAll, writeAll, withStorage };
