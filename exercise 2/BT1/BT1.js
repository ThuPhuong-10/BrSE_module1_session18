let products = [
    {id: 1, name: 'Milk', count: 100},
    {id: 2, name: 'Orange', count: 100},
    {id: 3, name: 'Butter', count: 100},
]
let newProduct = {
    id: +prompt('Nhập ID'),
    name: prompt('Nhập tên sản phẩm'),
    count: +prompt('Nhập số lượng')
}
products.push(newProduct);

//xóa đối tượng có id là 2
for (let i = 0; i < products.length; i++) {
    if (products[i].id === 2) {
        products.splice(i,1);
    }
}

//truy vấn đối tượng có id =3, cập nhật lại giá trị count =0
for (let i = 0; i < products.length; i++) {
    if (products[i].id === 3) {
        products[i].count = 0;
    }
}

//tìm sản phẩm có từ khóa "Butter", in ra thông tin
let keyWord = 'Butter';
let result = products.find(product => product.name === keyWord);
if (result) {
    console.log(result);
} else {
    console.log('không có dữ liệu cần tìm');
}