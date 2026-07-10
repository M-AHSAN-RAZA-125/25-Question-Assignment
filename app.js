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
console.log( num.toFixed("2"));

roundNum = Math.round(num);
console.log(roundNum);

floorNum = Math.floor(num);
console.log(floorNum);

ceilNum = Math.ceil(num);
console.log(ceilNum);

console.log(num.toFixed(4));


//Question 14: