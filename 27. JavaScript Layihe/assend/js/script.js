document.addEventListener("DOMContentLoaded",()=>{
let users =JSON.parse(localStorage.getItem("users"))

let isLoginUser =users.find((user)=>user.isLogined==true)
let userbtn = document.querySelector(".username")
let registerbtn = document.querySelector(".register")
let loginbtn = document.querySelector(".login")
let logoutbtn = document.querySelector(".logout")

function UptadeStatus() {
    if(isLoginUser && isLoginUser.isLogined){
        userbtn.textContent = isLoginUser.usermane
        registerbtn.classList.add("d-none")
        loginbtn.classList.add("d-none")
        logoutbtn.classList.remove("d-none")
    }
    else{
        registerbtn.classList.remove("d-none")
        loginbtn.classList.remove("d-none")
        logoutbtn.classList.add("d-none")
    }
}
function Logout() {
    if(isLoginUser){
        isLoginUser.isLogined=false
        localStorage.setItem("users",JSON.stringify(users))
        UptadeStatus()
    }
}
logoutbtn.addEventListener("click",Logout)
UptadeStatus();
})