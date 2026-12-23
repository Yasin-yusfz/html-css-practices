const navBtn = document.querySelector(".nav__btn")
const mobileMenue = document.querySelector(".mobile-menu")

let navOpen = false
navBtn.addEventListener("click",function (){
    if(navOpen){
        navBtn.classList.remove("nav__btn--open")
        mobileMenue.classList.remove("mobile-menu--open")
        navOpen = false
    }
    else{
        navBtn.classList.add("nav__btn--open")
        mobileMenue.classList.add("mobile-menu--open")
        navOpen = true
    }
})
   
