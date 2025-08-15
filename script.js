let input = document.getElementById('input');
let btn = document.getElementById('btn');
let lists = document.querySelector('.lists');

btn.onclick = addToDo;

input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addToDo();
    }
});

function addToDo() {
    if (input.value.trim() === "") {
        alert('Please enter something first!');
    } else {
        let newEle = document.createElement('li');
        newEle.innerHTML = `
            <span>${input.value}</span> 
            <i class="fa-solid fa-pen-to-square pencil"></i> 
            <i class="fa-regular fa-square-check tick"></i> 
            <i class="fa-regular fa-trash-can cross"></i>
        `;
        input.value = "";
        lists.appendChild(newEle);

        newEle.querySelector('.tick').addEventListener('click', () => {
            newEle.classList.toggle("done");
        });

        newEle.querySelector('.cross').addEventListener('click', () => {
            newEle.remove();
        });

        newEle.querySelector('.pencil').addEventListener('click', () => {
            let textNode = newEle.querySelector('span');
            textNode.contentEditable = true;
            textNode.focus();

            textNode.addEventListener('keypress', function handler(e) {
                if (e.key === "Enter") {
                    e.preventDefault(); // prevent newline
                    textNode.contentEditable = false;
                    textNode.removeEventListener('keypress', handler); // remove handler after saving
                }
            });
        });
    }
}
