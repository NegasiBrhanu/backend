const student =[
    {
        name : "Abebe",
        age : 20,
        department : "Computer Engineering",
        cgpa : 3.5,  
    },
    {
        name : "Susan",
        age : 22,
        department : "Information Technology",
        cgpa : 3.7,
    },
    {
        name : "John",
        age : 21,
        department : "Software Engineering",    
    cgpa : 3.9,
    },
    {
        name : "Mary",
        age : 23,
        department : "Computer Science",
        cgpa : 2.8,
    },
    {
        name : "David",
        age : 24,
        department : "Information Systems",
        cgpa : 3.2,
   }
];
console.log("---Student Profile---");
let excellentCount = 0;
for (let i = 0; i < student.length; i++) {
    console.log("Name: " + student[i].name);
    console.log("Age: " + student[i].age);
    console.log("Department: " + student[i].department);
    console.log("CGPA: " + student[i].cgpa);
    if (student[i].cgpa >= 3.5) {
        console.log("Excellent Student: " + student[i].name);
        excellentCount++;
    }
}
 console.log("Total Excellent Students: " + excellentCount);
