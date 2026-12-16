const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" },
];
const calculateGrade = (score) => {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else {
    return "F";
  }
};
console.log(calculateGrade(85));
console.log(calculateGrade(90));
console.log(calculateGrade(65));
console.log(calculateGrade(90));
console.log(calculateGrade(48));
// quation 2 : filter students by minimum score
const filterStudents = (students, minscore) => {
  return students.filter((objec) => objec.score >= minscore);
};
//check quation 2
console.log(filterStudents(students, 70));
const scores = students.map((student) => student.score);
console.log(scores);