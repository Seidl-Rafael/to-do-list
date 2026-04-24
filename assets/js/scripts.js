document.getElementById("add").addEventListener("click", () => {
    const input = document.getElementById("input").value;

    if(!input) return;

    const listaDeTarefas = document.getElementById("tarefas");
    const li = document.createElement("li");
    li.innerHTML = `${input} <div class="btn"><button class="edit">&#x270F;</button> <button class="x">X</button>`;
    const array = [];

    listaDeTarefas.appendChild(li);

    clear();

});

function clear() {
    document.getElementById("input").value = '';
}

document.addEventListener("click", (e) => {
    const el = e.target
    if(el.classList.contains("x")) {
        el.closest("li").remove()
    }
    if(el.classList.contains("edit")) {
        const li = el.closest("li");

        const response = prompt("How would you like to edit it?");

        if(response) {
            li.childNodes[0].textContent = response;
        }
    }
})