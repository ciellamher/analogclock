// Jimenez, Graciella Mhervie D. 
// 6IMODSIM CS301
// Activity 2

(function () {
  const clock = document.querySelector('.clock');

  // Adding the numbers 1 to 12 around the clock face
  const radius = 140; 
  for (let i = 1; i <= 12; i++) {
    const numberEl = document.createElement('div');
    numberEl.classList.add('number');
    numberEl.textContent = i;

    if (i === 12) {
      numberEl.classList.add('highlight');
    }

    // Calculating where each number should go on the clock
    const angle = i * 30 - 90;
    const x = 175 + radius * Math.cos(angle * Math.PI / 180) - 12;
    const y = 175 + radius * Math.sin(angle * Math.PI / 180) - 18;

    numberEl.style.left = `${x}px`;
    numberEl.style.top = `${y}px`;

    clock.appendChild(numberEl);
  }

  // Handle on all the hands and the date box
  const hourHand = document.getElementById('hour-hand');
  const minuteHand = document.getElementById('minute-hand');
  const secondHand = document.getElementById('second-hand');
  const dateBox = document.getElementById('date-box');

  function updateClock() {
    const now = new Date();

    // Updating the date in the box
    const day = now.getDate();
    dateBox.textContent = day < 10 ? '0' + day : day;

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();

    // Rotation for each hand based on the current time
    const hourAngle = (hours % 12) * 30 + minutes * 0.5;
    const minuteAngle = minutes * 6 + seconds * 0.1;
    const secondAngle = seconds * 6 + milliseconds * 0.006;

    // Applying the rotation to the hands.
    hourHand.style.transform = `translateX(-50%) translateY(-100%) rotate(${hourAngle}deg)`;
    minuteHand.style.transform = `translateX(-50%) translateY(-100%) rotate(${minuteAngle}deg)`;
    secondHand.style.transform = `translateX(-50%) translateY(-100%) rotate(${secondAngle}deg)`;
  }

  setInterval(updateClock, 40);

  updateClock(); 
})();
