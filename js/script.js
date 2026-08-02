// =============================
// Smooth Scrolling
// =============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});

// =============================
// Sticky Navbar
// =============================

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        navbar.classList.add("sticky");

    }

    else{

        navbar.classList.remove("sticky");

    }

});

// =============================
// Active Navigation
// =============================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-150;

        const sectionHeight=section.clientHeight;

        if(window.scrollY>=sectionTop){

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

// =============================
// Scroll Reveal
// =============================

const revealItems=document.querySelectorAll(

".card,.feature-card,.gallery-item,.about,.contact,.section-title"

);

const reveal=()=>{

    revealItems.forEach(item=>{

        const top=item.getBoundingClientRect().top;

        if(top<window.innerHeight-100){

            item.classList.add("show");

        }

    });

};

window.addEventListener("scroll",reveal);

window.addEventListener("load",reveal);

// =============================
// Image Fade In
// =============================

const images=document.querySelectorAll("img");

images.forEach(image=>{

    image.onload=()=>{

        image.classList.add("loaded");

    };

});

// =============================
// Gallery Lightbox
// =============================

document.querySelectorAll(".gallery-item img").forEach(img=>{

    img.addEventListener("click",()=>{

        const lightbox=document.createElement("div");

        lightbox.className="lightbox";

        const image=document.createElement("img");

        image.src=img.src;

        lightbox.appendChild(image);

        document.body.appendChild(lightbox);

        lightbox.onclick=()=>{

            lightbox.remove();

        };

    });

});

// =============================
// Back To Top
// =============================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="flex";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// =============================
// WhatsApp Pulse
// =============================

const whatsapp=document.querySelector(".floating-wa");

setInterval(()=>{

    whatsapp.classList.toggle("pulse");

},1200);

// =============================
// Fade In Page
// =============================

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});