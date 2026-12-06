// $(".Flag").toggle();
// let milliseconds = 0; 
// let seconds = 0; 
// let minutes = 0;
// var ballance ;
// var timer ;
// let cnt = 0 ;
// function Ballancer(){
//     ballance =  setInterval(()=>{
//     ++cnt
//     if(cnt == 100)
//         cnt = 0;
//      },10);
//     }

// function displayTimer(){
//      timer =  setInterval(()=>{
//         var time = document.querySelector("h4");
//         ++milliseconds
//             if(milliseconds == 100){
//                 milliseconds = 0;
//                 ++seconds;
//                 if(seconds == 60){
//                     seconds = 0;
//                     ++minutes;
//                  }
//                 }
//                 if(minutes == 6 && seconds == 30 ){
//                     $(".Flag").show();
//                     ring();
//                     clearInterval(timer);
//                 }
//             time.textContent = minutes + ":" + seconds + ":" + milliseconds;
//      },10);
// }
    
// $(document).keypress(function(e){
//     $(".Flag").hide();
//     if (e.which==32 && milliseconds == 0 ||(minutes == 6 && seconds == 30) ){
//         $("h1").html(function(i,Number){
//             return ++Number; 
//         });
        
//         displayTimer();
//         Ballancer(); 
//     }

//     if (e.which==32 && milliseconds > 0 && cnt == milliseconds){
//          clearInterval(timer)
//     }
//     if (e.which==32 && milliseconds > 0 && cnt != milliseconds){
//         clearInterval(ballance);
//         cnt = milliseconds ;
//         Ballancer();
//        displayTimer(); 
//     }
// });

// function ring(){
//     var audio = new Audio("sounds/ring.mp3");
//     audio.play(); 
// }




// const flag = document.querySelector(".Flag");
// const timeEl = document.querySelector("h4");
// const countEl = document.querySelector("h1");
// const TARGET_MS = 63_000; // 1 min 3 sec

// let timer = null;
// let elapsed = 0;
// let startTime = 0;

// flag.hidden = true;

// const ring = () => new Audio("sounds/ring.mp3").play();

// const render = (ms) => {
//   const m = Math.floor(ms / 60_000);
//   const s = Math.floor((ms % 60_000) / 1000);
//   const cs = Math.floor((ms % 1000) / 10);
//   timeEl.textContent = `${m}:${String(s).padStart(2, "0")}:${String(cs).padStart(2, "0")}`;
// };

// const stop = () => {
//   clearInterval(timer);
//   timer = null;
// };

// const toggle = () => {
//   if (timer) {
//     elapsed += Date.now() - startTime;
//     return stop();
//   }
//   if (elapsed === 0 || elapsed >= TARGET_MS) {
//     elapsed = 0;
//     flag.hidden = true;
//     countEl.textContent = Number(countEl.textContent) + 1;
//   }
//   startTime = Date.now();
//   timer = setInterval(() => {
//     const total = elapsed + (Date.now() - startTime);
//     if (total >= TARGET_MS) {
//       render(TARGET_MS);
//       elapsed = TARGET_MS;
//       flag.hidden = false;
//       ring();
//       return stop();
//     }
//     render(total);
//   }, 10);
// };

// document.addEventListener("keydown", (e) => {
//   if (e.code === "Space" && !e.repeat) {
//     e.preventDefault();
//     toggle();
//   }
// });

$(".Flag").toggle();
const flag = document.querySelector(".Flag");
const timeEl = document.querySelector("h4");
const countEl = document.querySelector("h1");
const TARGET_MS = 63_000; // 1 min 3 sec

let timer = null;
let elapsed = 0;
let startTime = 0;

// flag.hidden = true;

const ring = () => new Audio("sounds/ring.mp3").play();

const render = (ms) => {
  const m = Math.floor(ms / 60_000);
  const s = Math.floor((ms % 60_000) / 1000);
  const cs = Math.floor((ms % 1000) / 10);
  timeEl.textContent = `${m}:${String(s).padStart(2, "0")}:${String(cs).padStart(2, "0")}`;
};

const stop = () => {
  clearInterval(timer);
  timer = null;
};

const toggle = () => {
  if (timer) {
    elapsed += Date.now() - startTime;
    return stop();
  }
  if (elapsed === 0 || elapsed >= TARGET_MS) {
    elapsed = 0;
    // flag.hidden = true;
      $(".Flag").show();
    countEl.textContent = Number(countEl.textContent) + 1;
  }
  startTime = Date.now();
  timer = setInterval(() => {
    const total = elapsed + (Date.now() - startTime);
    if (total >= TARGET_MS) {
      render(TARGET_MS);
      elapsed = TARGET_MS;
      // flag.hidden = true;
        // $(".Flag").show();
      ring();
      return stop();
    }
    render(total);
  }, 10);
};

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !e.repeat) {
    e.preventDefault();
    toggle();
  }
});

