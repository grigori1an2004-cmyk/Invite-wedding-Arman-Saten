// const overlay = document.getElementById("overlay");
// const container = document.getElementById("container");
// const music = document.getElementById("bgMusic");

// overlay.addEventListener("click", () => {
//   overlay.style.display = "none";
//   container.classList.remove("hidden");
//   music.play();
// });

// // Countdown
// const weddingDate = new Date("December 23, 2025 10:00:00").getTime();
// setInterval(() => {
//   const now = new Date().getTime();
//   const diff = weddingDate - now;
//   if (diff<0) return;
//   document.getElementById("days").innerText = Math.floor(diff/(1000*60*60*24));
//   document.getElementById("hours").innerText = Math.floor((diff/(1000*60*60))%24);
//   document.getElementById("minutes").innerText = Math.floor((diff/(1000*60))%60);
// },1000);

// // Timeline scroll animation
// const events = document.querySelectorAll('.event');
// const observer = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if(entry.isIntersecting){
//       entry.target.classList.add('show');
//     }
//   });
// }, { threshold:0.3 });
// events.forEach(event => observer.observe(event));
const overlay = document.getElementById("overlay");
const container = document.getElementById("container");
const music = document.getElementById("bgMusic");

overlay.addEventListener("click", () => {
  overlay.style.display = "none";
  container.classList.remove("hidden");
  music.play();
});

// Countdown for 23 Dec 2025 00:00 local time
const weddingDate = new Date(2025, 11, 23, 0, 0, 0); // month 11 = December

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");

const countdownInterval = setInterval(() => {
  const now = new Date();
  const diff = weddingDate - now; // milliseconds difference

  if (diff <= 0) {
    clearInterval(countdownInterval);
    daysEl.innerText = "0";
    hoursEl.innerText = "0";
    minutesEl.innerText = "0";
    const countdownBox = document.querySelector(".countdown");
    countdownBox.innerHTML = "<h2>🎉 Մեր օրը սկսվել է!</h2>";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  daysEl.innerText = days;
  hoursEl.innerText = hours;
  minutesEl.innerText = minutes;

}, 1000);

// Timeline scroll animation
const events = document.querySelectorAll('.event');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }
  });
}, { threshold:0.3 });
events.forEach(event => observer.observe(event));