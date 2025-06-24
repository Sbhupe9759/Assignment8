//1 sum of even numbers from 0 to 100

// let sum = 0;
// for (let i = 0; i <= 100; i += 2) {
//   sum += i;
// }
// console.log("Sum of even numbers from 0 to 100:", sum);


//2 multiplication table generator
// let number = 5
// for (let i = 1; i <= 10; i++) {
//   console.log(`${number} x ${i} = ${number * i}`);
// }

//3 pattern printing
// for (let i = 1; i <= 5; i++) {
//   console.log("*".repeat(i));
// }

//4 reverse an array
// let arr = [1, 2, 3, 4, 5];

//     let arrr = arr.slice().reverse()
// console.log(arr)
// console.log(arrr)


//5 frequency counter
// let numbers = [1, 2, 2, 3, 3, 3, 4];
// let frequency = {};

// for (let num of numbers) {
//   frequency[num] = (frequency[num] || 0) + 1;
// }
// console.log("Frequency count:", frequency);


//6 sum of positive numbers
// let num = [1,2,-2,3,4]
// let sum =0;
// for(let i=0;i<num.length;i++){
    
//     if(num[i]>0){
//         sum = sum+num[i];
//     }
// }
// console.log(sum)


//7  student record system
let student = {
  name: "Alice",
  age: 17,
  grade: "B",
  subjects: ["Math", "Science"]
};

function addSubject(subject) {
  student.subjects.push(subject);
}

function updateGrade(newGrade) {
  student.grade = newGrade;
}

function displayInfo() {
  console.log("Student Info:", student);
}

// Example usage:
addSubject("History");
updateGrade("A");
displayInfo();



