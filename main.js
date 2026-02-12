const title = document.getElementById("titulo");
const text = document.getElementById("texto");
const button = document.getElementById("button");

button.addEventListener("click", async () => {
  try {
    const response = await fetch("https://api.adviceslip.com/advice");
    const data = await response.json();
    console.log(data);
    title.textContent = `Advice #${data.slip.id}`;
    text.textContent = `"${data.slip.advice}"`;
  } catch (error) {
    console.error("Error, not able to fetch advice:", error);
  }
});
