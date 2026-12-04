let AppName = "Daily Planner";
let AppVersion = "1.0.0";
let AppAuthor = "Vong Zhi Yin";
let task = 2;
let completedTaskCount = 0;
const checkbox = document.querySelectorAll(".task-checkbox input");

console.log("Daily Planner is running !!!");
console.log("admin is testing the app");
console.log(100);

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