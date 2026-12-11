let department="Finance";

switch(department){
    case "IT":
        console.log("Information Technology");
        break;
    case "HR":
        console.log("Human Resources");
        break;
    case "Finance":
        console.log("Finance Department")
        break;
    default:
        console.log("Invalid Department");
}
//

//in if-else no of iterations more in switch came to the correct case

//- if-else: Conditions are generally evaluated one by one until a match is found.
//- switch: The compiler can optimize case selection using a jump table, allowing it to jump directly to the matching case.