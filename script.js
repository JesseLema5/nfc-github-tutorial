const samples = {
  html: `<!doctype html>
<html lang="nl">
<head>
  <meta charset="utf-8">
  <title>Mijn pagina</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer><\/script>
</head>
<body>
  <h1>Hallo wereld!</h1>
  <p>Dit is mijn eerste website.</p>
  <button id="hello">Klik hier</button>
</body>
</html>`,
  css: `body {
  font-family: Arial, sans-serif;
  background: #f2efff;
  color: #24213b;
  padding: 40px;
}

h1 {
  color: #7057e8;
}

button {
  background: #7057e8;
  color: white;
  border: 0;
  padding: 12px 18px;
  border-radius: 8px;
  cursor: pointer;
}`,
  js: `const button = document.querySelector("#hello");

button.addEventListener("click", () => {
  alert("Goed gedaan! Je JavaScript werkt.");
});`
};

const codeBox = document.querySelector("#sample-code");
const tabButtons = document.querySelectorAll(".tab");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const tabName = button.dataset.tab;
    codeBox.textContent = samples[tabName];

    tabButtons.forEach((tab) => {
      const selected = tab === button;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
  });
});
