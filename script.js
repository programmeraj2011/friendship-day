// Loader

window.onload = () => {

setTimeout(() => {

document.getElementById("loader").style.display="none";

},2000);

}

// Quotes

const quotes=[

"Friendship is the purest form of love ❤️",

"A real friend walks in when others walk away.",

"Good friends make every moment unforgettable.",

"Friends are the family we choose ourselves.",

"Every friendship begins with a smile."

];

let i=0;

setInterval(()=>{

i++;

if(i>=quotes.length)i=0;

document.getElementById("quote").innerHTML=quotes[i];

},4000);

// Surprise

document.getElementById("surpriseBtn").onclick=()=>{

alert("🎉 Happy Friendship Day ❤️");

}

// Floating Hearts

const hearts=document.getElementById("hearts");

setInterval(()=>{

let heart=document.createElement("span");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-20px";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animation="float 6s linear";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

},400);

// Music Button

let playing=false;

document.getElementById("musicBtn").onclick=()=>{

playing=!playing;

if(playing){

document.getElementById("musicBtn").innerHTML="⏸️";

}else{

document.getElementById("musicBtn").innerHTML="🎵";

}

}
/* ==============================
        ENVELOPE
============================== */

const envelope=document.getElementById("envelope");

const typing=document.getElementById("typingText");

const text=`Thank you for being one of the most wonderful parts of my life.

Every laugh, every memory, every moment we've shared is something I'll always cherish.

No matter where life takes us, I hope our friendship stays just as strong.

Happy Friendship Day! 💙`;

let index=0;

let started=false;

function typeLetter(){

if(index<text.length){

typing.innerHTML+=text.charAt(index);

index++;

setTimeout(typeLetter,35);

}

}

envelope.addEventListener("click",()=>{

envelope.classList.toggle("open");

if(!started){

started=true;

typeLetter();

}

});
/* ==========================
      LIGHTBOX
========================== */

const galleryImages=document.querySelectorAll(".gallery img");

const lightbox=document.getElementById("lightbox");

const lightboxImage=document.getElementById("lightboxImage");

const closeLightbox=document.getElementById("closeLightbox");

const nextImage=document.getElementById("nextImage");

const prevImage=document.getElementById("prevImage");

let current=0;

galleryImages.forEach((img,index)=>{

img.addEventListener("click",()=>{

current=index;

showImage();

lightbox.classList.add("active");

});

});

function showImage(){

lightboxImage.src=galleryImages[current].src;

}

closeLightbox.onclick=()=>{

lightbox.classList.remove("active");

}

nextImage.onclick=()=>{

current++;

if(current>=galleryImages.length)
current=0;

showImage();

}

prevImage.onclick=()=>{

current--;

if(current<0)
current=galleryImages.length-1;

showImage();

}

document.addEventListener("keydown",(e)=>{

if(!lightbox.classList.contains("active")) return;

if(e.key==="ArrowRight") nextImage.click();

if(e.key==="ArrowLeft") prevImage.click();

if(e.key==="Escape") closeLightbox.click();

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

closeLightbox.click();

}

});

