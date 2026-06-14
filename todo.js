let todos = [
  { id: 1, title: "Learn JavaScript", completed: false, priority: "High" },
  { id: 2, title: "Build Small Project", completed: true, priority: "Medium" },
  { id: 3, title: "Practice Array Methods", completed: false, priority: "Low" },
  { id: 4, title: "Study React Basics", completed: true, priority: "High" },
  { id: 5, title: "Complete UI Design", completed: false, priority: "Medium" },
  { id: 6, title: "Fix Login Bug", completed: true, priority: "High" },
  { id: 7, title: "Read API Documentation", completed: false, priority: "Low" },
];
//add todo
function addTodo(title, priority) {
  todos.push({
    id: todos.length + 1,
    title: title,
    completed: false,
    priority: priority,
  });
}
addTodo("Learning Function", "High");
console.log("All tasks:", todos);

//Search todo

function searchTodo(searchTitle) {
  return todos.filter((todo) =>
    todo.title.toLowerCase().includes(searchTitle.toLowerCase()),
  );
}

console.log("Search to do:", searchTodo("Complete ui design"));

//get Completed tasks
function getCompletedTodos() {
  return todos.filter((todo) => todo.completed === true);
}

console.log("Completed Tasks:", getCompletedTodos());

//get pending tasks
function getPendingTodos() {
  return todos.filter((todo) => todo.completed === false);
}

console.log("Pending Tasks:", getPendingTodos());

//delete todo
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
}
deleteTodo(3);
console.log("After Delete:", todos);

//count completed todo
function countCompletedTodo() {
  return todos.filter((todo) => todo.completed === true).length;
}
console.log("Count Completed to do:", countCompletedTodo());
