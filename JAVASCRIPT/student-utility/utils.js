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
//===================================
// quation 2 : filter students by minimum score
const filterStudents = (students, minscore) => {
  return students.filter((objec) => objec.score >= minscore);
};
//check quation 2
console.log(filterStudents(students, 70));
//=====================================
// quastion 3 :calculate average score
const averageScore = (students) => {
  if (students.length === 0) {
    return 0;
  }
  // get students score
  const scores = students.map((student) => student.score);
  //check code
  console.log(scores);
  // to get total sumation
  const total = scores.reduce((sum, score) => sum + score, 0);
  //check code
  console.log(total);
  // to get average
  const average = total / students.length;
  return Number(average.toFixed(2));
};
// test code
console.log(averageScore(students));

//===============================
// Question 4: Search students by name
const searchByName = (students, query) => {
  return students.filter((student) =>
    student.name.toLowerCase().includes(query.toLowerCase()),
  );
};
//check code
console.log(searchByName(students, "sam"));
console.log(searchByName(students, "HAN"));
console.log(searchByName(students, "xyz"));
//=====================================

// Question 5: Get students summary
const getSummary = (students) => {
  const scores = students.map((student) => student.score);
  if (students.length === 0) {
    return {
      total: 0,
      average: 0,
      highest: 0,
      lowest: 0,
    };
  }
  return {
    total: students.length,
    average: averageScore(students),
    highest: Math.max(...scores),
    lowest: Math.min(...scores),
  };
};
//test getsummary
console.log(getSummary(students));
