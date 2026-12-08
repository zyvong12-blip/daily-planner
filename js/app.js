let AppName = "Daily Planner";
let AppVersion = "1.0.0";
let AppAuthor = "Vong Zhi Yin";
let task = 2;
let completedTaskCount = 0;
let page = 1;
const checkbox = document.querySelectorAll(".task-checkbox input");
const addTaskButton = document.getElementById("add-task-button");
const addtaskForm = document.querySelector(".addtaskForm");
const addTaskCloseButton = document.getElementById("add-task-close");
const homepage = document.querySelector(".homepage");


console.log("Daily Planner is running !!!");
console.log("admin is testing the app");
console.log(100);

while(page == 1){
    homepage.classList.remove("hidden");
    page++;
}

checkbox.forEach(function (checkbox) {
    checkbox.addEventListener("change", function () {
    if (this.checked) {
        completedTaskCount++;
    
    }
    else{
        completedTaskCount--;
    }
    console.log(completedTaskCount);
    document.getElementById("completed-task-count").textContent = completedTaskCount;
    }); 
});

addTaskButton.addEventListener("click", function () {
    addtaskForm.classList.remove("hidden");
    homepage.classList.add("hidden");
    console.log("Add Task button clicked");
});

addTaskCloseButton.addEventListener("click", function () {
    addtaskForm.classList.add("hidden");
    homepage.classList.remove("hidden");
    console.log("Close button clicked");
});

