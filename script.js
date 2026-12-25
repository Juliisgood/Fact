import data from "./data.js";

let count = 0;


const img = document.getElementById('img')
const title = document.getElementById('')

const timerId = setInterval(() => {
  count++;
  console.log(`Tick: ${count}`);

  console.log(data[count].fact)
  img.src = data[count].img

  if (count === 10) {
    clearInterval(timerId);
    console.log("Timer stopped!");
  }

  


  
}, 1100);