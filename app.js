
//start section
document.getElementById('getStarted').addEventListener("click", function () {
    alert("Add schedules for your day, but you have to login first!");
})

const todoList = document.getElementById('todoList');
const saveTask = document.getElementById('saveTask');
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const user = document.getElementById('user');


// Add new task from modal



    function loadTasks (){
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        todoList.innerHTML = '';

        if(!currentUser)  return;

        const allTasks = JSON.parse(localStorage.getItem("currentUsers")) || {};
        const userTasks = allTasks[currentUser.registerEmail] || [];

       userTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center mt-3';
        li.innerHTML = `${task} <button class="btn btn-sm btn-danger">Delete</button>`;

        li.querySelector('button').addEventListener('click', () => {
            deleteTask(task);
            li.remove();
        });

        todoList.appendChild(li);
    });
}

//save new task

addTaskBtn.addEventListener('click' ,  () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if(!currentUser) {
        alert("Please login first to add a task!");

        const loginForm = document.getElementById("login-sec");
        loginForm.style.display = "flex";
        setTimeout(() => loginForm.classList.add('show'), 10);
        return;
    }

    const task = taskInput.value.trim();
    if(task === ""){
        alert("Please enter a task!");
        return;
    }

    const allTasks = JSON.parse(localStorage.getItem("userTasks")) || {};
    if(!allTasks[currentUser.registerEmail]){
        allTasks[currentUser.registerEmail] = [];
    }
     
    allTasks[currentUser.registerEmail].push(task);
    localStorage.setItem("userTasks", JSON.stringify(allTasks));

    taskInput.value = '';
    loadTasks();

    // Close modal after adding task
    const modal = bootstrap.Modal.getInstance(document.getElementById('taskModal'));
    modal.hide();
                         
});

function deleteTask(taskToDelete){
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const allTasks = JSON.parse(localStorage.getItem('userTasks')) || {};

    if(!currentUser) return;

let userTasks = allTasks[currentUser.registerEmail] || [];
userTasks = userTasks.filter(task => task !== taskToDelete);
allTasks[currentUser.registerEmail] = userTasks;
localStorage.setItem("userTasks", JSON.stringify(allTasks));

}
 
document.addEventListener("DOMContentLoaded", loadTasks);

window.addEventListener("storage", loadTasks);

    





//popup section
const loginForm = document.getElementById("login-sec");
const openPopup = document.getElementById("openPopup");
const closePopup = document.getElementById("closePopup");

openPopup.addEventListener("click", function () {
    loginForm.style.display = "flex";
    setTimeout(() => loginForm.classList.add('show'), 10);
});

closePopup.addEventListener("click", function () {
    loginForm.classList.remove('show');
    setTimeout(() => (loginForm.style.display = "none"), 400);
});

loginForm.addEventListener("click", function (event) {
    if (event.target === loginForm) {
        loginForm.classList.remove('show');
    }
});


//register section

const registerForm = document.getElementById("register-sec");
const openRegister = document.getElementById("Register");
const closeRegister = document.getElementById("closeRegister");
const registerButton = document.getElementById("registerButton");



openRegister.addEventListener("click", function () {
    registerForm.style.display = "flex";
    setTimeout(() => registerForm.classList.add('show'), 10);
});

closeRegister.addEventListener("click", function () {
    registerForm.classList.remove('show');
    setTimeout(() => (registerForm.style.display = 'none'), 400);
});

registerButton.addEventListener("click", () => {
    const registerName = document.getElementById("reg-name").value.trim();
    const registerEmail = document.getElementById("reg-email").value.trim();
    const registerPassword = document.getElementById("reg-password").value.trim();

    if (!registerName || !registerEmail || !registerPassword) {

        alert("All fields are required. Please Enter all fields");
        return;
    };

    if (registerPassword.length < 8) {
        alert("Password must be 8 characters long.");
        return;
    };

    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some((users) => users.registerEmail === registerEmail)) {
        alert("Email already exists. please use another email.");
        return;
    };

    users.push({ registerName, registerEmail, registerPassword });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration Successfull!");
   
    registerForm.classList.remove('show');
    setTimeout(() => (registerForm.style.display = "none"), 400);
});



//login form

const loginButton = document.getElementById("login-btn");

loginButton.addEventListener("click", function (event) {
    event.preventDefault();
    const loginEmail = document.getElementById("login-email").value.trim();
    const loginPassword = document.getElementById("login-password").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((user) => user.registerEmail === loginEmail && user.registerPassword === loginPassword);

    if (!user) {
        alert("Invalid Email or password!");
        return;
    };

    localStorage.setItem("currentUser", JSON.stringify(user));
    alert(`Welcome back, ${user.registerName}!`);
    loginForm.classList.remove('show');
    setTimeout(() => (loginForm.style.display = "none"), 400);
    updateNavbar();
});

function logoutUser(){
    localStorage.removeItem("currentUser");
    updateNavbar();
};

const navuser = document.getElementById("nav-user");

function updateNavbar() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if(currentUser){
     navuser.innerHTML = `s
     <div class= "dropdown">
     <button class="btn btn-outline-light dropdown-toggle" type="button" data-bs-toggle="dropdown">${currentUser.registerName}</button>
     <ul class="dropdown-menu dropdown-menu-end">
     <li><a class="dropdown-item" href="#" id="logoutbtn">Logout</a></li>
     </ul>
     
     </div>
     `;

     document.getElementById("logoutbtn").addEventListener("click", logoutUser);
   } else {
    navuser.innerHTML = `
    <button class="btn btn-outline-light" id="loginBtn">Login</button>
    `;
   document.getElementById("loginBtn").addEventListener("click", () => {
    loginForm.style.display = "flex";
    setTimeout(() => loginForm.classList.add("show"), 10);
   });

    
    
    };
 }


 updateNavbar();
 loadTasks();

