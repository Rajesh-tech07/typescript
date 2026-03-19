// var, let and const

// var - function scoped, can be redeclared and updated
function varExample() {
   if(true)
    {
        var mes = "hellow orld";
    }

    console.log(mes);// "hellow orld" - var is function scoped, so it is accessible outside the block
}



varExample();

// let - block scoped, cannot be redeclared but can be updated
function blockScoped() {
   
    if(true)
        {
            let mess1 = "HI";
            const mess2 = "HELLO";
            console.log(mess1); // "HI"
            console.log(mess2); // "HELLO"
        }

       /*  console.log(mess1); // Error: mess1 is not defined - let is block scoped, so it is not accessible outside the block
        console.log(mess2); // Error: mess2 is not defined - const is block scoped, so it is not accessible outside the block */
}

blockScoped();

let ages1 : number = 30;
// ages1 ="thorty";// Error: Type 'string' is not assignable to type 'number' - ages is declared as a number, so it cannot be assigned a string value

console.log(ages1);
