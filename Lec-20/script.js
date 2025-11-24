// let inputBox = document.getElementById("inp");
// let addBtn = document.getElementById("btn");
// let list = document.getElementById("list");

// function addItem(){
//     let inputValue = inputBox.value;

//     let li = document.createElement("li");
//     li.textContent = inputValue;
//     li.classList.add("list-item")

//     let delBtn = document.createElement("button");
//     delBtn.textContent = "X";
//     delBtn.classList.add("del-btn")

//     delBtn.addEventListener("click", ()=>{
//         list.removeChild(li);
//     });
//     li.appendChild(delBtn);
//     list.appendChild(li);
//     inputBox.value = "";
// }
// addBtn.addEventListener("click", addItem);









let inputBox = document.getElementById('inp');
let addBtn = document.getElementById('btn');
let list = document.getElementById('list');

function addItem(){
    let inputValue = inputBox.value.trim();
    if(inputValue === "") return;

    let li = document.createElement('li');
    li.classList.add("list-item");

    // text span (editable text)
    let span = document.createElement('span');
    span.textContent = inputValue;

    // Edit Button
    let editBtn = document.createElement('button');
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");

    editBtn.addEventListener('click', () => {
        if(editBtn.textContent === "Edit"){
            // Edit mode ON
            let updateInput = document.createElement('input');
            updateInput.value = span.textContent;

            li.insertBefore(updateInput, span);
            li.removeChild(span);

            editBtn.textContent = "Save";
            span = updateInput;
        }
        else{
            // Save mode
            let newSpan = document.createElement('span');
            newSpan.textContent = span.value;

            li.insertBefore(newSpan, span);
            li.removeChild(span);

            span = newSpan;
            editBtn.textContent = "Edit";
        }
    });

    // Delete Button
    let delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.classList.add("delete-btn");

    delBtn.addEventListener('click', ()=>{
        list.removeChild(li);
    });

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(delBtn);

    list.appendChild(li);
    inputBox.value = '';
}

addBtn.addEventListener('click', addItem);



