/*==================================================
HUT RI KE-81
SCRIPT.JS
PART 1
==================================================*/

/* ===============================
LOADING SCREEN
=============================== */

window.addEventListener("load", () => {

    const loading = document.getElementById("loading-screen");

    const progress = document.querySelector(".loading-progress");

    let percent = 0;

    const interval = setInterval(() => {

        percent += 2;

        progress.style.width = percent + "%";

        document.getElementById("loading-text").innerHTML =

        "Memuat Website " + percent + "%";

        if(percent >=100){

            clearInterval(interval);

            setTimeout(()=>{

                loading.classList.add("hide-loader");

            },500);

        }

    },25);

});

/* ===============================
NAVBAR
=============================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 80){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});

/* ===============================
BACK TO TOP
=============================== */

const backTop=document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        backTop.style.display="flex";

    }else{

        backTop.style.display="none";

    }

});

backTop.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/* ===============================
HAMBURGER MENU
=============================== */

const hamburger=document.querySelector(".hamburger");

const menu=document.querySelector(".nav-menu");

hamburger.addEventListener("click",()=>{

hamburger.classList.toggle("active");

menu.classList.toggle("active");

});

document.querySelectorAll(".nav-menu a").forEach(link=>{

link.addEventListener("click",()=>{

menu.classList.remove("active");

});

});

/* ===============================
SCROLL REVEAL
=============================== */

const reveals=document.querySelectorAll(".reveal");

window.addEventListener("scroll",()=>{

reveals.forEach(item=>{

const top=item.getBoundingClientRect().top;

const windowHeight=window.innerHeight;

if(top<windowHeight-120){

item.classList.add("active");

}

});

});

/* ===============================
PART 2 START
=============================== */
/* ==========================================
   MUSIC PLAYER
========================================== */

const bgMusic = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");
const equalizer = document.getElementById("equalizer");

let musicStarted = false;

/* ==========================================
   START MUSIC ON FIRST TOUCH
========================================== */

function startMusic(){

    if(musicStarted) return;

    musicStarted = true;

    bgMusic.play()
    .then(()=>{

        musicButton.innerHTML =
        '<i class="fa-solid fa-volume-high"></i> Musik';

        equalizer.style.display = "flex";

    })
    .catch(err=>{

        console.log(err);

    });

}

document.addEventListener("click",startMusic,{once:true});

document.addEventListener("touchstart",startMusic,{once:true});

/* ==========================================
   MUSIC BUTTON
========================================== */

musicButton.addEventListener("click",()=>{

    if(bgMusic.paused){

        bgMusic.play();

        musicButton.innerHTML =
        '<i class="fa-solid fa-volume-high"></i> Musik';

        equalizer.style.display="flex";

    }else{

        bgMusic.pause();

        musicButton.innerHTML =
        '<i class="fa-solid fa-volume-xmark"></i> Musik';

        equalizer.style.display="none";

    }

});

/* ==========================================
   MUSIC END
========================================== */

bgMusic.addEventListener("pause",()=>{

    equalizer.style.display="none";

});

bgMusic.addEventListener("play",()=>{

    equalizer.style.display="flex";

});

/* ==========================================
   FADE VOLUME
========================================== */

bgMusic.volume = 0.35;

/* ==========================================
   COUNTDOWN
========================================== */

const targetDate = new Date("August 17, 2026 00:00:00").getTime();

function updateCountdown(){

    const now = new Date().getTime();

    const distance = targetDate - now;

    if(distance < 0){

        return;

    }

    const days =
    Math.floor(distance/(1000*60*60*24));

    const hours =
    Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    const minutes =
    Math.floor((distance%(1000*60*60))/(1000*60));

    const seconds =
    Math.floor((distance%(1000*60))/1000);

    document.getElementById("days").innerHTML=days;
    document.getElementById("hours").innerHTML=hours;
    document.getElementById("minutes").innerHTML=minutes;
    document.getElementById("seconds").innerHTML=seconds;

}

setInterval(updateCountdown,1000);

updateCountdown();

/* ===============================
PART 3 START
=============================== */
/*==================================================
FAQ ACCORDION
==================================================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

    const question=item.querySelector(".faq-question");

    question.addEventListener("click",()=>{

        faqItems.forEach(other=>{

            if(other!==item){

                other.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});

/*==================================================
LIGHTBOX GALLERY
==================================================*/

const galleryImages=document.querySelectorAll(".gallery-grid img");

const lightbox=document.querySelector(".lightbox");

const lightboxImage=document.querySelector(".lightbox img");

const lightboxClose=document.querySelector(".lightbox-close");

galleryImages.forEach(img=>{

    img.addEventListener("click",()=>{

        lightbox.classList.add("active");

        lightboxImage.src=img.src;

    });

});

lightboxClose.addEventListener("click",()=>{

    lightbox.classList.remove("active");

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.classList.remove("active");

    }

});

/*==================================================
CURSOR GLOW
==================================================*/

const cursor=document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    if(cursor){

        cursor.style.left=e.clientX+"px";

        cursor.style.top=e.clientY+"px";

    }

});

/*==================================================
CONFETTI
==================================================*/

const canvas=document.getElementById("confetti");

if(canvas){

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

let particles=[];

for(let i=0;i<120;i++){

particles.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

r:Math.random()*6+3,

color:Math.random()>0.5?"#d6001c":"white",

speed:Math.random()*2+1

});

}

function drawConfetti(){

ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach(p=>{

ctx.beginPath();

ctx.arc(p.x,p.y,p.r,0,Math.PI*2);

ctx.fillStyle=p.color;

ctx.fill();

p.y+=p.speed;

if(p.y>canvas.height){

p.y=-20;

p.x=Math.random()*canvas.width;

}

});

requestAnimationFrame(drawConfetti);

}

drawConfetti();

}

/*==================================================
WINDOW RESIZE
==================================================*/

window.addEventListener("resize",()=>{

if(canvas){

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

}

});

/*==================================================
PART 4 START
==================================================*/
/*==================================================
STATISTIC COUNTER
==================================================*/

const counters = document.querySelectorAll(".stats-card h2");

const speed = 80;

function startCounter(){

    counters.forEach(counter=>{

        const target = Number(counter.innerText);

        let count = 0;

        const update = ()=>{

            const increment = Math.ceil(target / speed);

            count += increment;

            if(count >= target){

                counter.innerText = target;

            }else{

                counter.innerText = count;

                requestAnimationFrame(update);

            }

        }

        update();

    });

}

const statsSection=document.querySelector(".statistics");

let counterStarted=false;

window.addEventListener("scroll",()=>{

if(!statsSection) return;

const top=statsSection.getBoundingClientRect().top;

if(top<window.innerHeight-120 && !counterStarted){

counterStarted=true;

startCounter();

}

});

/*==================================================
3D CARD EFFECT
==================================================*/

const cards=document.querySelectorAll(

".competition-card,.glass-card,.committee-card,.prize-card,.stats-card"

);

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=((x/rect.width)-0.5)*14;

const rotateX=((y/rect.height)-0.5)*-14;

card.style.transform=

`perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-8px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="perspective(900px) rotateX(0) rotateY(0)";

});

});

/*==================================================
BUTTON RIPPLE
==================================================*/

document.querySelectorAll(".btn-red,.btn-white").forEach(button=>{

button.addEventListener("click",(e)=>{

const circle=document.createElement("span");

const diameter=Math.max(button.clientWidth,button.clientHeight);

const radius=diameter/2;

circle.style.width=circle.style.height=diameter+"px";

circle.style.left=e.offsetX-radius+"px";

circle.style.top=e.offsetY-radius+"px";

circle.classList.add("ripple");

const ripple=button.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

button.appendChild(circle);

});

});

/*==================================================
SMOOTH ACTIVE MENU
==================================================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(scrollY>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

/*==================================================
IMAGE LAZY EFFECT
==================================================*/

const images=document.querySelectorAll("img");

images.forEach(img=>{

img.classList.add("loading");

img.onload=()=>{

img.classList.remove("loading");

};

});

/*==================================================
PRELOADER TEXT
==================================================*/

const loadingText=document.getElementById("loading-text");

const loadingMessage=[

"Menyiapkan Website...",

"Memuat Data...",

"Menghubungkan Musik...",

"Menampilkan Galeri...",

"Selamat Datang..."

];

let loadingIndex=0;

if(loadingText){

setInterval(()=>{

loadingIndex++;

if(loadingIndex>=loadingMessage.length){

loadingIndex=0;

}

loadingText.innerHTML=loadingMessage[loadingIndex];

},900);

}

/*==================================================
PART 5 START
==================================================*/
/*==================================================
FINAL EFFECT
HUT RI KE-81
==================================================*/

/*====================================
SMOOTH SCROLL
====================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth",

block:"start"

});

}

});

});

/*====================================
SCROLL PROGRESS BAR
====================================*/

const progressBar=document.createElement("div");

progressBar.id="scrollProgress";

document.body.appendChild(progressBar);

window.addEventListener("scroll",()=>{

const totalHeight=document.body.scrollHeight-window.innerHeight;

const progress=(window.pageYOffset/totalHeight)*100;

progressBar.style.width=progress+"%";

});

/*====================================
DEVICE DETECT
====================================*/

const isMobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

if(isMobile){

console.log("Mobile Mode");

}else{

console.log("Desktop Mode");

}

/*====================================
RANDOM HERO TEXT EFFECT
====================================*/

const heroTitle=document.querySelector(".hero h1");

if(heroTitle){

heroTitle.style.opacity="0";

setTimeout(()=>{

heroTitle.style.transition="1.2s";

heroTitle.style.opacity="1";

},500);

}

/*====================================
SECTION FADE
====================================*/

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fade");

}

});

},{

threshold:.15

});

document.querySelectorAll("section").forEach(sec=>{

observer.observe(sec);

});

/*====================================
BUTTON HOVER SOUND
====================================*/

document.querySelectorAll(".btn-red,.btn-white").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-5px) scale(1.03)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="";

});

});

/*====================================
CONFETTI STOP
====================================*/

setTimeout(()=>{

const canvas=document.getElementById("confetti");

if(canvas){

canvas.style.opacity=".25";

}

},12000);

/*====================================
COPYRIGHT YEAR
====================================*/

const year=document.getElementById("year");

if(year){

year.innerHTML=new Date().getFullYear();

}

/*====================================
WELCOME MESSAGE
====================================*/

setTimeout(()=>{

console.log("%c🇮🇩 DIRGAHAYU REPUBLIK INDONESIA 🇮🇩",

"color:red;font-size:18px;font-weight:bold");

},1200);

/*====================================
PRELOAD IMAGE
====================================*/

const preloadImages=[

"assets/hero.jpg",

"assets/logo.png",

"assets/gallery/1.jpg",

"assets/gallery/2.jpg",

"assets/gallery/3.jpg",

"assets/gallery/4.jpg",

"assets/gallery/5.jpg",

"assets/gallery/6.jpg"

];

preloadImages.forEach(src=>{

const img=new Image();

img.src=src;

});

/*====================================
PAGE READY
====================================*/

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

/*====================================
THE END
====================================*/

console.log("===================================");

console.log(" HUT RI KE-81 WEBSITE ");

console.log(" Powered by HTML CSS JS ");

console.log(" Responsive Mobile ");

console.log("===================================");