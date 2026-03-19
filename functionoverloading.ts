// 1. function signature
//2. Implement a function 
// 3. Calling function

function details(id:number): String;
function details(name:String): String;

function details(info:number|String):String
{
    if(typeof info ==="number")
        {
            return `Id is ${info}`;
        }
    else
        {
                return `name is ${info}`;
        }
}

console.log(details(10));

// different parameter

function empdetails(id:number, name:String): String;
function empdetails(id: number, name:String, email:string): String;

function empdetails(id:number, name:String, email?:String):String
{
    if(typeof email !=="undefined")
        {
                return `Id is ${id} and name ${name} email is ${email}`;
        }
    else
        {
                return `Id is ${id} and name ${name} `;
        }
}

console.log(empdetails(10,"rajesh"));

