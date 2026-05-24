var typed = new Typed("#typed-name", {
  strings: ["MARBA'S GIFTORA BOUTIQUE"],
  typeSpeed: 100,
  backSpeed: 50,
  loop: true
});
var SS = new Typed("#SS-name", {
  strings: ["UNIQUE GIFTS 🎁🎁 Elegant Style 😎😎 Beautiful Memories ✨✨"],
  typeSpeed: 100,
  backSpeed: 50,
  loop: true
});

const slides = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slide").length;
let index = 0;
function autoSlide(){
    index++;
    if(index >= totalSlides){
        index = 0;
    }
    slides.style.transform = `translateX(-${index * 100}%)`;
}
setInterval(autoSlide, 3000);


const cards = document.querySelectorAll(".category-card");
cards.forEach((card)=>{
    card.addEventListener("click",()=>{
        const targetId = card.getAttribute("data-target");
        const targetSection = document.getElementById(targetId);
        if(targetSection){
            targetSection.scrollIntoView({
                behavior:"smooth"
            });
        }
    });
});

/* =========================
   VIEW BUTTON
========================= */
const viewBtn = document.querySelector(".view-btn");
viewBtn.addEventListener("click",()=>{
    document.getElementById("hijab-grid").scrollIntoView({
        behavior:"smooth"
    });
});

/* =========================
   ORDER BUTTON
========================= */
const hamperButtons = document.querySelectorAll(".price-row button");
hamperButtons.forEach((button)=>{
    button.addEventListener("click",()=>{
        alert("Hamper added successfully!");
    });
});

/* =========================
   BOOK BUTTON
========================= */
const mehendiButtons =
document.querySelectorAll(".mehendi-content button");
mehendiButtons.forEach((button)=>{
    button.addEventListener("click",()=>{
        alert("Booking request submitted!");
    });
});