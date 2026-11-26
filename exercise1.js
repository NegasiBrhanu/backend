function calculateGrade(student_name, mark1, mark2, mark3) {
    let total=mark1+mark2+mark3;
    let average=total/3;
    if (average >= 90) {
         return("Student: " + student_name +
               "\nAverage: " + average +
               "\nGrade: Excellent");
    } 
    else if (average >= 75) {
        return("Student: " + student_name + 
            "\nAverage: " + average + 
            "\nGrade: Good");
       
    } 
    else if (average >= 50) {
        return("Student: " + student_name+
            "\nAverage: " + average +
            "\nGrade: Pass");
    }
    else {
        return("Student: " + student_name +
            "\nAverage: " + average +
            "\nGrade: Fail");
    }

    
}
const result = calculateGrade("Negasi", 85, 75, 90);

console.log(result);

function analyzeNumber(number){
    let numberType;
    if (number > 0) {
        numberType = "Positive";
    } else if (number < 0) {
        numberType = "Negative";
    } else {
        numberType = "Zero";
    }
    let result = "The number " + number + " is " + numberType;
    if (number % 2 === 0) {
        result += "\nEven Number.";
    } else {
        result += "\nOdd Number.";
    }
    if (number> 0) {
        result += "\nNumbers from 1 to " + number + ": ";
    
      for (let i = 1; i <= number; i++) {
            result +="\n" + i;
        }
    } else if (number < 0) {
        result += "\nNumbers from " + number + " to -1: ";
    
      for (let i = -1; i>= number ; i-- )
        {
            result +="\n" + i;
        }
    }
    return result;
}
const numberResult = analyzeNumber(-5);

console.log(numberResult);

/* exercise 3 */
function calculateSalary(employeeName, basicSalary) {
    let bonus;
    if ( basicSalary >=10000) {
        bonus = basicSalary * 0.15;

    }
    else if (basicSalary >= 5000 ) {
        bonus = basicSalary * 0.10;
    }
    else {
        bonus = basicSalary * 0.05;
    }
    let totalSalary = basicSalary + bonus;
    return "Basic Salary: $" + basicSalary.toFixed(2) + 
           "\nBonus: $" + bonus.toFixed(2) +
           "\nTotal Salary: $" + totalSalary.toFixed(2);
}
const salaryResult = calculateSalary("Abebe", 50000);
console.log(salaryResult);

/* exercise 4 */
function multiplicationTable(number) {
    let result = "Multiplication Table for " + number + ":\n";
    for (let i = 1; i <= 10; i++) {
        result += number + " x " + i + " = " + (number * i) + "\n";
    }
    return result;
}
const tableResult = multiplicationTable(5);
console.log(tableResult);
