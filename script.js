// Grab DOM elements in JS
let addItem = document.getElementById("addButton");
let inputField = document.querySelector("input");
let listContainer = document.getElementById("container");

function addShoppingItem() {
    let listItemText = inputField.value;
    if (listItemText === "") return;
    // create a new li
    // create a delete button for each new li
    let li = document.createElement("li");
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    // set the text content of the li
    li.textContent = listItemText;
    // append the delete button to the li
    li.appendChild(deleteBtn);
    // deleteBtn logic- add an event listener that removes the item off the list 
    deleteBtn.addEventListener("click", function () {
        li.remove();
    })
    // append the new li element to the ol
    listContainer.appendChild(li);
    // clear and focus the input
    inputField.value = "";
    inputField.focus();
}

// Attach event listeners to the Add item button and when pressing enter
addItem.addEventListener("click", addShoppingItem);
inputField.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addShoppingItem();
    }
})



