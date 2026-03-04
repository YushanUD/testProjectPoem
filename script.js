const poemPages = [
  "poem-aurora.html",
  "poem-midnight-garden.html",
  "poem-tide-and-lantern.html",
  "poem-city-rain.html",
  "poem-golden-hour.html",
  "poem-starlit-letter.html"
];

function goToRandomPoem() {
  const randomIndex = Math.floor(Math.random() * poemPages.length);
  window.location.href = poemPages[randomIndex];
}

const randomPoemButton = document.getElementById("randomPoemButton");
if (randomPoemButton) {
  randomPoemButton.addEventListener("click", goToRandomPoem);
}
