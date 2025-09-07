'use strict';

const input = document.getElementById('input');
const btn = document.querySelector('.AddBtn');
const todoList = document.querySelector('.todoList');
const userForm = document.getElementById('userForm');
const usernameInput = document.getElementById('username');
const logoutBtn = document.createElement('button'); 
const container= document.querySelector('.container')

let currentUser = ''; 


document.addEventListener('DOMContentLoaded', onLoadUser);

// Handle user login
userForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    if (username) {
        currentUser = username; 
        localStorage.setItem('currentUser', currentUser); 
        usernameInput.value = ''; 
        onLoadTodo(); 
        userForm.style.display = 'none'; 
        showLogoutButton(); 
    }
});


function showLogoutButton() {
    logoutBtn.textContent = 'Logout'; 
    logoutBtn.classList.add('logoutBtn'); 
    container.appendChild(logoutBtn); 
    logoutBtn.addEventListener('click', () => {
        logout(); 
    });
}


function logout() {
    localStorage.removeItem('currentUser'); 
    currentUser = ''; 
    todoList.innerHTML = ''; 
    userForm.style.display = 'block'; 
    container.removeChild(logoutBtn); 
}


function addTodo(e) {
    e.preventDefault();

    const inputValue = input.value.trim();
    if (inputValue !== '' && currentUser) {
        const li = createTodoElement(inputValue); 
        todoList.appendChild(li); 

        saveTodoToLocalStorage(inputValue); 
        input.value = ''; 
    }
}


function createTodoElement(todoText) {
    const li = document.createElement('li');
    const todoSpan = document.createElement('span');
    todoSpan.textContent = todoText;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';

    deleteButton.addEventListener('click', () => {
        todoList.removeChild(li); 
        removeTodo(todoText); 
    });


    todoSpan.addEventListener('click', () => {
        const input = document.createElement('input');
        input.value = todoText; 
        li.replaceChild(input, todoSpan); 
        input.focus(); 

        input.addEventListener('blur', () => {
            const updatedTodo = input.value.trim();
            if (updatedTodo !== '') {
                todoSpan.textContent = updatedTodo; 
                li.replaceChild(todoSpan, input); 
                updateTodoInLocalStorage(todoText, updatedTodo); 
            } else {
                li.replaceChild(todoSpan, input); 
            }
        });

        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                input.blur(); 
            }
        });
    });

    li.appendChild(todoSpan);
    li.appendChild(deleteButton);
    return li;
}


function storeTodos() {
    const todos = localStorage.getItem('todos');
    return todos ? JSON.parse(todos) : {};
}


function saveTodoToLocalStorage(todo) {
    const todos = storeTodos();
    if (!todos[currentUser]) {
        todos[currentUser] = [];
    }
    todos[currentUser].push(todo); 
    localStorage.setItem('todos', JSON.stringify(todos)); 
}


function removeTodo(todo) {
    const todos = storeTodos();
    if (todos[currentUser]) {
        todos[currentUser] = todos[currentUser].filter(t => t !== todo); 
        localStorage.setItem('todos', JSON.stringify(todos)); 
    }
}


function updateTodoInLocalStorage(oldTodo, newTodo) {
    const todos = storeTodos();
    if (todos[currentUser]) {
        const index = todos[currentUser].indexOf(oldTodo); 
        if (index > -1) {
            todos[currentUser][index] = newTodo; 
            localStorage.setItem('todos', JSON.stringify(todos)); 
        }
    }
}


function onLoadTodo() {
    if (currentUser) {
        const todos = storeTodos();
        if (todos[currentUser]) {
            todos[currentUser].forEach(todo => {
                const li = createTodoElement(todo); 
                todoList.appendChild(li);
            });
        }
    }
}

// Function to load user from localStorage on page load
function onLoadUser() {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
        currentUser = storedUser;
        userForm.style.display = 'none'; 
        showLogoutButton(); 
        onLoadTodo(); 
    }
}


btn.addEventListener('click', addTodo);
