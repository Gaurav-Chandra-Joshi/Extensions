let timer = document.getElementById("timer");
let minutes = document.getElementById("minutes");
let seconds = document.getElementById("seconds");
let alarm = document.getElementById("audio");
// let time = parseInt(minutes.textContent) * 60;
let time = 1500;
let totalTime = time;
let pauseBtnCount = 0;

let pomodoroSessionCount = document.getElementById("pomodoro-session-count");
let pauseResumeBtn = document.getElementById("pause-resume");

let dataBase = {
    pomodoroComplete: 0,
}
function updataPomodoroSessionCount() {
    a = pomodoroSessionCount.textContent.split(" ");
    a.pop();
    b = dataBase.pomodoroComplete;
    c = a.concat(b);
    d = c.join(" ");
    pomodoroSessionCount.textContent = localStorage.getItem("pomodoro-count") == "" ? d : JSON.stringify(JSON.parse(localStorage.getItem("pomodoro-count")) + b);
    pomodoroSessionCount.textContent = pomodoroSessionCount.textContent == null? 0 : pomodoroSessionCount.textContent;
}

let startBtn = document.getElementById("start");
startBtn.addEventListener("click", () => {
    alarm.play();
    alarm.pause();
    alarm.currentTime = 0;

    startTimer();
});


let timeInterval = "";
function startTimer() {
    timeInterval = setInterval(() => {
        if (time < 1) {
            alarm.play();
            dataBase.pomodoroComplete++;
            updateLocalStorage(dataBase.pomodoroComplete);
            updataPomodoroSessionCount();
            clearInterval(timeInterval);
            return;
        }
        pauseResumeBtn.addEventListener('click', () => {
            pauseTimer(time, totalTime);
        })
        time--;

        updateTimer(time);

    }, 1000);
}
let resetBtn = document.getElementById("reset");
resetBtn.addEventListener("click", () => {
    clearInterval(timeInterval);
    let confirmation = confirm("Do you really want to reset the timer?");
    console.log(confirmation)
    if (confirmation == true) {
        time = totalTime;
        updateTimer(time);
    }

})
function pauseTimer(goneTime, totalTime) {
    let remainingTime = totalTime - goneTime;
    console.log(remainingTime);
    clearInterval(timeInterval);
    pauseBtnCount++;
    startBtn.textContent = "Resume";
    startBtn.addEventListener('click', () => {
        startBtn.textContent = "Start"
    })

    return remainingTime;
}

function updateTimer(time) {
    minutes.textContent = Math.floor(time / 60);
    seconds.textContent = time % 60;
    console.log(time);
    if (minutes.textContent.length <= 1) minutes.textContent.length == 0 ? minutes.textContent = "00" : minutes.textContent = "0" + minutes.textContent;

    if (seconds.textContent.length <= 1) seconds.textContent.length == 0 ? seconds.textContent = "00" : seconds.textContent = "0" + seconds.textContent;
}

function updateLocalStorage(pomodoroCount) {
    let a = localStorage.getItem("pomodoro-count");
    localStorage.setItem("pomodoro-count", JSON.stringify(JSON.parse(a) + pomodoroCount));
    console.log(localStorage.setItem("pomodoro-count", JSON.stringify(parseInt(JSON.parse(localStorage.getItem("pomodoro-count")) + pomodoroCount))))

}

window.onload = () => {
    let storedPomodoroCount = localStorage.getItem("pomodoro-count") == ""? 0 : JSON.parse(localStorage.getItem("pomodoro-count"));
    pomodoroSessionCount.textContent = ` Pomodoro Completed: ${storedPomodoroCount}`;
}


/*
Now, I have to work on the error which I am getting in the extention of this. That pomodoroCount is not defined in 22:159 and in 43:13.  
=> I have to work on to increase the alarm ture list with more sound effects.
*/