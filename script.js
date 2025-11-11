document.getElementById("registerForm").addEventListener("submit",function(e){
e.preventDefault()
let name=document.getElementById("regName").value.trim()
let email=document.getElementById("regEmail").value.trim()
let pass=document.getElementById("regPass").value.trim()
if(!name||!email||!pass){document.getElementById("regMsg").innerText="All fields required"}
else if(!email.includes("@")){document.getElementById("regMsg").innerText="Invalid email"}
else if(pass.length<6){document.getElementById("regMsg").innerText="Password too short"}
else{document.getElementById("regMsg").innerText="Registration successful"} 
})
document.getElementById("loginForm").addEventListener("submit",function(e){
e.preventDefault()
let email=document.getElementById("loginEmail").value.trim()
let pass=document.getElementById("loginPass").value.trim()
if(!email||!pass){document.getElementById("loginMsg").innerText="All fields required"}
else if(!email.includes("@")){document.getElementById("loginMsg").innerText="Invalid email"}
else if(pass.length<6){document.getElementById("loginMsg").innerText="Password too short"}
else{document.getElementById("loginMsg").innerText="Login successful"}
})
