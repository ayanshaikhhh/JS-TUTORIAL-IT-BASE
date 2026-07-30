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
/*
let arr = [10,20,30,40,50,60,70,80,90];

let arrMax = Math.max(...arr);
let arrMin = Math.min(...arr);

console.log(arrMax);
console.log(arrMin);
*/











// -------------------------7th regex-----------------------------
// const names = ["Rahul", "John", "Sky", "jkl", "mng", "hfd", "dhruv"];

// const result = names.filter(name => !/[aeiou]/i.test(name));

// console.log(result);










// -------------------------8th ASCII CODE-----------------------------
// ASCII (American Standard Code for Information Interchange) एक ऐसा नंबर सिस्टम है जिसमें हर अक्षर, संख्या और चिन्ह को एक यूनिक नंबर दिया जाता है ताकि कंप्यूटर उसे समझ सके।
// A–Z → 65–90
// a–z → 97–122
// 0–9 → 48–57



// let char = "G";
// console.log(char.charCodeAt(0));



// console.log(String.fromCharCode(99));




// let ch = 'G';
// let code = ch.charCodeAt(0);
// if (code >= 65 && code <= 90) {
//   console.log('Capital Letter');
// } else if (code >= 97 && code <= 122) {
//   console.log('Small Letter');
// } else {
//   console.log('Not an alphabet');
// }









// -------------------------9th REMOVE SPECIAL CHARACTOR-----------------------------
// let name = 'ayan@shaikh%$#';
// let cleanName = '';

// for(let i = 0; i < name.length; i++) {
//     let ch = name[i];

//     let code = ch.charCodeAt(0);

//     if (
//         (code >= 65 && code <= 90) ||  // A-Z
//         (code >= 97 && code <= 122) || // a-z
//         (code >= 48 && code <= 57) // 0-9
//     ) { 
//         cleanName += ch;
//     }
// }

// console.log(cleanName);








// -------------------------10th take input from user that how many user name do you have -----------------------------
// let name = prompt("enter user name");
// let nameRes = [];
// nameRes.push(name);
// console.log(nameRes);




// let count = +prompt("kitne name chaiye");
// let nameRes = [];
// for(let i = 0; i < count; i++) {
//     let name = prompt(`enter name ${i + 1} `)
//     nameRes.push(name);
// }
// console.log(nameRes);





let count = +prompt("How many names need to be entered...");
let cleanNames = [];

for  (let i = 0; i < count; i++) {
    let name = prompt(`Enter Name ${i + 1}`);

    let clean = "";



    for(let j = 0; j < name.length; j++) {
        let ch = name[j];
        let code = ch.charCodeAt(0);


          // Sirf letters (A-Z, a-z), numbers (0-9) aur space allow
          if (
            (code >= 65 && code <= 90) ||
            (code >= 97 && code <= 122) ||
            (code >= 48 && code <= 57) ||
            (code === 32)
          ) {
            clean += ch;
          }
    }



    cleanNames.push(clean);

}


console.log(cleanNames); // begginer level

for (let i = 0; i < cleanNames.length; i++) {  // advance level
    console.log(`${i + 1}. ${cleanNames[i]}`)
}











