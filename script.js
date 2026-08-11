alert("JavaScript works!");
let totalTime = 25 * 60;
let timeLeft = totalTime;
let timerInterval = null;

const timer = document.getElementById("timer");
const timerFill = document.getElementById("timerFill");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");


function updateTimer() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    timer.textContent = minutes + ":" + seconds;

    let progress = ((totalTime - timeLeft) / totalTime) * 100;

    timerFill.style.width = progress + "%";
}


startBtn.addEventListener("click", function () {

    if (timerInterval !== null) return;

    timerInterval = setInterval(function () {

        if (timeLeft > 0) {

            timeLeft--;
            updateTimer();

        } else {

            clearInterval(timerInterval);
            timerInterval = null;

            alert("🎉 Study session completed!");

        }

    }, 1000);

});


pauseBtn.addEventListener("click", function () {

    clearInterval(timerInterval);
    timerInterval = null;

});


resetBtn.addEventListener("click", function () {

    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = totalTime;

    updateTimer();

});


updateTimer();
const tasks = document.querySelectorAll(".task");
const taskProgress = document.getElementById("taskProgress");
const taskFill = document.getElementById("taskFill");

tasks.forEach(task => {

    task.addEventListener("change", updateTaskProgress);

});

function updateTaskProgress() {

    let completed = 0;

    tasks.forEach(task => {
        if (task.checked) {
            completed++;
        }
    });

    let percent = (completed / tasks.length) * 100;

    taskProgress.textContent = Math.round(percent) + "%";
    taskFill.style.width = percent + "%";
}