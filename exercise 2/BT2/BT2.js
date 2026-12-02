let course = [
    {id: 1, name: "HTML", complete: false},
    {id: 2, name: "CSS", complete: false},
    {id: 3, name: "Basic of javascript", complete: false},
    {id: 4, name: "Node package Manager (npm)", complete: false},
    {id: 5, name: "Git", complete: false},
];
//tạo hàm in ra kết quả
function showCourse() {
    console.clear();
    for (let i = 0; i < course.length; i++) {
        console.log(`${i+1}. ${course[i].name}`);
        console.log(`Complete: ${course[i].complete}`);
    }
}
//người dùng nhập lựa chọn
let choice;
while (true) {
    showCourse();
    choice = prompt('Nhập C/R/U/D/E').toUpperCase();

    if (choice === "E") {
        console.log('Cảm ơn bạn đã đến với Rikkei Academy');
        break;
    }
    switch (choice) {
        case "C":
            let newName = prompt('Nhập tên khóa học: ');
            let newStatus = prompt('Nhập trạng thái (true/false): ');
            course.push({
                id: course.length + 1,
                name: newName,
                complete: newStatus === 'true'
            });
            break;
        
        case "R":
            showCourse();
            break;
        
        case "U":
            let updateIndex = +prompt('Nhập vị trí cần tìm: ');
            if (updateIndex >= 1 && updateIndex <= course.length) {
                course[updateIndex - 1].name = prompt('Nhập tên mới: ');
                course[updateIndex - 1].complete = prompt('Nhập trạng thái mới (true/false)') === "true";
            } else {
                console.log('Vị trí không tồn tại!');
            }
            break;
        
        case "D":
            let deleteIndex = +prompt('Nhập vị trí cần xóa: ');
            if (deleteIndex >= 1 && deleteIndex <= course.length) {
                course.splice(deleteIndex - 1, 1);
            } else {
                console.log('vị trí không tồn tại!');
            }
            break;
        
        default:
            console.log('lựa chọn không hợp lệ!');
    }
}
