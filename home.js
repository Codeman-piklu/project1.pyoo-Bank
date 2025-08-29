const transectionData=[]
//^ function to get input values with (parseInt)
const getInputValueNumbers=(id)=>{
const inputFeild =document.getElementById(id)
const inputFeildValue=inputFeild.value;
const InputFeildValueNumbers=parseInt(inputFeildValue);

return(InputFeildValueNumbers);
}
// ^function to get input value 

const getInputValue=(id)=>{
    const inputFeild=document.getElementById(id)
    const inputFeildValue=inputFeild.value;

    return inputFeildValue;
} 

//^funtions to get innertext

const getInnerText=(id)=>{
    const element=document.getElementById(id);
    const elementInnerText=element.innerText;
    const elementInnerTextNumber=parseInt(elementInnerText)
    return elementInnerTextNumber
}

//^funtions to set innertext
const setInnerText=(value)=>{
const availableBalance=document.getElementById("avilable_balance")
 return availableBalance.innerText=value;
}

// ^function to handle toggole 
const handleToggle=(id)=>{
const forms=document.getElementsByClassName("form")
for( let form of forms){
    form.style.display="none"
    document.getElementById(id).style.display="block"
}

}


//^ color toggole reuseable funtion 
const borderColorToggle=(id)=>{
const formsbtn=document.getElementsByClassName("form_btn")
for(const btn of formsbtn){
btn.classList.remove("border-[#0874f2]","bg-[#0874f20d]")
btn.classList.add("border-[#08080833]")
}
document.getElementById(id).classList.remove("border-[#08080833]")

document.getElementById(id).classList.add("border-[#0874f2]","bg-[#0874f20d]")

}
//^ transectionData reuseable funtion 







                  //* add money section js 

   document.getElementById("add_money_btn").addEventListener
   ("click",(e)=>{
e.preventDefault();
 const validPinNumber=1234;

const bank=getInputValue("bank");
const accountNumber=getInputValue("account_number");

const amount=getInputValueNumbers("amount_to_add")
if(amount<=0){
    alert("invalid amount")
    return;
}
const pinNumber=getInputValueNumbers("pin_number")


const AvailableBalance=getInnerText("avilable_balance");

        //! validation

if(accountNumber.length<11){
    alert("Invalid account Number")
    return;
}
if(pinNumber !== validPinNumber){
    alert("Please Provide the valid pin number")
    return;
}
            //  ! adding new balance 
const totalNewAvailableBalance= AvailableBalance + amount;

// document.getElementById("avilable_balance").innerText=totalNewAvailableBalance; 
// etar jaigai bosalam eta

setInnerText(totalNewAvailableBalance)

const data={
    name:"Add Money",
    Date:new Date().toLocaleTimeString()
}
transectionData.push(data)

   }) 

                     // *cashout section js 


document.getElementById("withdraw_money_btn").addEventListener("click", (e)=>{
    e.preventDefault();
    const withdrawValidPin = 1234;

    const agentNumber = getInputValue("agent_number")

    const withdrawAmount=getInputValueNumbers("amount_to_withdraw");





    const withdrawPinNumber = getInputValueNumbers("pin_number_withdraw")

    if(withdrawPinNumber !== withdrawValidPin){
        alert("Please provide valid pin");
        return;
    }

    if(agentNumber.length < 11){
        alert("Please provide valid 11 digit account number");
        return;
    }

    const availableBalance =getInnerText("avilable_balance");


if(withdrawAmount<=0 ||withdrawAmount > availableBalance){
    alert("invalid amount")
    return;
}


    const totalNewAvailableBalance = availableBalance - withdrawAmount;

    setInnerText(totalNewAvailableBalance);

    const data={
    name:"CashOut",
    Date:new Date().toLocaleTimeString()
}
transectionData.push(data)
console.log(transectionData);
});
        //   *transection section js 
        document.getElementById("transection_button")
        .addEventListener("click",()=>{
            // console.log(transectionData);
const transectionContainer=document.getElementById("transection_container")
transectionContainer.innerText=""
for(const data of transectionData){
    const div=document.createElement("div")
    div.innerHTML=`
      <div class="bg-amber-100 p-4 rounded-2xl mt-4">
    <div class="flex gap-5 items-center">
        <div class="p-3 rounded-full border border-[#08080880] bg"><img src="./assets/wallet1.png" alt="">
        </div>
        <div>
            <h1 class="text-xl font-bold"> ${data.name}
             </h1>
            <p class="font-bold text-[#08080880]">${data.Date}  </p>
        </div>
    </div>
</div>
    `
    transectionContainer.appendChild(div)
}

        })


                          // ~  Toggleing feature

                        //  !add money 
document.getElementById("add_money").addEventListener("click",(e)=>{
    e.preventDefault;
      handleToggle("add_money_form")
borderColorToggle("add_money")

        })
                    // &Extra toggole
    // document.getElementById("add_money_form").style.display="block"
    // document.getElementById("cashout_money_form").style.display="none"
    // document.getElementById("tranfar_money_form").style.display="none"


                      // & extra toggole 

// document.getElementById("add_money").addEventListener("click",(e)=>{
//     e.preventDefault;
//     document.getElementById("add_money_form").classList.toggle("hidden")})

                      // ! cashout toggle 
document.getElementById("cashout_money").addEventListener("click", (e)=>{
e.preventDefault();
  const forms=document.getElementsByClassName("form")
      handleToggle("cashout_money_form")
borderColorToggle("cashout_money")
});

      // ! Transfar money 
 document.getElementById("transfar_button")
    .addEventListener("click",(e)=>{
    e.preventDefault ;
      handleToggle("tranfar_money_form")
      borderColorToggle("transfar_button")
    
                })


                // !get bonus 

document.getElementById("get_bonus_button").addEventListener("click",(e)=>{
    e.preventDefault
 handleToggle("get_bonus_money_form")
    borderColorToggle("get_bonus_button")

})
                   // !bill button 
document.getElementById("bill_Button").addEventListener("click",(e)=>{
    e.preventDefault
 handleToggle("pay_bill_money_form")
    borderColorToggle("bill_Button")

})                   
                   // !transection button 
document.getElementById("transection_button").addEventListener("click",(e)=>{
    e.preventDefault
 handleToggle("transactions_money_form")
    borderColorToggle("transection_button")

})                   



