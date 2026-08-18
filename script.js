// =========================
// Hire Me Button
// =========================

function hireMe() {

    alert("Thank you for visiting my portfolio! 😊\n\nYou can contact me through Email or GitHub.");

}

// =========================
// Typing Effect
// =========================

const typing = document.getElementById("typing");

const words = [

    "MCA Student",

    "Web Developer",

    "UI/UX Designer",

    "Python Programmer"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex);

        charIndex++;

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();


// =========================
// Scroll Progress Bar
// =========================

window.onscroll = function () {

    progressBar();

    topButton();

};

function progressBar() {

    let scrollTop = document.documentElement.scrollTop;

    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let progress = (scrollTop / height) * 100;

    document.getElementById("progressBar").style.width = progress + "%";

}

// =========================
// Scroll Top Button
// =========================

const topBtn = document.getElementById("topBtn");

function topButton() {

    if (document.documentElement.scrollTop > 250) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

}

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// =========================
// Fade Animation
// =========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll("section").forEach((section) => {

    section.classList.add("hidden");

    observer.observe(section);

});

// =========================
// Active Navbar
// =========================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =========================
// Project Card Animation
// =========================

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        let x = e.offsetX;

        let y = e.offsetY;

        card.style.background =

        `radial-gradient(circle at ${x}px ${y}px,

        rgba(16,185,129,.35),

        #1E293B)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "#1E293B";

    });

});

// =========================
// Welcome Message
// =========================

window.onload = function () {

    console.log("Portfolio Loaded Successfully.");

};
const themeBtn=document.getElementById("theme-toggle");

themeBtn.onclick=function(){

document.body.classList.toggle("light-theme");

if(document.body.classList.contains("light-theme")){

themeBtn.innerHTML='<i class="fas fa-sun"></i>';

}
else{

themeBtn.innerHTML='<i class="fas fa-moon"></i>';

}

}
const themeBtn=document.getElementById("theme-toggle");

themeBtn.onclick=function(){

document.body.classList.toggle("light-theme");

if(document.body.classList.contains("light-theme")){

themeBtn.innerHTML='<i class="fas fa-sun"></i>';

}
else{

themeBtn.innerHTML='<i class="fas fa-moon"></i>';

}

}
window.addEventListener("load",function(){

document.getElementById("loader").style.display="none";

});
const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});