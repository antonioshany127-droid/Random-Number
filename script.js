"use strict"
let fun_1 = function(){
    let x = Number(document.querySelector(".in-num").value) 
    let randomNumber = Math.trunc(Math.random()*x)+1
    console.log(randomNumber);
    const y = document.querySelector(".last")
    y.classList.remove('hidden')
    y.textContent = `The Number is ${randomNumber}`
}
document.querySelector(".btn-1").addEventListener("click",fun_1)

document.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        fun_1();
    }
});
