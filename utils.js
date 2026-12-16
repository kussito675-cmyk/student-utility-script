// Students data list
const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" }
];

// to calculate the grade of a student based on their score
const calculateGrade = (score)=> {
  if (score >= 90){
    return "A";
  }

  else if (score >= 80){
    return "B";
  }

  else if (score >= 70){
    return "C";
  }

  else { return "D";};
};

console.log(calculateGrade(85));    // Output: B

// filter students based on a minimum score
const filterStudents = (students, minScore) => {
  return students.filter((student) => student.score >= minScore);
};

console.log(filterStudents(students, 80)); 