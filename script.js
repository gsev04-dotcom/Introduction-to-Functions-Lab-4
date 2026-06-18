function greet(name) {
return "Hello " + name;
}

console.log(greet("Gretle"));








function addNumbers(num1,num2) {

    return num1 + num2;
}

let result = addNumbers(12,15);
console.log(result);

    

let x = 10;
console.log(x);


function changeValue() {
let x = 19;
console.log (x);

}    
changeValue();



function outerfunction() {
    let count = 0;
    
      return function() {
        count = count + 4;
        console.log(count);

    };

return innerfunction;

}
 let myClosure = outerfunction();

 myClosure();
 myClosure();
 myClosure();
