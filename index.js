// *login button functionality 
document.getElementById("login_button")
.addEventListener("click",(e)=>{
e.preventDefault()
const mobileNumber=18177438660;
const pinNumber=1234;
const mobileNumberValue=document.getElementById("mobile_id").value;
const mobileNumberValueConverted=parseInt(mobileNumberValue)

const pinNumberValue=document.getElementById("digit_id").value;
const pinNumberValueConverted=parseInt(pinNumberValue)
let button=document.getElementById("login_button")
if(mobileNumber===mobileNumberValueConverted&&pinNumber===pinNumberValueConverted){
 alert("Welcome palash")
 document.location.href='./home.html'
}else{
console.log("invalid credentials");
alert("Invalid pin")
}
})