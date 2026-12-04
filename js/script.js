/*=========================================================
                JEWEL GEORGE PORTFOLIO
                    SCRIPT.JS
=========================================================*/

/*=========================================
LOADER
=========================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 1000);

});

/*=========================================
SCROLL PROGRESS BAR
=========================================*/

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});

/*=========================================
CUSTOM CURSOR
=========================================*/

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

/*=========================================
CURSOR HOVER EFFECT
=========================================*/

const hoverItems = document.querySelectorAll(

"a, button, .project-card, .tech-card, .glass-card"

);

hoverItems.forEach(item => {

    item.addEventListener("mouseenter", () => {

        cursor.style.width = "45px";
        cursor.style.height = "45px";

        cursor.style.background =
            "rgba(56,189,248,.15)";

    });

    item.addEventListener("mouseleave", () => {

        cursor.style.width = "18px";
        cursor.style.height = "18px";

        cursor.style.background = "transparent";

    });

});

/*=========================================
SCROLL REVEAL
=========================================*/

const revealItems = document.querySelectorAll(

".stat,.tech-card,.project-card,.glass-card,.timeline-item,.skill-card,.faq-card,.social-card"

);

const reveal = () => {

    revealItems.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < window.innerHeight - 120) {

            item.classList.add("show");

        }

    });

};

window.addEventListener("scroll", reveal);

reveal();

/*=========================================
MOBILE MENU
=========================================*/

const menu = document.querySelector(".menu");

const navLinks = document.querySelector("nav ul");

if(menu){

menu.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}

/*=========================================
CLOSE MOBILE MENU
=========================================*/

document.querySelectorAll("nav ul a").forEach(link=>{

link.addEventListener("click",()=>{

navLinks.classList.remove("active");

});

});

/*=========================================
NAVBAR SHADOW
=========================================*/

const navbar = document.querySelector("nav");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

navbar.style.background="rgba(5,8,22,.82)";

navbar.style.backdropFilter="blur(30px)";

navbar.style.boxShadow="0 15px 40px rgba(0,0,0,.35)";

}

else{

navbar.style.background="rgba(255,255,255,.04)";

navbar.style.boxShadow="none";

}

});

/*=========================================
ACTIVE NAVIGATION
=========================================*/

const sections=document.querySelectorAll("section");

const navItems=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

if(current){

link.classList.remove("active");

if(link.getAttribute("href").includes(current)){

link.classList.add("active");

}

}

});

});

/*=========================================
SMOOTH BUTTON EFFECT
=========================================*/

document.querySelectorAll(".primary-btn").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-6px) scale(1.02)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0) scale(1)";

});

});

/*=========================================
FLOATING CARDS
=========================================*/

const cards=document.querySelectorAll(

".project-card,.tech-card,.skill-card"

);

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateX=(y-rect.height/2)/18;

const rotateY=(rect.width/2-x)/18;

card.style.transform=

`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform=

"perspective(1000px) rotateX(0) rotateY(0)";

});

});

/*=========================================
BUTTON RIPPLE
=========================================*/

document.querySelectorAll(".primary-btn").forEach(button=>{

button.addEventListener("click",(e)=>{

const circle=document.createElement("span");

const diameter=Math.max(

button.clientWidth,

button.clientHeight

);

circle.style.width=diameter+"px";

circle.style.height=diameter+"px";

circle.style.position="absolute";

circle.style.borderRadius="50%";

circle.style.background="rgba(255,255,255,.3)";

circle.style.left=

e.offsetX-diameter/2+"px";

circle.style.top=

e.offsetY-diameter/2+"px";

circle.style.pointerEvents="none";

circle.style.transform="scale(0)";

circle.style.transition=".6s";

button.appendChild(circle);

setTimeout(()=>{

circle.style.transform="scale(4)";
circle.style.opacity="0";

},10);

setTimeout(()=>{

circle.remove();

},650);

});

});

/*=========================================
BACK TO TOP BUTTON
=========================================*/

const topButton=document.createElement("button");

topButton.innerHTML="↑";

topButton.className="top-btn";

document.body.appendChild(topButton);

topButton.style.position="fixed";
topButton.style.right="30px";
topButton.style.bottom="30px";
topButton.style.width="55px";
topButton.style.height="55px";
topButton.style.borderRadius="50%";
topButton.style.border="none";
topButton.style.display="none";
topButton.style.cursor="pointer";
topButton.style.background="linear-gradient(135deg,#38bdf8,#8b5cf6)";
topButton.style.color="#fff";
topButton.style.fontSize="20px";
topButton.style.zIndex="9999";

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topButton.style.display="block";

}else{

topButton.style.display="none";

}

});

topButton.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/*=========================================
END
=========================================*/

console.log(

"%cJewel George Portfolio Loaded",

"color:#38bdf8;font-size:18px;font-weight:bold;"

);
