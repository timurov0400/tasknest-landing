function showResult(text) {
    document.getElementById("result").textContent = text;
}

function helloUser(name) {
    let yourName = prompt("Как тебя зовут?");
    showResult("Привет, " + yourName + "!");
}

function sum(a, b) {
    let c = a + b;
    return c;
}

function runSum() {
    let firstNum = Number(prompt("Введите первое число:"));
    let secondNum = Number(prompt("Введите второе число:"));

    let result = sum(firstNum, secondNum);
    showResult("Сумма двух чисел: " + result + "!");
}

function sumTwo(first, second) {
    return first + second;
}

function testSumTwo() {
    alert("Сумма двух чисел: " + sumTwo(6, 7));
    alert("Сумма двух чисел: " + sumTwo(10, 15));
}

const square = (num) => num * num;

function runSquare() {
    let n = Number(prompt("Введите число:"));
    let result = square(n);
    showResult("Квадрат числа: " + result);
}


function max(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

showResult(max(10, 25));


// Функция проверяет, совпадает ли переданный пароль с правильным ("1234")
function checkPassword(pass) {
    // Если пароль верный — возвращаем сообщение об успешном входе
    if (pass === "1234") {
        return "Доступ разрешён";
    } else {
        // Если пароль не совпал — возвращаем сообщение об ошибке
        return "Неверный пароль";
    }
}

// Функция запускает процесс проверки пароля по нажатию кнопки
function runCheckPassword() {
    // Запрашиваем пароль у пользователя через всплывающее окно
    let userPass = prompt("Введите пароль:");
    // Передаём введённый пароль на проверку и сохраняем ответ в переменную result
    let result = checkPassword(userPass);
    // Выводим итоговый ответ на экран пользователя
    showResult(result);
}


const getFullName = (first, last) => first + " " + last;

function runFullName() {
    let firstName = prompt("Введите имя:");
    let lastName = prompt("Введите фамилию:");
    let result = getFullName(firstName, lastName);
    showResult("Полное имя: " + result);
}


function getLength(text) {
    return text.length;
}

function runGetLength() {
    let userText = prompt("Введите любое слово или фразу:");
    let result = getLength(userText);
    showResult("Длина строки: " + result + " символов");
}

function addDiscount(price) {
    return price * 0.9;
}

function runDiscount() {
    let basePrice = Number(prompt("Введите цену товара:"));
    let finalPrice = addDiscount(basePrice);
    showResult("Цена со скидкой 10%: " + finalPrice);
}


const isEven = (num) => num % 2 === 0;

function runIsEven() {
    let number = Number(prompt("Введите число:"));
    let result = isEven(number);
    showResult(result ? "Число чётное" : "Число нечётное");
}
