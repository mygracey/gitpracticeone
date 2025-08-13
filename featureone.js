let username=document.getElementById("username")
let email=document.getElementById("email")
let password=document.getElementById("password")
let cpassword=document.getElementById("cpassword")
let button=document.getElementById("btn-register")
let message=document.getElementById("msg")

button.addEventListener("click",function(){
    if(username.value=="" || email.value=="" || password.value=="" || cpassword.value==""){
        message.innerHTML="please fill all fields"
        setTimeout(()=>{
            window.location.reload(true)
        },3000)
    }
    else if(password.value==cpassword.value){
        message.innerHTML="Hi " + username.value + " your account has been successfully registered."
        setTimeout(()=>{
            window.location.reload(true)
        },3000)
    }
    else{
        message.innerHTML=" Sorry, your passwords don't match!"
        setTimeout(()=>{
            window.location.reload(true)
        },3000)
    }
})