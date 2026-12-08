const menubtn = document.querySelector(".menu-button")
const nav = document.querySelector("nav")
const header = document.querySelector("header")
const h1 = document.querySelector("h1")
const menuimg = document.querySelector(".menu-button img")

menubtn.addEventListener("click", () => {
    nav.classList.toggle("opened")
    h1.classList.toggle("opened")
    menuimg.src = nav.classList.contains("opened") ? "images/menu-opened-icon.png" : "images/menu-icon.png"
})

document.addEventListener("scroll", () => {
    nav.classList.remove("opened")
    h1.classList.remove("opened");
    menuimg.src = "images/menu-icon.png"
})

document.addEventListener("click", (event) => {
    if (header && !header.contains(event.target)) {
        nav.classList.remove("opened");
        h1.classList.remove("opened");
        menuimg.src = "images/menu-icon.png"
    }
})