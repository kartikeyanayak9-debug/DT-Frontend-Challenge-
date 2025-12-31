const data = [
  {
    title: "HTML",
    description: "Structure of the webpage"
  },
  {
    title: "CSS",
    description: "Styling and layout design"
  },
  {
    title: "JavaScript",
    description: "Dynamic content and logic"
  }
];

const button = document.getElementById("loadDataBtn");
const container = document.getElementById("card-container");

button.addEventListener("click", () => {
  container.innerHTML = "";

  data.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    `;

    container.appendChild(card);
  });
});