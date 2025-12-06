
const fs = require("fs");     
const path = require("path"); 
const tasksFilePath = path.join(__dirname, "tasks.json");

function loadTasks() {
  if (!fs.existsSync(tasksFilePath)) {
   
    return [];
  }

  const data = fs.readFileSync(tasksFilePath, "utf-8");

  if (data.trim() === "") {
    return [];
  }

  const tasks = JSON.parse(data);
  return tasks;
}

function saveTasks(tasks) {
  const jsonData = JSON.stringify(tasks, null, 2); 
  fs.writeFileSync(tasksFilePath, jsonData, "utf-8");
}
function getNextId(tasks) {
  if (tasks.length === 0) {
    return 1;
  }

  let maxId = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id > maxId) {
      maxId = tasks[i].id;
    }
  }

  return maxId + 1;
}
function addTask(label) {
  if (!label) {
    console.log('Usage: node app.js add "task name"');
    return;
  }

  const tasks = loadTasks();

  const newTask = {
    id: getNextId(tasks),
    label: label,
    status: "pending"
  };

  tasks.push(newTask);
  saveTasks(tasks);

  console.log("Task added:");
  console.log("  [" + newTask.id + "] " + newTask.label + " - " + newTask.status);
}
function listTasks() {
  const tasks = loadTasks();

  if (tasks.length === 0) {
    console.log("No tasks found. Add one using:");
    console.log('  node app.js add "Your task"');
    return;
  }

  console.log("Your tasks:");
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    console.log("  [" + task.id + "] " + task.label + " - " + task.status);
  }
}
function removeTask(id) {
  if (!id) {
    console.log("Usage: node app.js remove <id>");
    return;
  }

  const taskId = Number(id);
  const tasks = loadTasks();

  let found = false;
  const newTasks = [];

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === taskId) {
      found = true; // skip this one (remove)
    } else {
      newTasks.push(tasks[i]);
    }
  }

  if (!found) {
    console.log("Task with id " + taskId + " not found.");
    return;
  }

  saveTasks(newTasks);
  console.log("Task with id " + taskId + " removed.");
}
function updateTask(id, newLabel) {
  if (!id || !newLabel) {
    console.log('Usage: node app.js update <id> "new label"');
    return;
  }

  const taskId = Number(id);
  const tasks = loadTasks();

  let found = false;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === taskId) {
      tasks[i].label = newLabel;
      found = true;
      break;
    }
  }

  if (!found) {
    console.log("Task with id " + taskId + " not found.");
    return;
  }

  saveTasks(tasks);
  console.log("Task " + taskId + " updated to: " + newLabel);
}
function markDone(id) {
  if (!id) {
    console.log("Usage: node app.js done <id>");
    return;
  }

  const taskId = Number(id);
  const tasks = loadTasks();

  let found = false;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === taskId) {
      tasks[i].status = "done";
      found = true;
      break;
    }
  }

  if (!found) {
    console.log("Task with id " + taskId + " not found.");
    return;
  }

  saveTasks(tasks);
  console.log("Task " + taskId + " marked as done.");
}
const args = process.argv;
const command = args[2];

if (command === "add") {
  const label = args.slice(3).join(" ");
  addTask(label);

} else if (command === "list") {
  listTasks();

} else if (command === "remove") {
  const id = args[3];
  removeTask(id);

} else if (command === "update") {
  const id = args[3];
  const newLabel = args.slice(4).join(" ");
  updateTask(id, newLabel);

} else if (command === "done") {
  const id = args[3];
  markDone(id);

} else {
  console.log("Task Manager - Commands:");
  console.log('  node app.js add "task name"');
  console.log("  node app.js list");
  console.log("  node app.js remove <id>");
  console.log('  node app.js update <id> "new label"');
  console.log("  node app.js done <id>");
}
