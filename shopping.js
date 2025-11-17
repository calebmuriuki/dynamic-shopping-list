const ul = document.querySelector("ul");
const input = document.querySelector("input");
const button = document.querySelector("button");

btn.addEventListener("click", (e) => {

    e.preventDefault();

    const mytext=input.value;

    input.value=" ";


    const listul = document.createElement("li");
    const listtext = document.createElement("span");
    const listbutton = document.createElement("button");

listul.appendChild(listtext);
listtext.textContent= mytext;
listul.appendChild(listbutton);
listbutton.textContent="delete";
ul.appendChild(listul);

listbutton.addEventListener("click", () => {
    ul.removeChild(listul);
})
input.focus();
});

