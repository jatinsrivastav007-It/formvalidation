const form = document.getElementById("form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");

const toggle = document.getElementById("toggle");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");



nameInput.addEventListener("input", () => {
if(nameInput.value.length < 3){
document.getElementById("nameError").innerText="Name must be 3+ characters";
}else{
document.getElementById("nameError").innerText="";
}
});



emailInput.addEventListener("input", () => {
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(emailInput.value)){
document.getElementById("emailError").innerText="Invalid email";
}else{
document.getElementById("emailError").innerText="";
}
});



phoneInput.addEventListener("input", () => {

const phonePattern=/^[0-9]{10}$/;

if(!phonePattern.test(phoneInput.value)){
document.getElementById("phoneError").innerText="Phone must be 10 digits";
}else{
document.getElementById("phoneError").innerText="";
}
});



passwordInput.addEventListener("input", () => {

let password=passwordInput.value;
let strength=0;

if(password.length>6) strength++;
if(/[A-Z]/.test(password)) strength++;
if(/[0-9]/.test(password)) strength++;
if(/[^A-Za-z0-9]/.test(password)) strength++;

const widths=["0%","25%","50%","75%","100%"];
const texts=["","Weak","Medium","Strong","Very Strong"];
const colors=["red","red","orange","blue","green"];

strengthBar.style.width=widths[strength];
strengthBar.style.background=colors[strength];
strengthText.innerText=texts[strength];

});



toggle.addEventListener("click",()=>{

if(passwordInput.type==="password"){
passwordInput.type="text";
toggle.innerText="Hide";
}else{
passwordInput.type="password";
toggle.innerText="Show";
}

});



form.addEventListener("submit",(e)=>{

e.preventDefault();

const submission={
name:nameInput.value,
email:emailInput.value,
phone:phoneInput.value
};

let submissions=JSON.parse(localStorage.getItem("submissions")) || [];

submissions.push(submission);

localStorage.setItem("submissions",JSON.stringify(submissions));

alert("Registered Successfully");

form.reset();
strengthBar.style.width="0%";
strengthText.innerText="";

});