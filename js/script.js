/*
 * Name: Página en mantenimiento Diseño 1
 * Author: Aether Draco (Peláez Yélamo, Juan David)
 * Copyright (c) 2026 Aether Draco. All rights Reserved.
 * */
 
//LO SIGUIENTE ES LO MODIFICABLE
//Se crean variables que indican la fecha y hasta el minuto en que se  terminará el conteo
const year = 2027;
//the month is 0-11
//El mes es de 0-11 siendo 0 Enero y 11 Diciembre
const month = 0;
const day = 1;
const hour = 0;
const minute = 0;
const second = 0;
//LO ANTERIOR ES LO MODIFICABLE




const timeOut = new Date(year, month, day, hour, minute, second);
const header = document.querySelector("#hero");
let show = true;

document.getElementById("btnCloseForm").addEventListener("click", function(){
	document.getElementById("hidden-to-click").classList.toggle("hidden", false);
}
)
document.getElementById("btnNotify").addEventListener("click", function(){
	document.getElementById("hidden-to-click").classList.toggle("ocultar", show);
	document.getElementById("hidden-to-click").classList.toggle("column", !(show));
}
)


let threshold = window.innerHeight * 0.4;
let ticking = false;

window.addEventListener("resize", () => {
	threshold = window.innerHeight * 0.4;
}, {passive: true});

window.addEventListener("scroll", function (){
  if(!ticking){
	window.requestAnimationFrame( () => {
		header.classList.toggle("hidden", window.scrollY > threshold);
		ticking = false;
	});
	ticking = true;
  }
  
  }, {passive: true});
function updateCounter(){	
	let timeNow = new Date();

	let remaining = timeOut - timeNow;

	if(remaining <= 0){
		console.log("Ha terminado el tiempo");
		
		return;
	}

	const daysRemainings = Math.floor(remaining /(1000 * 60 * 60 * 24));
	const hoursRemainings = Math.floor(remaining %(1000 * 60 * 60 * 24) / (1000 * 60 * 60));
	const minutesRemainings = Math.floor(remaining %(1000 * 60 * 60) / (1000 * 60));
	const secondsRemainings = Math.floor(remaining %(1000 * 60) / 1000);

	let days = document.querySelector("#days");
  let hours = document.querySelector("#hours");
  let minutes = document.querySelector("#minutes");
  let seconds = document.querySelector("#seconds");

  days.textContent = ""+daysRemainings+"";
  hours.textContent = ""+hoursRemainings+"";
  minutes.textContent = ""+minutesRemainings+"";
  seconds.textContent = ""+secondsRemainings+"";
	
}
interval = setInterval(updateCounter, 1000);
