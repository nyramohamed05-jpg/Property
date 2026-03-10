let slider = document.getElementById("slider")
let position = 0
let cardWidth = 380
let totalCards = slider.children.length
let visibleCards = 3
let maxMove = (totalCards - visibleCards) * cardWidth
function next(){
if (Math.abs(position) < maxMove) {
position -= cardWidth
slider.style.transform = "translateX(" + position + "px)"
}
}
function prev(){
if (position < 0) {
position += cardWidth
slider.style.transform = "translateX(" + position + "px)"
}
}








let slider2 = document.getElementById("customerSlider2")

let move = 0
let card = 366

let total = slider2.children.length
let show = 3

let max = (total - show) * card

function next2(){

if(Math.abs(move) < max){

move -= card

slider2.style.transform =
"translateX(" + move + "px)"

}

}

function prev2(){

if(move < 0){

move += card

slider2.style.transform =
"translateX(" + move + "px)"

}

}











window.addEventListener("scroll", function(){
  let reveals = document.querySelectorAll(".reveal");

  reveals.forEach(function(el){
    let windowHeight = window.innerHeight;
    let elementTop = el.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100){
      el.classList.add("active");
    }
  });
});























let form = document.getElementById("contact-form");
let YourName = document.getElementById("YourName");
let phoneNumber = document.getElementById("phoneNumber");
let YourEmail = document.getElementById("YourEmail");
let massage = document.getElementById("massage");



function showInput(input) {
  let formControl = input.parentElement;
  
  formControl.className = "content-form";
}


function showError(input, massage) {
  let formControl = input.parentElement;
  formControl.className = "content-form-error";
  let span = formControl.querySelector("span");
  span.innerText = massage;
}


form.addEventListener("submit", function (e) {

  let isVaild =true
 
  if (YourName.value.trim() === "") {
    console.log("ok");
      isVaild =false
    showError(YourName, "Your Name is required");
      isVaild =false
  } else {
    showInput(YourName);
  }
  if (phoneNumber.value.trim() === "") {
    showError(phoneNumber, "phone is required");
          isVaild =false

  } else if (phoneNumber.value.trim().length !== 11) {
    showError(phoneNumber, "enter a vaild phone number with 11 number");
          isVaild =false

  } else {
    showInput(phoneNumber);
  }

  if (YourEmail.value.trim() === "") {
  
    showError(YourEmail, "Your Email is required");
          isVaild =false

  } else {
    showInput(YourEmail);
  }
  if (massage.value.trim() === "") {
  
    showError(massage, "massage is required");
          isVaild =false

  } else {
    showInput(massage);
  }
  if(isVaild ==false){
    e.preventDefault()
  }
});
