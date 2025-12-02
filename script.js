// Getting the form element where new tasks will be submitted
const taskForm = document.getElementById("taskForm");
// Getting the text input where the user types a new task
const taskInput = document.getElementById("taskInput");
// Getting the <ul> element where all tasks will be displayed
const taskList = document.getElementById("taskList");
// Getting the counter element that shows "Total tasks: X"
const counter = document.getElementById("counter");
// Loading saved tasks from localStorage 
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Saving the tasks to the localStorage
function saveTasks() {
  // Converting the tasks array to JSON string and save it
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Updating the task counter
function updateCounter() {
  // Set the text to "Total tasks: X"
  counter.textContent = "Total tasks: " + tasks.length;
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.toggle("done", task.done);

    li.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button class="doneBtn" data-index="${index}">Done</button>
        <button class="deleteBtn" data-index="${index}">Delete</button>
      </div>
    `;

    // Apply fade animation class
    li.classList.add("fade");

    taskList.appendChild(li);
  });

  updateCounter();
}


// Render tasks immediately on load
renderTasks();

// Adding a new task
taskForm.addEventListener("submit", function (e) {
  // Prevent page from refreshing
  e.preventDefault();

  // Add a new task object to the tasks array
  tasks.push({
    text: taskInput.value, // the text user typed
    done: false // task is not completed initially
  });

  // Clear the input field
  taskInput.value = "";

  // Save updated tasks and re-render list
  saveTasks();
  renderTasks();
});

// Handling clicking on "Done" or "Delete" buttons
taskList.addEventListener("click", function (e) {
  // Get the index of the clicked task using data-index attribute
  const index = e.target.dataset.index;

  // If the delete button was clicked
  if (e.target.classList.contains("deleteBtn")) {
    // Remove the task from the array
    tasks.splice(index, 1);
  }

  // If the done button was clicked
  if (e.target.classList.contains("doneBtn")) {
    // Toggle the done state (true becomes false, false becomes true)
    tasks[index].done = !tasks[index].done;
  }

  // Save changes and update the list
  saveTasks();
  renderTasks();
});

//Regina Hall

// Set today's date
function displayDate() {
  const today = new Date();
  const options = { weekday: "long", day: "numeric", month: "short", year: "numeric" };
  document.getElementById("dateHeader").textContent = "Today: " + today.toLocaleDateString("en-US", options);
}

displayDate();

// Background slideshow images
const backgrounds = [
  "./images/to-do-app-background-1.jpg",
  "./images/to-do-app-background-2.jpg",
  "./images/to-do-app-background-3.jpg",
  "./images/to-do-app-background-4.jpg",
  "./images/to-do-app-background-5.jpg",
  "./images/to-do-app-background-6.jpg",
  "./images/to-do-app-background-7.jpg",
  "./images/to-do-app-background-8.jpg",
  "./images/to-do-app-background-9.jpg",
  "./images/to-do-app-background-10.jpg"
];

let bgIndex = 0;

function changeBackground() {
  bgIndex = (bgIndex + 1) % backgrounds.length;
  document.body.style.backgroundImage = `url(${backgrounds[bgIndex]})`;
}

// Change every 10 seconds
setInterval(changeBackground, 10000);

const quotes = [
  "Stay focused!",
  "Small steps every day.",
  "Progress is progress.",
  "Believe you can do it.",
  "Stay disciplined.",
  "One task at a time."
];

let quoteIndex = 0;

function changeQuote() {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  document.getElementById("quote").textContent = quotes[quoteIndex];
}

// Change quote every 12 seconds
setInterval(changeQuote, 86400000);

function changeQuote() {
  const quoteEl = document.getElementById("quote");

  quoteEl.classList.add("fade-quote");

  setTimeout(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    quoteEl.textContent = quotes[quoteIndex];
    quoteEl.classList.remove("fade-quote");
  }, 800);
}
