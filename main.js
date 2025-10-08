let div = document.querySelector("#text");
let button = document.querySelector("#butt");
div.textContent = "sirine";
let p = document.createElement("p");
p.textContent= "nouveau contenu";
div.appendChild(p);
let b = document.createElement("button");
b.textContent = "cliquer";
document.body.appendChild(b);
b.addEventListener("click",() => {
    console.log("texte apres cliquer");
})

const btn = document.createElement('button');
btn.textContent = "Changer le style";
document.body.appendChild(btn);

btn.addEventListener('click', () => {
    div.style.backgroundColor = 'lightblue';
    div.style.fontSize = '20px';
    div.style.padding = '10px';
});


const btn2 = document.createElement('button');
btn2.textContent = "Changer le texte";
document.body.appendChild(btn2);


btn2.addEventListener("click", function() {
    div.innerText = "Le texte a changé !";
});

