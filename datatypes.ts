/*Primitive Datatypes
1. Number
2. String
3. Boolean
4. Null
5. Undefined
6. Any
7. Union Type
8. Void*/

/* Non-Primitive Datatypes
1. Object
2. Array
3. Tuple
4. class
5. Interface
6. Enum
*/

// 1. Number - represents both integer and floating-point numbers
 let age :number = 30;
 let price :number = 25.99;

 console.log("Age : " + age); // we can use + operator to concatenate string and number
 console.log("Price:",price); // we can use , operator to print multiple values


 //2. String - represents a sequence of characters

 let firstname : String= "RAjesh";
 let lastname : String = 'ramu';

 let greeting : String =`Hello, ${firstname} ${lastname}`; // we can use template literals to embed expressions in strings

 console.log(greeting); // "Hello, RAjesh ramu"`

//3. Boolean - only true or false

let isStudent : boolean = true;
let isStudentPass :boolean = false;
console.log("Student result : ", isStudentPass);


//4. NUll and undefined - when values are absence

let isempty :null = null;
let isundefined: undefined = undefined;

console.log(isempty);
console.log(isundefined);

let prices:number;
console.log(prices);//retruns undefined as no value is declared


//5. Any Type - can reassign with any datatypes as its dynamically changes its datatypes.Here we don;='t use type safety using any 

let value :any = "Rajesh";
console.log(typeof(value), value);
value =100;
console.log(typeof(value), value);

value = true;

console.log(typeof(value), value);

// 6. Union type

let id : number |boolean|String ;

id= 3;

console.log(id);
id ="Rajesh";
console.log(id);

id = true;
console.log(id);

//7 void - used for functions that don't return anything


function sum():void 
{
    console.log("Welccome");
}

sum();

function add(a: number, b:number):void // it gives the value 
{
    console.log(a+b);
}

add(10,20);

//if the datatype of function is not void need to add return key type

function add2(a: number, b:number):number // it gives the value 
{
    return (a+b);
}

console.log("Result " , add2(10,20));
let result = add2(10,20);

