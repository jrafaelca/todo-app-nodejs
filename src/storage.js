// JSON file persistence

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'todos.json');

function loadTasks() {
  if (!fs.existsSync(DATA_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf8');
}

module.exports = { loadTasks, saveTasks };
