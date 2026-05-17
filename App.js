document.write("<h1> Task 1 </h1>");

var arr =[1,2,3,4];
var sum = 0;
for(var i=0;i<arr.length;i++){
    sum += arr[i];
}
document.write("Sum of the Number", sum +"<br>");

document.write("<h1> Task 2</h1>");
 var arr2 =[1,2,3,4];
 var sum2 =0;
 for(var i=0;i<arr2.length;i++){
    sum2 += arr2[i];
 }
 var average = sum2 / arr2.length;
 document.write("Average =", average +"<br>");

 document.write("<h1> Task 3 </h1>");

 var correctUsername ="Naveed Ali";
 var correctPassword ="1234";

 var username = prompt("Enter Your Name");
 var password = prompt("Enter Your Password");
 if(username === correctUsername && password ===  correctPassword){
    document.write("Login Successful");
 }else{
    document.write("Invalid Credentials" +"<br>")

 }

document.write("<h1> Task 4 </h1>");


var amount = parseFloat(prompt("Shoping Amount :"));
var discount =0;

if(amount>5000){
    discount = 0.20;
}else if(amount>2000){
    discount = 0.10;
}else{
    discount =0;
}
    var finalAmount = amount - (amount * discount);
document.write("Discount:", discount * 100 + "%");
document.write("final Amount:", finalAmount)