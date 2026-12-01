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

//truy xuất các thuộc tính của newStudent trong mảng
console.log("ID: ", students[1].id);
console.log("Họ và tên: ", students[1].name);
console.log("Giới tính: ", students[1].age);
console.log("Tuổi: ", students[1].age);
console.log("Điểm: ", students[1].mark);
