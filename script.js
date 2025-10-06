let select = document.querySelector("#select");
let selectText = document.querySelector("#select-text");
let options = document.querySelectorAll(".options");
let list = document.querySelector(".list");
let arrow = document.querySelector("#im1");

for (let option of options) {
    option.onclick = function(){
        selectText.innerHTML= this.textContent;
        list.classList.toggle("hide");
        arrow.classList.toggle("rotate");
        
    }
    
};

select.onclick =function(){
list.classList.toggle("hide");
arrow.classList.toggle("rotate");
};