let hrs = document.querySelector("#hrs");
let min  = document.querySelector("#min");
let sec = document.querySelector("#sec");



setInterval(() => {
let day = new Date();
let hr = day.getHours() * 30;
let mn = day.getMinutes() * 6;
let se = day.getSeconds() * 6;


hrs.style.transform = `rotateZ(${hr+(mn/12)}deg)`;
min.style.transform = `rotateZ(${mn}deg)`;
sec.style.transform = `rotateZ(${se}deg)`;

    


let hours = document.getElementById("hours");
let minutes = document.getElementById("minutes");
let seconds = document.getElementById("seconds");
let ampm = document.getElementById("ampm");

let h = new Date().getHours();
let m = new Date().getMinutes();
let s = new Date().getSeconds();

let am = h >= 12 ? "PM" : "AM";
if (h > 12) {
    h = h - 12;
}

h = (h < 10) ? "0" + h : h
m = (m < 10) ? "0" + m : m
s = (s < 10) ? "0" + s : s

hours.innerHTML = h;
minutes.innerHTML = m;
seconds.innerHTML = s;
ampm.innerHTML = am;
});


