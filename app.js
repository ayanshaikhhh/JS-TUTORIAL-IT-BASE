// -------------------------1st task-----------------------------
/*
let number = prompt("enter a number");

if (number % 2 === 0) {
  console.log("number is even ", number);
} else {
  console.log("number id odd ", number);
}
*/












// -------------------------2nd task-----------------------------
/*
let number = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

for (let i = 0; i < number.length; i++) {
  if (number[i] % 2 === 0) {
    console.log(number[i], " is even");
  } else {
    console.log(number[i], " is odd");
  }
}
*/

















// -------------------------3rd task-----------------------------
/*
let  arr = [0,1,2,3,4,5,6,7,8,9];

let even = [];
let odd = [];


for (let i = 0; i < arr.length; i++) {
    if(arr[i] % 2 === 0) {
        even.push(arr[i])
        
    } else {
        odd.push(arr[i])
    }
}

console.log(even);
console.log(odd);
*/












// -------------------------4th task-----------------------------
/*
let number = prompt("enter a number");

if(number > 18) {
    console.log("you are  man");
    

} else {
    console.log("you are kid");
}
*/
















// -------------------------5th task-----------------------------
/*
let arr = [1,2,3,4,5,6,7,8,9,22];

let max = arr[0];
let min = arr[0];

for(let i = 0; i < arr.length; i++) {
    if(arr[i] > max) {
        max = arr[i];
    }

    if (arr[i] < min) {
        min = arr[i];
    }
}

console.log(max);
console.log(min);
*/















// -------------------------6th task-----------------------------
let arr = [10,20,30,40,50,60,70,80,90];

let arrMax = Math.max(...arr);
let arrMin = Math.min(...arr);

console.log(arrMax);
console.log(arrMin);
