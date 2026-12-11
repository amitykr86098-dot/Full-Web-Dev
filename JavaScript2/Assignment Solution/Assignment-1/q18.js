// 18. Age Category 
// Take a person’s age. 
// Display: 
// 0–12   
// → Child 
// 13–19  → Teenager 
// 20–59  → Adult 
// 60+    
// → Senior Citizen 

let age = 60;

if(age < 0){
    console.log("Invalid age");
}else if(age <= 12){
    console.log("child");
    
}else if(age <= 19){
    console.log(" Teenager ");
    
}else if(age <= 59){
    console.log("Adult");
    
}else{
console.log("Senier citizen");

}