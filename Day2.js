//Declaration
function myFun() {
  console.log("Hello");
}
myFun();

//Expression
sub = function (a, b) {
  return a-b;
};

console.log(sub(10,5));

//Arrow
sub =  (a,b) =>
{
   return a-b;
} 

console.log(sub(10,87));

sub = (a,b) => a+b;

console.log(sub(10,45));

// Array declaration

// let arr=new Array()

let arr = [10 , 2 , 78 , 15 , 26]
console.log(arr)

// for(let i=0;i<arr.length;i++)
// {
//   console.log(arr[i]);
// }


arr.push(100)
arr.pop()
arr.unshift(100)

for(const i of arr)
{
  console.log(i);
}
console.log("removal")
arr.shift()
for(const i of arr)
{
  console.log(i);
}
console.log("Splice")
arr.splice(10);
for(const i of arr)
{
  console.log(i);
}

let arr1 = [15 , 24 , 36]

let newArr = [...arr, 250 , ...arr1]
console.log(newArr)

arr.forEach((v,i,a) => {
  console.log(v,i,a);
});

let newArr2 = arr.map(val => val%2===0)
console.log(newArr2)

let newArr3 =arr.filter(val => val%2===0);
console.log(newArr3)