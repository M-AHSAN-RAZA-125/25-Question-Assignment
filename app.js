//Question 1 :
let productName = "laptop";
let price = 999.99;
let inStock = true;
console.log(productName, price, inStock);


//Question 2:
let a = 27 % 4
console.log(a);

let i = 12 ** 2;
console.log(i);

let j = 8;
j++;
console.log(j);

let k = 15;
k -= 2;
console.log(k);


//Question 3:
let firstName = "alex";
let lastName = "SMITH";
console.log(firstName + " " + lastName);

firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
lastName = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();

let fullName = firstName + " " + lastName;

console.log(fullName);

console.log(fullName.length);


//Question 4:
let temperature = 25;
if (temperature > 30) {
    console.log("Hot Day");

} else if (temperature < 30 && temperature > 20) {
    console.log("Pleasant Day");

} else {
    console.log("Cold Day");
}


//Question 5:
console.log(15 === "15"); //False
console.log(20 > 15 && 20 < 25);  //True
console.log(10 != 10 || 5 > 3);  //True


//Question 6
let colors = ["red", "green", "blue"];
colors.push("yellow")
console.log(colors);

colors.shift();
console.log(colors);

colors.splice(1, 0, "Purple");
console.log(colors);

console.log(colors.length);


//Question 7:
let fruits = ["apple", "banana", "cherry", "date", "elderberry"];
fruits.splice(2, 1);
console.log(fruits);

fruits.splice(3, 1, "Dragonfruit");
console.log(fruits);

let newArray = fruits.slice(1, fruits.length - 1);
console.log(newArray);


//Question 8:
let sum = 0;

for (let i = 1; i <= 10; i++) {

    if (i === 5) {
        continue;
    }
    if (i === 8) {
        break;
    }
    sum = sum + i;

    console.log(i);

}
console.log(sum);


//Question 9:
for (let i = 1; i <= 5; i++) {
    let star = "";

    for (let j = 1; j <= i; j++) {
        star += "*";
    }
    console.log(star);

}

//Question 10:
let text = "The quick brown fox jumps over the lazy dog";
console.log(text.match("fox").index);

let text_2 = text.slice(10, 19);
console.log(text_2);

console.log(text.includes("dog"));

console.log(text.charAt(10));


//Question 11:
let sentence = "I love JavaScript and JavaScript is awesome";

sentence = sentence.replace("JavaScript", "coding");

sentence = sentence.replaceAll("JavaScript", "JS");

sentence = sentence.replace("awesome", "AWESOME");

console.log(sentence);


//Question 12:
let num = 123.456789;
console.log(num.toFixed("2"));

roundNum = Math.round(num);
console.log(roundNum);

floorNum = Math.floor(num);
console.log(floorNum);

ceilNum = Math.ceil(num);
console.log(ceilNum);

console.log(num.toFixed(4));


//Question 14:
let string = "123";
console.log(+string);

let string_2 = "45.67";
console.log(parseFloat(string_2));

let string_3 = 789;
console.log(string_3.toString());

let string_4 = true;
 let toBoolean = Boolean(string_4);
console.log(typeof toBoolean);


//Question 15:
let date = new Date();

let year = date.getFullYear();

let month = date.getMonth();

let day = date.getDay();

console.log(year);
console.log(month);
console.log(day);

let hour = date.getHours();

console.log(hour);

let formatDate = year + "-" + (month + 1) + "-" + day;

console.log(formatDate);

specificDate = new Date(2024, 11, 25);

console.log(specificDate);


//Question 16:
function calculate(num1, num2, operator) {
  if (operator === "+") {
    return num1 + num2;
  } else if (operator === "-") {
    return num1 - num2;
  } else if (operator === "*") {
    return num1 * num2;
  } else if (operator === "/") {
    if (num2 === 0) {
      return "Error: Division by zero";
    }

    return num1 / num2;
  } else {
    return "Invalid operator";
  }
}

console.log(calculate(2, 1, "+"));
console.log(calculate(2, 2, "-"));
console.log(calculate(2, 3, "*"));
console.log(calculate(2, 4, "/"));
console.log(calculate(2, 0, "/"));


//Question 17:
let globalCounter = 0;

function incrementCounter() {
  let globalCounter = 0;

  globalCounter++;

  console.log(globalCounter);
}

incrementCounter();

console.log(globalCounter);

incrementCounter();


//Question 18:
let dayNumber = 3;
let dayName;

switch (dayNumber) {
  case 0:
    dayName = "Sunday";
    break;
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  case 4:
    dayName = "Thursday";
    break;
  case 5:
    dayName = "Friday";
    break;
  case 6:
    dayName = "Saturday";
    break;
  default:
    dayName = "Invalid day number";
}

console.log(dayName);


//Question 19:
let w = 10;
let n = 5;
let fraction = 1;

while (w >= 1) {
  console.log(i);

  if (w == 1) {
    console.log("Blast Off!");
  }

  if (n >= 1) {
    fraction = fraction * n;
    n--;
  }

  w--;
}

console.log(fraction);


//Question 20:
let password = "";
let attempts = 0;

do {
  attempts++;

  password = "";

  console.log("Attempt", attempts);

  if (attempts === 5) {
    password = "secret123";
  }
} while (password !== "secret123" && attempts < 5);

if (enteredPassword === "secret123") {
  console.log("Access Granted");
} else {
  console.log("Access Denied");
}


//Question 21:

let numbers = [12, 45, 78, 23, 56, 89, 34];

let max = numbers[0];
let sumNum = 0;
let greaterThan50 = [];
let reversed = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
}

console.log(max);

for (let i = 0; i < numbers.length; i++) {
  sumNum += numbers[i];
}

let average = sumNum / numbers.length;

console.log(average);
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 50) {
    greaterThan50.push(numbers[i]);
  }
}

console.log(greaterThan50);

for (let i = numbers.length - 1; i >= 0; i--) {
  reversed.push(numbers[i]);
}

console.log(reversed);


//Question 22:
function handleClick() {
  let username = document.getElementById("username").value;
  let para = document.getElementById("greeting");

  if (username !== "") {
    para.innerText = "Welcome, " + username + " !";
  } else {
    alert("Please enter a username");
  }

  document.getElementById("username").value = "";
}


//Question 23:
function validateForm(email, password) {
  if (!email.includes("@")) {
    console.log("Invalid email: @ missing");
    return false;
  }

  if (password.length <= 8) {
    console.log("Invalid password: 8 characters needed");
    return false;
  }

  return true;
}

console.log(validateForm("testemail.com", "password123"));

console.log(validateForm("test@email.com", "password123"));

console.log(validateForm("test@email.com", "pass"));

console.log(validateForm("test@email.com", "password123"));


//Question 24:
function convertTemperature(temp, unit) {
  let result;

  if (unit === "C") {
    result = (temp * 9) / 5 + 32;

    return result.toFixed(1);
  } else if (unit === "F") {
    result = ((temp - 32) * 5) / 9;

    return result.toFixed(1);
  } else {
    return "Invalid unit";
  }
}

console.log(convertTemperature(80, "C"));
console.log(convertTemperature(50, "F"));


//Question 25:
let cart = [];

function addItem(name, price) {
  cart.push({ name: name, price: price });
}
function removeItem(name) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      cart.splice(i, 1);
      break;
    }
  }
}
function calculateTotal() {
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].price;
  }

  return total;
}
function applyDiscount(percent) {
  let total = calculateTotal();
  let discount = (total * percent) / 100;
  return total - discount;
}
function listItems() {
  let names = [];

  for (let i = 0; i < cart.length; i++) {
    names.push(cart[i].name);
  }

  return names;
}
addItem("Shoes", 2000);
addItem("Shirt", 1500);
addItem("Watch", 3000);

console.log(listItems());

console.log(calculateTotal());

console.log(applyDiscount(10));

removeItem("Shirt");

console.log(listItems());