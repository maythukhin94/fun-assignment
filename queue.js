let queue = [
  { id: 1, name: "Aung Aung", type: "Normal" },
  { id: 2, name: "Su Su", type: "VIP" },
  { id: 3, name: "Kyaw Kyaw", type: "Normal" },
  { id: 4, name: "Hnin Yu", type: "VIP" },
  { id: 5, name: "Mya Mya", type: "Normal" },
];
//add user
function addUser(name) {
  queue.push({ id: queue.length + 1, name: name, type: "Normal" });
}
addUser("Sabal");
console.log("Add Normal User:", queue);

//add VIP user
function addVipUser(name) {
  queue.unshift({ id: queue.length + 1, name: name, type: "VIP" });
}
addVipUser("Khin Khin");
console.log("Add VIP User:", queue);

//serve user
function serveUser() {
  return queue.shift();
}
serveUser();
console.log("Serve User:", queue);

//remove Last user
function removeLastUser() {
  return queue.pop();
}
removeLastUser();
console.log("Remove Last User:", queue);

//search User
function searchUser(search) {
  return queue.filter((queue) =>
    queue.name.toLowerCase().includes(search.toLowerCase()),
  );
}
console.log("Search User:", searchUser("su su"));

//filter VIP Users
function filterVipUsers() {
  return queue.filter((queue) => queue.type === "VIP");
}
console.log("Filter VIP Users:", filterVipUsers());

//count Users
function countUsers() {
  return queue.length;
}
console.log("Count Waiting Users:", countUsers());

//show Full Queue
function showFullQueue() {
  return queue;
}
console.log("Show Full Queue:", showFullQueue());
