const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const addButton = document.getElementById("add-btn");

// tạo hàm thêm task
function addTask() {
    if (inputBox.value === "") {
        alert("Bạn phải nhập task!")
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        //thêm dấu X cuối mỗi task
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData()
}
// Thêm task: nhấn nút "thêm" hoặc nhấn enter
addButton.addEventListener("click", addTask);
inputBox.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
        addTask();
    }
})
//Đánh dấu task đã làm xong và xóa task
listContainer.addEventListener("click", (e) => {
    if (e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData()
    } else if (e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData()
    }
})
//Lưu dữ liệu 
function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}
// hiển thị khi tải lại trình duyệt
function showData() {
    listContainer.innerHTML = localStorage.getItem("data");
}
showData();
