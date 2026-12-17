const students = [
  {
    name: "Andi",
    score: 90
  },
  {
    name: "Budi",
    score: 65
  },
  {
    name: "Caca",
    score: 80
  },
  {
    name: "Dina",
    score: 55
  }
];

let lulus = 0;
let tidakLulus = 0;
let totalNilai = 0;

for (let i = 0; i < students.length; i++) {
  const student = students[i];
  let grade = "";

  if (student.score >= 85) {
    grade = "A";
  } else if (student.score >= 75) {
    grade = "B";
  } else if (student.score >= 60) {
    grade = "C";
  } else {
    grade = "D";
  }

  // Batas lulus 75 (Grade A dan B = Lulus, Grade C dan D = Tidak Lulus)
  if (student.score >= 75) {
    lulus++;
  } else {
    tidakLulus++;
  }

  totalNilai += student.score;

  console.log(`Nama : ${student.name}`);
  console.log(`Nilai : ${student.score}`);
  console.log(`Grade : ${grade}`);
  console.log("");
}

const rataRata = totalNilai / students.length;

console.log("=================");
console.log(`Jumlah Siswa : ${students.length}`);
console.log(`Lulus : ${lulus}`);
console.log(`Tidak Lulus : ${tidakLulus}`);
console.log(`Rata-rata : ${rataRata}`);