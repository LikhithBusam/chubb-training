//global scope
let companyName="Tech Solutions";

function display(){
    console.log(companyName);
  
}
display();
console.log(companyName);



//function scope

function displayEmployee(){
    let employeeName="likhith";
    console.log(employeeName);
}
displayEmployee();
console.log(employeeName);


//block scope

if(true){
    const bonus=10000;
    let salary=4000;
    console.log(salary);
    console.log(bonus);
}
console.log(salary);
