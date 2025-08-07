// check if there's local storage color option
let mainColor = localStorage.getItem("color-option");
if(mainColor!==null){
    document.documentElement.style.setProperty("--main-color",mainColor);
    document.querySelectorAll(".colors li").forEach(e=>{
        if(mainColor===e.dataset.color){
            e.classList.add("active");
        }else{
            e.classList.remove("active");
        }
    });
}


let random;
let randomBG=localStorage.getItem("randomBG");
changOption();

function changOption() {
    if(randomBG==0){
        let num =localStorage.getItem("urlImg");
        document.querySelector(".landingPage").style.backgroundImage =`url("imgs/0`+num+`.jpg")`;
        let el = document.querySelector(".no");
        el.parentElement.querySelector(".active").classList.remove("active");
        el.classList.add("active");
    }else{
        random = setInterval(() => {
            let rNumber = Math.floor(Math.random()*5)+1;
            document.querySelector(".landingPage").style.backgroundImage =`url("imgs/0`+rNumber+`.jpg")`;
            localStorage.setItem("urlImg",rNumber);
            }, 10000);
    }
}
// showing setting var 
let setting = document.querySelector(".settingsIcon");
setting.addEventListener("click",() =>{
    if(setting.style.left === "0px"){
    setting.style.left = "200px";
    document.querySelector(".settings").style.left ="0px";
    setting.querySelector("i").classList.toggle("fa-spin");
    }else{
        setting.style.left = "0px";
        document.querySelector(".settings").style.left ="-200px";
        setting.querySelector("i").classList.remove("fa-spin");
    }
});
// changing website's main color
let colors = document.querySelectorAll(".colors ul li");
colors.forEach (li =>{
    li.addEventListener("click",(e) => {
        document.documentElement.style.setProperty('--main-color',e.target.dataset.color);
        localStorage.setItem("color-option",e.target.dataset.color);

        e.target.parentElement.querySelectorAll(".active").forEach(element =>{
            element.classList.remove("active");
        });
        
        e.target.classList.toggle("active");
    });
});

// changing random background 
let options = document.querySelectorAll(".background span");
options.forEach(op => {
    op.addEventListener("click",(el)=>{
        el.target.parentElement.querySelector(".active").classList.remove("active");
        el.target.classList.add("active");

        if(el.target.dataset.background==="yes"){
            randomBG = 1;
            localStorage.setItem("randomBG",randomBG);
            changOption();

        }else {
            clearInterval(random);
            randomBG =0;
            localStorage.setItem("randomBG",randomBG);
            changOption();
        }
    });
});

// changing navigation bullet 
let navOptions = document.querySelectorAll(".navigationB span");
let navLs = localStorage.getItem("navOption");
if(navLs!==null){
    navOptions.forEach(e=>{
        if(e.dataset.option===navLs){
            e.parentElement.querySelector(".active").classList.remove("active");
            e.classList.add("active");
            if(navLs==="yes"){
                document.querySelector(".navigation").style.display ="block";
            }else {
                document.querySelector(".navigation").style.display ="none";
            }
        }
    })
}
navOptions.forEach(op => {
    op.addEventListener("click",(el)=>{
        el.target.parentElement.querySelector(".active").classList.remove("active");
        el.target.classList.add("active");

        if(el.target.dataset.option==="yes"){
            document.querySelector(".navigation").style.display ="block";
            localStorage.setItem("navOption","yes");
        }else {
            document.querySelector(".navigation").style.display ="none";
            localStorage.setItem("navOption","no");
        }
    });
});

// skills scrolling 
let skills = document.querySelector(".skills");

window.onscroll = ()=> {
    let skillsOffsetTop = skills.offsetTop;
    let skillsOuterHeight = skills.offsetHeight;
    let windowHeight =  this.innerHeight;
    let windowScrollTop = this.pageYOffset;

    if(windowScrollTop>(skillsOffsetTop+skillsOuterHeight-windowHeight)){
        let allSkills = document.querySelectorAll(".skills .boxSkill span ");
        allSkills.forEach((e)=>{
            e.style.width=`${e.dataset.progress}%`;
            setInterval(()=>{
                if(!e.textContent){
                    let text = document.createTextNode(`${e.dataset.progress}%`);
                    e.appendChild(text);
                }
            },800)
        })
    }
}

// gallery popup 

let imgs = document.querySelectorAll(".gallery img ");
imgs.forEach((e)=>{
    e.addEventListener("click",()=>{
        let popup = document.createElement("div");
        popup.className="popup";

        let popupImg = document.createElement("div");
        popupImg.className = "popupImg";
        if(e.dataset.name!==null){
        let title = document.createElement("h2");
        title.textContent=e.dataset.name;
        popupImg.appendChild(title);
        }

        let img = document.createElement("img");
        img.src = e.src;
        popupImg.appendChild(img);

        let x = document.createElement("span");
        x.textContent = "x";
        x.className = "x";
        popupImg.appendChild(x);
        
        x.addEventListener("click",(x)=> {
            popup.remove();
        })
        popup.appendChild(popupImg);
        document.body.appendChild(popup);
    })
});

// navigation bullet
let allBullet = document.querySelectorAll(".navigation .bullet ");
scrollingTo(allBullet);
let allLinks = document.querySelectorAll(".links a ");
scrollingTo(allLinks);
allLinks.forEach(e=>{
    e.addEventListener("click",()=>{
        let list = document.querySelector(".header .links"); 
        if(list.classList.contains("block")){
        list.classList.remove("block");
        list.classList.add("none");
        }
    });
})

function scrollingTo(all) {
    all.forEach(e=>{
        e.addEventListener("click",(e)=>{
            e.preventDefault();
            document.querySelector(`${e.target.dataset.section}`).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}


// menu logic 

let menu = document.querySelector(".header i");
menu.addEventListener("click",(e)=>{
    let list = document.querySelector(".header .links");  
if(!list.classList.contains("block")){
        list.classList.add("block");
        list.classList.remove("none");
    }else{ 
        list.classList.add("none");
        list.classList.remove("block");
    }

});