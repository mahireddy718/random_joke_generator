
const btn = document.getElementById("btn");
const setup = document.getElementById("setup");
const punchline = document.getElementById("punchline");

btn.addEventListener("click", getJoke); //Because addEventListener needs a function reference, not a function call.

async function getJoke() {
  setup.textContent = "Loading...";
  punchline.textContent = "";

  try {
    const response = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await response.json();

    setup.textContent = data.setup;
    setTimeout(() => {
      punchline.textContent = data.punchline;
    }, 800);

  } catch (error) {
    setup.textContent = "Oops! Something went wrong";
  }
}
