let items = document.querySelectorAll(".item")
let conten1 = document.querySelector(".conten")
 

items.forEach(element => {
    element.onmouseover = function(){
        let backGroud = element.getAttribute ("id")
        conten1.style.background= backGroud
    }
    
});