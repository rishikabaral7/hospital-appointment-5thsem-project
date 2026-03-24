//const burger = document.querySelector(".burger")
//const nav = document.querySelector(".nav")

//burger.addEventListener("click", ()=> {
   // burger.classList.toggle("active");
   // nav.classList.toggle("active");
    
//})
document.addEventListener("DOMContentLoaded", function() {
   const form = document.getElementById("bookingForm");
   const bookingMessage = document.getElementById("bookingMessage");
   const phoneInput = document.getElementById("phone");
   const errorMessage = document.createElement("span");
 
   form.addEventListener("submit", function(event) {
     event.preventDefault();
 
     const name = document.getElementById("name").value;
     const email = document.getElementById("email").value;
     const phone = phoneInput.value;
     const address = document.getElementById("address").value;
     const date = document.getElementById("date").value;
 
     //form validation
     errorMessage.className = "error";
     if (!/^\d{10}$/.test(phone)) {
       errorMessage.textContent = "Phone number must be 10 digits";
       phoneInput.insertAdjacentElement("afterend", errorMessage);
       return;
     } else {
       errorMessage.textContent = ""; 
     }
 
     setTimeout(function() {
       const message = "Booking has been made for " + name;
       bookingMessage.textContent = message;
       bookingMessage.style.display = "block"; 
     })
     setTimeout(function() {
       form.reset();
       bookingMessage.style.display = "none";
     }, 5000);
   }, 1000); 

});

burger = document.querySelector('.burger')
navbar = document.querySelector('.navbar')
nav = document.querySelector('.nav')


burger.addEventListener('click', ()=>{
  nav.classList.toggle('v-class');
  navbar.classList.toggle('h-nav');
  

})
