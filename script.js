const hours = document.getElementById("hrs");
const minutes = document.getElementById("min");
const seconds = document.getElementById("sec");




function timer () {
    const time = new Date();
    hours.innerHTML = time.getHours() < 10 ? '0' + time.getHours() : time.getHours();
    minutes.innerHTML = time.getMinutes() < 10 ? '0' + time.getMinutes() : time.getMinutes();
    seconds.innerHTML = time.getSeconds() < 10 ? '0' + time.getSeconds() : time.getSeconds();
}

setInterval(timer, 1000);



