// ARRAYS CREATION
// let marks = [1,2,3,4,5];

// indexing of marks
// for(let i=0;i<marks.length;i++){
//     console.log(`Index ${i} : `+marks[i]);
// }


// insertion from end
// marks.push(10);
// marks.push(20);
// console.log(marks);

// insertion from begin/front
// marks.unshift(100);
// marks.unshift(200);
// console.log(marks);


// insertion from middle
// marks.splice(2,0,90,80);
// console.log(marks);


// Searching in Arrays
//  console.log(marks.indexOf(50));
// if(marks.indexOf(2)==100){
//     console.log(`Yes , it is euqual`);
// }else{
//      console.log(`No , it is not euqual`);
// }
// console.log(marks.indexOf(2)); // 1
// console.log(marks.includes(2)); // true
// let marks = [1,2,3,4,5];

// Array Creation
// let marks = [1,2,3,4,5];
// console.log(marks);
/*
// Addding new Elements
// Addding Elements form end
    marks.push(10);
    marks.push(20);
    console.log(marks);
// Addding Elements form middle
marks.splice(2,0,1000,2000,`Kirhsna`);
// Addding Elements form begin/front
marks.unshift(100);
marks.unshift(200);
console.log(marks);
 */

// Removing form array
// from end -> pop()
// from begin-> shift()
// from middle -> splice(index,delete count)


// searching in array
// let numbers =[1,4,5,7];
// console.log(`At Which index Value is presnt : `+marks.indexOf(4)); // at 3
// console.log(` Value is presnt or not : `+ marks.includes(4)); // true present

// Emptying an array
// let numbers =[1,4,5,7];
// numbers= [];
// console.log(numbers)

// // combining & Slicing Arrays
// let first =[1,2,3];
// console.log(first);

// let second = [4,5,6];
// console.log(second);
// meth 1
// let combined =first.concat(second);
// console.log(combined);

// meth 2
// let combined2 = [...first,...second];
// console.log(combined2);

// iterating an array
// let marks = [1,2,3,4,5];
// for(let value of marks){
//     console.log(value);
// }

// const cars = ["BMW", "Volvo", "Mini"];

// let text = "";
// for (let x of cars) {
//   text += x;
// }


// console.log(text);

// let sum = 0 ;// numbers.forEach( items=>{sum += items;});

// for(let value of numbers){
//     sum += value;
// }
// console.log(sum);

// let numbers =[65,44,12,4,5];
// let sorting = numbers.Prototye.sort();
// console.log(sorting)

// Create an Array
// const fruits = ["Banana", "Orange", "Apple", "Mango"];

// // Sort the Array
// fruits.sort();

// Reverse the array
// fruits.reverse();
// console.log(fruits);

// Sorting

// const names = ["Krishna", "Aman", "Rahul"];

// names.sort(); // ascending
// console.log(names);
// names.reverse(); // decending
// console.log(names);
// // ["Aman", "Krishna", "Rahul"]

// let numbers =[65,44,12,4,5];
// numbers.sort((a,b)=>b-a);

// console.log(numbers);

const products = [
  { name: "Laptop", price: 60000 },
  { name: "Mobile", price: 20000 },
  { name: "Tablet", price: 30000 }
];

products.sort(function(a,b){
return (a.price-b.price);
})

console.log(products);
