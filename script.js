import data from "./data.js";

let count = 0;


const img = document.getElementById('img')
const title = document.getElementById('title')
const fact = document.getElementById('fack')
const source = document.getElementById('source')
const time = document.getElementById('time')


const load = document.getElementById('load')


img.src = data[0].img
title.innerText = data[0].title
fact.innerText = data[0].fact
source.href = data[0].source


const timerId = setInterval(() => {
    count++;
    console.log(`Tick: ${count}`);


     if (count === 10) {
        clearInterval(timerId);
        console.log("Timer stopped!");
        load.style.display = 'flex'
    }

    img.src = data[count].img
    title.innerText = data[count].title
    fact.innerText = data[count].fact
    source.href = data[count].source

   


}, 5000);