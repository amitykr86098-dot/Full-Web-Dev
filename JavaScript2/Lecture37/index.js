// function outer(){
//     let a = 5;
//     function inner(){
//         console.log(a);        
//         let  a = 7;
//     }
//     inner();
// }
// outer();
// function outer(){
//     var a = 5;
//     function inner(){
//         console.log(a);        
//         var  a = 7;
//     }
//     inner();
// }
// outer();

// function outer(){
//     const a = 5;
//     function inner(){
//         console.log(a);        
//         var  a = 7;
//     }
//     inner();
// }
// outer();

function outer(){
    let count = 0;
    function counter(){
        count = count + 1;
        console.log(count);        
    }
    return counter;
}

const counter1 = outer();
const counter2 = outer();
counter1();
counter2();