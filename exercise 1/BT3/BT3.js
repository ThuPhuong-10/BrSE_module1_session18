//tạo đối tượng student
let student = {
  id: 1,
  name: "Nguyễn Văn A",
  gender: "nam",
  age: 20,
  mark: 8,
};

//tạo đối tượng new student
let newStudent = {
  id: +prompt("Nhập ID"),
  name: prompt("Nhập tên"),
  gender: prompt("Nhập giới tính"),
  age: +prompt("Nhập tuổi"),
  mark: +prompt("Nhập điểm"),
};

//thêm các đối tượng vào mảng students
let students = [];
students.push(student);
students.push(newStudent);

//tìm ra học sinh có điểm cao nhất
let maxStudent = students[0];
    for (let i = 0, i < students.length, i++) {
    if (students[i].mark > maxStudent.mark) {
        maxStudent = students[i];
    }
}

console.log('Học sinh có điểm cao nhất là: ');
console.log("ID: ", maxStudent.id);
console.log("Họ và tên: ", maxStudent.name);
console.log("Giới tính: ", maxStudent.age);
console.log("Tuổi: ", maxStudent.age);
console.log("Điểm: ", maxStudent.mark);
