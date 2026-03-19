let num : number[]= [1,2,3,4,5];

console.log(num.length);

//push
num.push(6,7);
console.log(num);

//popup

num.pop();
console.log(num);
//shift
num.shift();
console.log(num);

//unshift 
num.unshift(10,11);

console.log(num);

let fruits :String[]=["Apple", "Banana", "Oranges"];

for( let i in fruits)
    {
        console.log(fruits[i]);
    }

    //for each 
    fruits.forEach(function(element, index)
    {
        console.log(`index : ${index} ` ,  `elememnt : ${element}`);
    })