let stopwatch=document.querySelector(".timestop");
let start=document.getElementById("start");
let stop=document.getElementById("stop");
let resert=document.getElementById("resert");
let msec=0;
let sec=0;
let min=0;
let krish =null;
start.addEventListener("click",function(){
  if(krish===null){
    krish=setInterval(ram,10);
  }
});
stop.addEventListener("click",function(){
   clearInterval(krish)
   krish=null;
})
resert.addEventListener("click", function(){
  clearInterval(krish);
  msec=0;
  sec=0;
  min=0;
  stopwatch.innerHTML=`00:00:00`
})
function ram(){
  msec++;
  if(msec==100){
    msec=0;
    sec++;
    if(sec==60){
      sec=0;
      min++;
    }
  }
  let msecString = msec<10 ? `0${msec}` : msec;
  let secString= sec<10 ? `0${sec}` : sec;
  let minString= min<10 ? `0${min}` : sec;

  stopwatch.textContent=`${minString} : ${secString} : ${msecString}`;
};




