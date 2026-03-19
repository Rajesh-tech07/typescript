function addNumbers (a:number, b:number): number
{
    return a+b;
}
 console.log(addNumbers(5,6));

 //Named fucnton with rest parameters

 function addNumber(...num:number[]):number 
 {let sum :number = 0;
    for(let i : number =0; i<num.length;i++ )
        {
            
            sum+=num[i];
        }

        return sum;

 }

 console.log(addNumber(5,5,4,5));

 //function with rest parameter - withh optional apramtere

 function empDetails( id:number, name:String, emailid?:String):void // last emaild id option - becauser of ? in 
 {
  console.log(id);
    console.log(name);

        if(emailid!=="undefined")
            {
    console.log(emailid);// return undefined if not passed on calling
            }
 }

 empDetails(10, "Rajesh");
 console.log("===================");

empDetails(10, "Rajesh","rajesh.r@krds.com");


//function with default paramter
function priceCal(price:number, rate :number= 0.1):void
{
    let discount = price *rate;
    console.log(discount);
}

priceCal(400,0.05);
 console.log("===================");

//when rate is not provided it will take 0.1 assgined in paramter
priceCal(1000);