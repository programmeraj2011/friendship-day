/* =====================================================
      FRIENDSHIP DAY WEBSITE
      SCRIPT.JS - PART 1
=====================================================*/

/* --------------------------
   Loader
--------------------------- */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 600);

    }, 1500);

});


/* --------------------------
   Quote Slider
--------------------------- */

const quotes = [

"Friendship is the purest form of love. ❤️",

"A real friend walks in when everyone else walks away.",

"True friends are never apart, maybe in distance but never in heart.",

"Life is better with genuine friends.",

"Every friendship starts with a smile.",

"A friend is someone who understands your past, believes in your future and accepts you today.",

"Friendship makes every memory more beautiful.",

"Happy Friendship Day! 💙"

];

let quoteIndex = 0;

const quote = document.getElementById("quote");

function changeQuote(){

    if(!quote) return;

    quote.style.opacity = "0";

    setTimeout(()=>{

        quoteIndex++;

        if(quoteIndex>=quotes.length){

            quoteIndex=0;

        }

        quote.innerHTML=quotes[quoteIndex];

        quote.style.opacity="1";

    },400);

}

setInterval(changeQuote,4000);


/* --------------------------
   Floating Hearts
--------------------------- */

const heartContainer = document.getElementById("hearts");

function createHeart(){

    if(!heartContainer) return;

    const heart=document.createElement("span");

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(18+Math.random()*25)+"px";

    heart.style.animationDuration=(4+Math.random()*4)+"s";

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,350);


/* --------------------------
   Smooth Scroll
--------------------------- */

document.querySelectorAll("nav a").forEach(link=>{

    link.addEventListener("click",(e)=>{

        e.preventDefault();

        const target=document.querySelector(

            link.getAttribute("href")

        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/* --------------------------
   Scroll Reveal
--------------------------- */

const revealObserver=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.2
});

document.querySelectorAll("section").forEach(sec=>{

    revealObserver.observe(sec);

});


/* --------------------------
   Navbar Background
--------------------------- */

window.addEventListener("scroll",()=>{

    const nav=document.querySelector("nav");

    if(window.scrollY>80){

        nav.style.background="rgba(5,8,22,.85)";

    }

    else{

        nav.style.background="rgba(255,255,255,.08)";

    }

});


/* --------------------------
   Music Button
--------------------------- */

let playing=false;

const musicBtn=document.getElementById("musicBtn");

const bgMusic=document.getElementById("bgMusic");

if(musicBtn){

musicBtn.addEventListener("click",()=>{

playing=!playing;

if(playing){

musicBtn.innerHTML="⏸️";

if(bgMusic){

bgMusic.play();

}

}

else{

musicBtn.innerHTML="🎵";

if(bgMusic){

bgMusic.pause();

}

}

});

}


/* --------------------------
   Surprise Button
--------------------------- */

const surprise=document.getElementById("surpriseBtn");

if(surprise){

surprise.onclick=()=>{

alert(

"🎉 Happy Friendship Day!\n\nMay our friendship always stay strong. ❤️"

);

};

}


/* --------------------------
   Typing Effect Helper
--------------------------- */

function typeWriter(element,text,speed=35){

let i=0;

element.innerHTML="";

function typing(){

if(i<text.length){

element.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,speed);

}

}

typing();

}

/* =====================================================
      END OF PART 1
=====================================================*/
/* =====================================================
      SCRIPT.JS - PART 2
=====================================================*/

/* --------------------------
      ENVELOPE
--------------------------- */

const envelope = document.getElementById("envelope");
const typingText = document.getElementById("typingText");

const message = `Dear Friend,

Thank you for always being there.

Thank you for every smile,
every memory,
every laugh
and every beautiful moment.

No matter what happens in life,
our friendship will always remain special.

Happy Friendship Day! ❤️

— Aditya`;

let opened = false;

if (envelope) {

    envelope.addEventListener("click", () => {

        envelope.classList.toggle("open");

        if (!opened) {

            opened = true;

            typeWriter(
                typingText,
                message,
                28
            );

        }

    });

}

/* --------------------------
      LIGHTBOX
--------------------------- */

const galleryImages = document.querySelectorAll(".gallery img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeLightbox");

const nextBtn = document.getElementById("nextImage");

const prevBtn = document.getElementById("prevImage");

let currentImage = 0;

function showImage(index){

    if(!galleryImages.length) return;

    currentImage=index;

    lightboxImage.src=

    galleryImages[currentImage].src;

}

galleryImages.forEach((img,index)=>{

img.addEventListener("click",()=>{

lightbox.classList.add("active");

showImage(index);

});

});

if(closeBtn){

closeBtn.onclick=()=>{

lightbox.classList.remove("active");

};

}

if(nextBtn){

nextBtn.onclick=()=>{

currentImage++;

if(currentImage>=galleryImages.length){

currentImage=0;

}

showImage(currentImage);

};

}

if(prevBtn){

prevBtn.onclick=()=>{

currentImage--;

if(currentImage<0){

currentImage=

galleryImages.length-1;

}

showImage(currentImage);

};

}

/* --------------------------
      Keyboard
--------------------------- */

document.addEventListener("keydown",(e)=>{

if(!lightbox.classList.contains("active"))

return;

if(e.key==="Escape"){

lightbox.classList.remove("active");

}

if(e.key==="ArrowRight"){

nextBtn.click();

}

if(e.key==="ArrowLeft"){

prevBtn.click();

}

});

/* --------------------------
      Click Outside
--------------------------- */

if(lightbox){

lightbox.onclick=(e)=>{

if(e.target===lightbox){

lightbox.classList.remove("active");

}

};

}

/* =====================================================
      END OF PART 2
=====================================================*/

/* =====================================================
      SCRIPT.JS - PART 3
=====================================================*/

/* --------------------------
      Contact Form
--------------------------- */

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

const name=form.querySelector("input").value.trim();

const msg=form.querySelector("textarea").value.trim();

if(name==="" || msg===""){

alert("⚠️ Please fill all required fields.");

return;

}

alert("❤️ Thank you, "+name+"!\n\nYour Friendship Day message has been sent.");

form.reset();

});

}

/* --------------------------
      Back To Top Button
--------------------------- */

const topBtn=document.createElement("button");

topBtn.id="topBtn";

topBtn.innerHTML="⬆";

document.body.appendChild(topBtn);

Object.assign(topBtn.style,{

position:"fixed",

right:"25px",

bottom:"105px",

width:"55px",

height:"55px",

borderRadius:"50%",

border:"none",

background:"#ff4fa7",

color:"#fff",

fontSize:"22px",

cursor:"pointer",

display:"none",

zIndex:"99999",

boxShadow:"0 10px 25px rgba(0,0,0,.3)"

});

window.addEventListener("scroll",()=>{

if(window.scrollY>350){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

/* --------------------------
      Scroll Progress
--------------------------- */

const progress=document.createElement("div");

progress.id="progressBar";

document.body.appendChild(progress);

Object.assign(progress.style,{

position:"fixed",

left:"0",

top:"0",

height:"5px",

width:"0%",

background:"linear-gradient(90deg,#ff4fa7,#48c6ff)",

zIndex:"999999"

});

window.addEventListener("scroll",()=>{

const total=

document.documentElement.scrollHeight-

window.innerHeight;

const current=

(window.scrollY/total)*100;

progress.style.width=current+"%";

});

/* --------------------------
      Mouse Glow
--------------------------- */

const cursor=document.createElement("div");

cursor.id="cursorGlow";

document.body.appendChild(cursor);

Object.assign(cursor.style,{

position:"fixed",

width:"22px",

height:"22px",

borderRadius:"50%",

background:"rgba(255,79,167,.4)",

pointerEvents:"none",

transform:"translate(-50%,-50%)",

zIndex:"999999",

backdropFilter:"blur(2px)",

boxShadow:"0 0 30px #ff4fa7"

});

window.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});

/* --------------------------
      Heart Trail
--------------------------- */

window.addEventListener("mousemove",(e)=>{

if(Math.random()>0.88){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=e.clientX+"px";

heart.style.top=e.clientY+"px";

heart.style.pointerEvents="none";

heart.style.fontSize=(10+Math.random()*15)+"px";

heart.style.zIndex="99999";

heart.style.transition="all 2s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.opacity="0";

heart.style.transform="translateY(-80px) scale(.5)";

},20);

setTimeout(()=>{

heart.remove();

},2000);

}

});

/* --------------------------
      Surprise Animation
--------------------------- */

const surpriseBtn=document.getElementById("surpriseBtn");

if(surpriseBtn){

surpriseBtn.addEventListener("click",()=>{

for(let i=0;i<40;i++){

const emoji=document.createElement("div");

emoji.innerHTML="🎉";

emoji.style.position="fixed";

emoji.style.left=Math.random()*100+"vw";

emoji.style.top="100vh";

emoji.style.fontSize=(20+Math.random()*20)+"px";

emoji.style.pointerEvents="none";

emoji.style.transition="all 3s ease-out";

emoji.style.zIndex="99999";

document.body.appendChild(emoji);

setTimeout(()=>{

emoji.style.top="-100px";

emoji.style.transform="rotate(720deg)";

emoji.style.opacity="0";

},20);

setTimeout(()=>{

emoji.remove();

},3200);

}

});

}

/* --------------------------
      Hero Fade
--------------------------- */

const hero=document.querySelector(".hero-content");

window.addEventListener("scroll",()=>{

if(hero){

hero.style.opacity=

1-window.scrollY/500;

}

});

/* --------------------------
      Console Message
--------------------------- */

console.log(

"%c💙 Happy Friendship Day! 💙",

"font-size:20px;color:#ff4fa7;font-weight:bold;"

);

/* =====================================================
      END OF PART 3
=====================================================*/