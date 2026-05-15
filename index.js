let bulb = document.getElementById("bulb");
let text = document.getElementById("text");
let button = document.getElementById("btn");

function toggleLight(){

  bulb.classList.toggle("on");

  if(bulb.classList.contains("on")){

    text.innerText = "Light ON";
    button.innerText = "Turn OFF";

    document.body.style.background = "#fff8b0";

  }else{

    text.innerText = "Light OFF";
    button.innerText = "Turn ON";

    document.body.style.background = "#222";
  }

}