const todos = []

const todoList = document.getElementById('todolist');
const input = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const count = document.getElementById('count');


addBtn.addEventListener('click', () => {

    // get the text
    const inputText = input.value.trim();

    // if empty stop
    if (inputText.length === 0) {
        alert('Please add text.')
        input.value = "";
        return;
    };

    const isDuplicate = todos.some(todo => todo.inputText.toLowerCase() === inputText.toLowerCase());

    // check for duplicates
    if (isDuplicate) {
        alert('Already on list.');
        input.value = "";
        return;
    };
    
    // create a todo object
    const todoObject = {inputText, completed: false};

    // add to array
    todos.push(todoObject);

    // redraw the list
    renderList();

    // clear the input
    input.value = "";

})


function renderList() {
    todoList.innerHTML = "";

    todos.forEach(todo => {
        const listElement = document.createElement('li');
        listElement.textContent = todo.inputText;
        listElement.className = 'todo'
        todoList.appendChild(listElement);

})
    count.textContent = !todos?.length ? `No Todos today.` : `Todos: ${todos.length}`
};

renderList();