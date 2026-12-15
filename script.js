const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" }
];

//function one grade calculation
let calculateGrade = (score) => {
    if(score >= 90){
        return "A";
    }
    if(score >= 80 && score < 90){
        return "B";

    }
    if (score >=70 && score < 80){
        return "C";
    }
    if (score <70){
        return "F";
    }    
};

calculateGrade(85); // returns "B"

let filterStudents = (students, minScore) => {
    return students.filter(student => student.score >= minScore);
};

filterStudents(students, 80); // returns [{ name: "Hana", score: 90, track: "Frontend" }, { name: "Sara", score: 85, track: "Frontend" }]

let averageScore = (students) => {
    const total = students.reduce((sum, student) => sum + student.score, 0);
    if (students.length === 0) {
        return 0;
    }
    return total / students.length;
};
averageScore(students); // returns 76.25

let searchByName = (students, query) => {
    return students.filter(student => student.name.toLowerCase().includes(query.toLowerCase()));
};
searchByName(students, "sara"); // returns [{ name: "Sara", score: 85, track: "Frontend" }]


let getSummary = (students) => {
    
    const highest = Math.max(...students.map(student => student.score));
    const lowest = Math.min(...students.map(student => student.score));

    return {
        total: students.length,
        average: averageScore(students),
        highest: highest,
        lowest: lowest
    };
}


console.log(calculateGrade(85)); // returns "B"
console.log(filterStudents(students, 80)); // returns [{ name: "Hana", score: 90, track: "Frontend" }, { name: "Sara", score: 85, track: "Frontend" }]
console.log(averageScore(students)); // returns 76.25
console.log(searchByName(students, "sara")); // returns [{ name: "Sara", score: 85, track: "Frontend" }]
console.log(getSummary(students)); // returns { total: 4, average: 76.25, highest: 90, lowest: 58 }