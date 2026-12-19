const students = [  
    { name: "  asha patil ", marks: { maths: 78, science: 85, english: 69 },    joined: "2026-10-05", address: { city: "Nagpur" } },  
    { name: "RAVI kumar", marks: { maths: 35, science: 48, english: 52 },    joined: "2026-11-20" },  
    { name: "meena DESHMUKH", marks: { maths: 92, science: 88, english: 95 },    joined: "2026-09-15", address: { city: "Pune" } },  
    { name: "karan shah", marks: { maths: 0, science: 41, english: 60 },    joined: "2026-12-01", address: null } 
];

for(let s of students) {
    s.name = s.name.trim();
    s.name = s.name.split(" ").map(n => n[0].toUpperCase() + n.slice(1).toLowerCase()).join(" ");
}

// let numberOfDays = ("2026-10-05" - "2026-10-05") / (1000 * 60 * 60 * 24);

const studentsReportList = [];

const generateReport = (students, today = new Date("2026-12-18"), passMark = 40) => {
  for (let s of students) {

    // total
    const total = Object.values(s.marks).reduce((sum, mark) => sum + mark, 0);

    //average
    const avg = Number((total / Object.values(s.marks).length).toFixed(2))

    // grade
    let grade = "";

    if(avg >= 90)
      grade = "A";
    else if(avg >= 75 && avg < 90)
      grade = "B";
    else if(avg >= 60 && avg < 75) 
      grade = "C";
    else 
      grade = "D";

    // pass or fail
    let result = "Pass";
    // console.log(Math.min(...(Object.values(s.marks))))
    if(Math.min(...(Object.values(s.marks))) < passMark)
      result = "Fail";

    let numberOfDays = (today - new Date(s.joined)) / (1000 * 60 * 60 * 24);

    const studentObj = { 
        name: s.name,
        city: s.address?.city ?? "Not Provided",
        total: total,
        avg: avg,
        grade: grade,
        result: result,
        days: `Joined ${numberOfDays} days ago`
    };

    studentsReportList.push(studentObj);
  }
};

const sortedReport = () => {
  generateReport(students);
  studentsReportList.sort((a, b) => b.total - a.total);
}

sortedReport()
console.log(studentsReportList);

console.log(`Tooper: ${studentsReportList[0].name}`);

let passCount, failCount;
for(let s in studentsReportList) {
  if(s.result.toLowerCase() === "pass")
    passCount++;
  else
    failCount++;
}

console.log(`Passed: ${passCount}, Failed: ${failCount}`);

