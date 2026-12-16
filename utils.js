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

const averageScore = (students) => {
  if (students.length === 0) {
    return 0;
  }
  const scores = students.map((student) => student.score);
  const total = scores.reduce((sum, score) => sum + score, 0);
  const avg = total / students.length;
  return Number(avg.toFixed(2));
};

console.log(averageScore(students));

const searchByName = (students, query) => {
  const normalizedQuery = query.toLowerCase();
  return students.filter((student) =>
    student.name.toLowerCase().includes(normalizedQuery)
  );
};

console.log(searchByName(students, "sam"));

const getSummary = (students) => {
  const scores = students.map((student) => student.score);
  return {
    total: students.length,
    average: averageScore(students),
    highest: Math.max(...scores),
    lowest: Math.min(...scores)
  };
};

console.log(getSummary(students));