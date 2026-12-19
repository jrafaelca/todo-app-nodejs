// Task CRUD operations

/**
 * @param {Object[]} tasks
 * @param {string} title
 * @returns {Object[]}
 */
function addTask(tasks, title) {
  const id = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
  return [...tasks, { id, title, done: false }];
}

/**
 * @param {Object[]} tasks
 * @returns {Object[]}
 */
function listTasks(tasks) {
  return tasks;
}

/**
 * @param {Object[]} tasks
 * @param {number} id
 * @returns {Object[]}
 */
function completeTask(tasks, id) {
  return tasks.map(t => t.id === id ? { ...t, done: true } : t);
}

/**
 * @param {Object[]} tasks
 * @param {number} id
 * @returns {Object[]}
 */
function deleteTask(tasks, id) {
  return tasks.filter(t => t.id !== id);
}

module.exports = { addTask, listTasks, completeTask, deleteTask };
