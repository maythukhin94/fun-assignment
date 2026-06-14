let students = [
  { id: 1, name: "Aung Aung", email: "aung@gmail.com", marks: 80 },
  { id: 2, name: "Su Su", email: "susu@gmail.com", marks: 45 },
  { id: 3, name: "Kyaw Kyaw", email: "kyaw@gmail.com", marks: 90 },
  { id: 4, name: "Hnin Yu", email: "kyikyi@gmail.com", marks: 75 },
  { id: 5, name: "Mya Mya", email: "myamya@gmail.com", marks: 60 },
  { id: 6, name: "Zaw Zaw", email: "zawzaw@gmail.com", marks: 55 },
  { id: 7, name: "Thida", email: "thida@gmail.com", marks: 88 },
];

// add students
function addStudents(name, email, marks) {
  students.push({
    id: students.length + 1,
    name: name,
    email: email,
    marks: marks,
  });
}
addStudents("Nangmay", "may123@gmail.com", 100);
console.log("All students:", students);

// search students
function searchStudents(search) {
  return students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()),
  );
}
console.log("Search student:", searchStudents("NangMay"));

// passed students
function getPassedStudents() {
  return students.filter((student) => student.marks > 60);
}
console.log("Passed Students:", getPassedStudents());

// Calculate Average Marks
function stuAverageMarks() {
  let totalMarks = students.reduce(
    (total, student) => total + student.marks,
    0,
  );
  return totalMarks / students.length;
}
console.log("Students Average Marks:", stuAverageMarks());

// Remove Student
function removeStudent(id) {
  return students.filter((student) => student.id !== id);
}
console.log("Remove Student:", removeStudent(4));
