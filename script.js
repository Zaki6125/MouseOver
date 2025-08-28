let hero = document.querySelector(".abcd");
let text = document.querySelector("#bottel");

hero.addEventListener("mouseover" , function(){
    text.style.backgroundColor = "green" ;

});

hero.addEventListener("mouseout" , function(){
    text.style.backgroundColor = "red" ;
});

text.addEventListener("mouseover" , function(){
    text.textContent = "Where are you from" ;
})
text.addEventListener("mouseout" , function(){
    text.textContent = "My name is Muhammad Zaki" ;
})
console.log(hero);
console.log(text);