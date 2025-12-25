let clicks = 0;

function handleClick() {
  clicks++;
  let button = document.getElementById("noClickButton");

  if (clicks === 1) {
    alert("I said DO NOT click me!");
    button.innerHTML = "I said NO!";
    button.style.backgroundColor = "#FF3333";
  } else if (clicks === 2) {
    alert("STOP!");
    button.innerHTML = "SERIOUSLY, STOP!";
    button.style.backgroundColor = "#FF0000";
  } else if (clicks === 3) {
    alert("STOP CLICKING!");
    button.innerHTML = "I am getting angry...";
    button.style.backgroundColor = "#E74C3C";
  } else if (clicks === 4) {
    alert("do you understand me?!");
    button.innerHTML = "STOP!!!";
    button.style.backgroundColor = "#C0392B";
  } else if (clicks === 5) {
    alert("uhh, please... just STOP!");
    button.innerHTML = "stop... :(";
    button.style.backgroundColor = "#A93226";
  } else if (clicks === 6) {
    alert("why do you do this to me?!");
    button.innerHTML = "you broke my heart...";
    button.style.backgroundColor = "#8B0000";
  } else {
    clicks = 1;
    alert("do not click me!");
  }
}
