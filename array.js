const students = ["abebe", "susan", "john", "mary", "david"];
for (let i = 0; i < students.length; i++) {
    console.log("Student " + (i + 1) + ": " + students[i]);
}
students.push("lily");
console.log("new student added: " + students[5]);
console.log("Total Students: [" + students.length + "]");
for (let i = 0; i < students.length; i++) {
    console.log("Student " + (i + 1) + ": " + students[i]);
}
students.pop();
console.log("Student removed.");
console.log("Total Students: [" + students.length + "]");
for (let i = 0; i < students.length; i++) {
    console.log("Student " + (i + 1) + ": " + students[i]);
}
