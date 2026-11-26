function calculateAverage(cgpa1, cgpa2, cgpa3) {
    return (cgpa1 + cgpa2 + cgpa3) / 3;
}
calculateAverage(3.8, 3.2, 1.9);

function checkAcademicStatus(averageCgpa) {
    if (averageCgpa >= 3.5) {
        return "Excellent Student";
    }
    else if (averageCgpa >= 3.0 && averageCgpa <= 3.49) {
        return "Good Student";
    }
    else if (averageCgpa >= 2.0 && averageCgpa <= 2.99) {
        return "Average Student";
    }
    else {
        return "Academic warning";
    }
}
console.log("CGPA:" + calculateAverage(3.8, 3.2, 1.9) + "  → " + checkAcademicStatus(calculateAverage(3.8, 3.2, 1.9)));
