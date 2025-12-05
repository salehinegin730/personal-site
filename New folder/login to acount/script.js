// const loginbtn= document.getElementById("loginbtn");
// const username=document.getElementById("username");
// const password=document.getElementById("passwors");

// const correctUsername = "admin";
//     const correctPassword = "12345";

// loginBtn.addEventListener("click", function () {
//       const username = usernameInput.value.trim();
//       const password = passwordInput.value;

//       const isLoggedIn = (username === correctUsername && password === correctPassword) ? true : false;

//       messageDiv.textContent = isLoggedIn ? "wellcome" : "wrong password";
//       messageDiv.className = isLoggedIn ? "success" : "error";

//       console.log(isLoggedIn ? "login successful" : "login unsuccessful");
//     });
//     debugger

// const username=document.querySelector("#username");
// const password=document.querySelector("#password");
// const msg=document.querySelector("#demo");

// function login (){
//    if (uname.value==="admin" && psw.value==="12345") {
//     msg.textContent=' welcome ${uname} !';
//    } else {
//     username.textContent='try Again'
//     msg.textContent='Try Again!'
//    }
// }
// 


const username = document.querySelector("#username");
const password = document.querySelector("#password");
const msg = document.querySelector("#demo");
const loginBtn = document.querySelector("#loginBtn");


function login() {
    const uname = username.value.trim();
    const psw = password.value;

    if (uname === "admin" && psw === "12345") {
        msg.textContent = `Welcome ${uname} ! 🎉`;
        msg.style.color = "green";
        
        document.getElementById("user").textContent = `Hi ${uname}`;
    } else {
        msg.textContent = "Try Again! ❌";
        msg.style.color = "red";
        
        password.value = "";
    }
}

loginBtn.addEventListener("click", function(e) {
    e.preventDefault(); 
    login();
});

password.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        e.preventDefault();
        login();
    }
});

    