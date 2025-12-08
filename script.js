// Grab DOM elements in JS
let addItem = document.getElementById("addButton");
let inputField = document.querySelector("input");
let listContainer = document.getElementById("container");

function addShoppingItem() {
    let listItemText = inputField.value;
    if (listItemText === "") return;
    // create a new li
    let li = document.createElement("li");
    // set the text content of the li
    li.textContent = listItemText;
    // append the new li element to the ol
    listContainer.appendChild(li);
    // clear and focus the input
    inputField.value = "";
    inputField.focus();
}

// Attach event listeners to the Add item button and on pressing enter
addItem.addEventListener("click", addShoppingItem);
inputField.addEventListener("keydown", function(event) {
    if(event.key === "enter") {
        addShoppingItem();
    }
})