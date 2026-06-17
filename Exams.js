//Câu 1: Xử lý mảng hiệu của tổng số chẵn và tổng lẻ
let array = [];
function addNumber() {
    const inputNumber = document.getElementById("inputNumbers");
    const value = Number(inputNumber.value);

    if (isNaN(value) || !Number.isInteger(value) || inputNumber.value === "") {
        alert('Giá trị nhập vào phải là số nguyên và không được bỏ trống');
        inputNumber.value = "";
        inputNumber.focus();
        return;
    }
    if (array.length >= 20) {
        alert('Mảng đã đạt kích thước tối đa (Tối đa 20 phần tử trong mảng)');
        inputNumber.value = "";
        return;
    }
    array.push(value);
    document.getElementById("array").innerHTML = `<b>Mảng hiện tại:</b> array = [ ${array.join(", ")} ]`;
    inputNumber.value = "";
    inputNumber.focus();
}

function calculateResult() {
    if (array.length === 0) {
        alert('Mảng đang trống, hãy thêm phần tử vào mảng');
        return;
    }
    let sumEven = 0;
    let sumOdd = 0;
    let arrayEvenNumbers = [];
    let arrayOddNumbers = [];
    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 === 0) {
            sumEven += array[i];
            arrayEvenNumbers.push(array[i]);
        } else {
            sumOdd += array[i];
            arrayOddNumbers.push(array[i]);
        }
    }
    const diff = sumEven - sumOdd;

    const evenStr = arrayEvenNumbers.length > 0 ? arrayEvenNumbers.join("+") : "0";
    const oddStr = arrayOddNumbers.length > 0 ? arrayOddNumbers.join("+") : "0";
    const result = ``;
    document.getElementById('result1').innerHTML = `
                        <p><b>Số lượng phần tử (n): </b>${array.length}</p>
                        <p><b>Kết quả:</b> (${evenStr}) - (${oddStr}) = ${diff}</p>`;
}

//Câu 2: Đếm ký tự viết hoa trong chuỗi
function countUpperCase(str) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        if (char >= 'A' && char <= 'Z') {
            count++;
        }
    }
    if (count > 0) {
        return count;
    } else {
        return "<b>The Strings is not contain upper char</b>";
    }
}
function handleCheck() {
    const inputString = document.getElementById("inputString").value;
    if (inputString === "" || !isNaN(inputString)) {
        document.getElementById('result2').innerHTML = "<b>Vui lòng nhập chuỗi ký tự hợp lệ</b>";
        return;
    }
    const result = countUpperCase(inputString);
    document.getElementById('result2').innerHTML = `<b>Số lượng ký tự in hoa trong chuỗi:</b> ${result}`;
}

//Câu 3: Xử lý mảng tìm số nguyên tố
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}
function findPrimeNumbers(array) {
    let primeArray = [];
    for (let i = 0; i < array.length; i++) {
        if (isPrime(array[i])) {
            primeArray.push(array[i]);
        }
    }
    for (let i = 0; i < primeArray.length - 1; i++) {
        for (let j = i + 1; j < primeArray.length; j++) {
            if (primeArray[j] < primeArray[i]) {
                let temp = primeArray[i];
                primeArray[i] = primeArray[j];
                primeArray[j] = temp;

            }
        }
    }
    return primeArray;
}
let arrayPrimes = [];
function addNumber3() {
    const inputNumber = document.getElementById("inputNumbers3");
    const value = Number(inputNumber.value);

    if (isNaN(value) || !Number.isInteger(value) || inputNumber.value === "") {
        alert('Giá trị nhập vào phải là số nguyên, và không được bỏ trống');
        inputNumber.value = "";
        inputNumber.focus();
        return;
    }
    let isDuplicate = false;
    for (let i = 0; i < arrayPrimes.length; i++) {
        if (arrayPrimes[i] === value) {
            isDuplicate = true;
            break;
        }
    }

    if (isDuplicate) {
        alert("Số này đã tồn tại!");
        inputNumber.value = "";
        inputNumber.focus();
        return;
    }
    arrayPrimes.push(value);
    document.getElementById("array3").innerHTML = `<b>Mảng hiện tại:</b> array = [ ${arrayPrimes.join(", ")} ]`;
    inputNumber.value = "";
    inputNumber.focus();
}
function result3() {
    if (arrayPrimes.length === 0) {
        alert("Mảng đang trống, vui lòng nhập thêm số trước khi tính!");
        return;
    }
    const sortedPrimes = findPrimeNumbers(arrayPrimes);
    if (sortedPrimes.length > 0) {
        document.getElementById("result3").innerHTML = `<b>Mảng số nguyên tố đã sắp xếp tăng dần:</b> [ ${sortedPrimes.join(", ")} ]`;
    } else {
        document.getElementById("result3").innerHTML = `<b>Không có số nguyên tố nào trong mảng</b>`;
    }
}

//Câu 4: Chương trình quản lý điện thoại
class Phone {
    #phoneId;
    #phoneName;
    #phoneBrand;
    #phonePrice;
    constructor(phoneId, phoneName, phoneBrand, phonePrice) {
        this.#phoneId = phoneId;
        this.#phoneName = phoneName;
        this.#phoneBrand = phoneBrand;
        this.#phonePrice = phonePrice;
    }
    get id() {
        return this.#phoneId;
    }
    get name() {
        return this.#phoneName;
    }
    get brand() {
        return this.#phoneBrand;
    }
    get price() {
        return this.#phonePrice;
    }
    set id(id) {
        return this.#phoneId = id;
    }
    set name(name) {
        return this.#phoneName = name;
    }
    set brand(brand) {
        return this.#phoneBrand = brand;
    }
    set price(price) {
        let phonePrice = Number(price);
        if (isNaN(phonePrice) || phonePrice < 0 || phonePrice === "") {
            console.log("Giá điện thoại phải là số dương và không được bỏ trống");
            return;
        }
        this.#phonePrice = phonePrice;
    }
    toString() {
        return `Mã: ${this.#phoneId} |
                Tên: ${this.#phoneName} |
                Hãng: ${this.#phoneBrand} |
                Giá: ${this.#phonePrice.toLocaleString()} VNĐ`;
    }
}
let phoneList = [
    new Phone("DT01", "IPhone 15 Pro", "Apple", 28000000),
    new Phone("DT02", "Samsung Galaxy S24", "Samsung", 25000000),
    new Phone("DT03", "Xiaomi 14", "Xiaomi", 18000000),
    new Phone("DT04", "Asus ROG Phone 8", "Asus", 23000000)
];
function hienThiDanhSach() {
    let n = phoneList.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (phoneList[j].name.localeCompare(phoneList[j + 1].name) > 0) {
                let temp = phoneList[j];
                phoneList[j] = phoneList[j + 1];
                phoneList[j + 1] = temp;
            }
        }
    }
    let list = "<h3>DANH SÁCH ĐIỆN THOẠI (SẮP XẾP THEO TÊN A-Z)</h3>";
    for (let i = 0; i < phoneList.length; i++) {
        let dt = phoneList[i];
        list += `${i + 1}. ${dt.toString()} <hr>`;
    }
    document.getElementById('listPhone').innerHTML = list;
}
hienThiDanhSach();
function themMoiDienThoai() {
    let idInput = prompt("Nhập mã điện thoại (Ví dụ: DT05):");
    if (idInput === null) return;
    let nameInput = prompt("Nhập tên điện thoại:");
    if (nameInput === null) return;
    let brandInput = prompt("Nhập hãng sản xuất:");
    if (brandInput === null) return;
    let priceInput = prompt("Nhập giá điện thoại");
    if (priceInput === null) return;
    let convertedPrice = Number(priceInput);
    if (idInput.trim() === "" || nameInput.trim() === "" || brandInput.trim() === "") {
        alert("Lỗi: Các thông tin không được để trống");
        return;
    }
    if (isNaN(convertedPrice) || priceInput.trim() === "" || convertedPrice < 0) {
        alert("Lỗi: Giá điện thoại phải là số dương và không được bỏ trống");
        return;
    }
    let newPhone = new Phone(idInput, nameInput, brandInput, convertedPrice);
    phoneList.push(newPhone);
    alert(`Đã thêm thành công điện thoại: ${nameInput}`);
    hienThiDanhSach();
}