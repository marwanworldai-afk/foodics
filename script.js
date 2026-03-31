let pin = "";
let currentUser = "";

/* المستخدمين */
let users = {
"32147": "مروان",
"12345": "علي",
"33333": "رودينا"
};

/* عند الضغط على رقم */
function press(num){

if(pin.length < 5){
pin += num;
updateBoxes();
}

if(pin.length === 5){

/* 🔥 دخول المطبخ */
if(pin === "00000"){
window.location.href = "kitchen.html";
return;
}

/* 🔥 دخول الشيك */
if(pin === "99999"){
window.location.href = "check.html";
return;
}

/* 👤 المستخدم العادي */
if(users[pin]){

currentUser = users[pin];

/* حفظ اسم المستخدم */
localStorage.setItem("username", currentUser);

/* فتح الصفحة */
window.location.href = "dashboard.html";

}else{

wrongPin();

}

}

}

/* تحديث المربعات */
function updateBoxes(){

let boxes = document.querySelectorAll(".box");

boxes.forEach((box,index)=>{

if(index < pin.length){
box.style.background = "#333";
}else{
box.style.background = "white";
}

});

}

/* مسح الباسورد */
function clearPin(){

pin = "";
updateBoxes();

}

/* لو الباسورد غلط */
function wrongPin(){

let container = document.querySelector(".pin-boxes");

container.classList.add("shake");

setTimeout(()=>{

container.classList.remove("shake");
clearPin();

},400);

}