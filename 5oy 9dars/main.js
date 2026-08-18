let ism = prompt("ismingizni kirintg")
let tanla = prompt("textni rangini kirintg")
let tanla1= prompt("orqa fonni kirintg")



let p = document.querySelector(".tanla")
let body = document.querySelector("body")
p.style.color = tanla
body.style.background = tanla1
p.textContent = ism
