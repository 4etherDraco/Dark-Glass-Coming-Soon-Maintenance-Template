let repeat = 0;
function animation(){
  let element = document.querySelector("#animationOne");
  console.log(repeat);
  if(repeat === 0){
      element.textContent = ".";
      repeat++;
    } else if(repeat == 1){
      element.textContent = "..";
      repeat++;
    } else if(repeat == 2){
      element.textContent = "...";
      repeat = 0;
    }
}

interval1 = setInterval(animation, 1000);
