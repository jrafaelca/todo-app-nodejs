// Entry point -- CLI interface

const { addTask, listTasks, completeTask, deleteTask } = require('./tasks');
const { loadTasks, saveTasks } = require('./storage');

const [,, command, ...args] = process.argv;

function run() {
  const tasks = loadTasks();

  switch (command) {
    case 'add': {
      const title = args.join(' ');
      if (!title) { console.error('Usage: node src/index.js add <title>'); process.exit(1); }
      const updated = addTask(tasks, title);
      saveTasks(updated);
      console.log(`Added: "${title}"`);
      break;
    }
    case 'list': {
      const list = listTasks(tasks);
      if (list.length === 0) { console.log('No tasks yet.'); break; }
      list.forEach(t => console.log(`[${t.done ? 'x' : ' '}] ${t.id}. ${t.title}`));
      break;
    }
    case 'done': {
      const id = parseInt(args[0], 10);
      if (!id) { console.error('Usage: node src/index.js done <id>'); process.exit(1); }
      const updated = completeTask(tasks, id);
      saveTasks(updated);
      console.log(`Marked ${id} as done.`);
      break;
    }
    case 'delete': {
      const id = parseInt(args[0], 10);
      if (!id) { console.error('Usage: node src/index.js delete <id>'); process.exit(1); }
      const updated = deleteTask(tasks, id);
      saveTasks(updated);
      console.log(`Deleted task ${id}.`);
      break;
    }
    default:
      console.log('Commands: add <title> | list | done <id> | delete <id>');
  }
}

run();
