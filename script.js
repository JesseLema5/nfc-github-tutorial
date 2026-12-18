// Webadres-generator voor GitHub Pages + kopieerknop

const userInput = document.querySelector("#gh-user");
const repoInput = document.querySelector("#gh-repo");
const output = document.querySelector("#url-output");
const copyButton = document.querySelector("#copy-url");
const form = document.querySelector("#url-builder");

const placeholderHTML =
  "https://<em>gebruikersnaam</em>.github.io/<em>repository</em>/";

let currentUrl = "";

// GitHub-gebruikersnamen: letters, cijfers en koppeltekens
function cleanUser(value) {
  return value.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
}

// Repositorynamen: letters, cijfers, punt, koppelteken en underscore
function cleanRepo(value) {
  return value.trim().replace(/\s+/g, "-").replace(/[^A-Za-z0-9._-]/g, "");
}

function update() {
  const user = cleanUser(userInput.value);
  const repo = cleanRepo(repoInput.value);

  if (!user || !repo) {
    currentUrl = "";
    output.innerHTML = placeholderHTML;
    copyButton.disabled = true;
    return;
  }

  // Een repository met de naam <gebruikersnaam>.github.io staat op de hoofdlocatie
  const isUserSite = repo.toLowerCase() === `${user}.github.io`;
  currentUrl = isUserSite
    ? `https://${user}.github.io/`
    : `https://${user}.github.io/${repo}/`;

  output.textContent = currentUrl;
  copyButton.disabled = false;
}

async function copyUrl() {
  if (!currentUrl) return;

  try {
    await navigator.clipboard.writeText(currentUrl);
  } catch (error) {
    // Fallback voor browsers zonder clipboard-toegang
    const range = document.createRange();
    range.selectNodeContents(output);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    document.execCommand("copy");
    selection.removeAllRanges();
  }

  const original = copyButton.textContent;
  copyButton.textContent = "Gekopieerd ✓";
  setTimeout(() => {
    copyButton.textContent = original;
  }, 1800);
}

if (form) {
  userInput.addEventListener("input", update);
  repoInput.addEventListener("input", update);
  copyButton.addEventListener("click", copyUrl);
  form.addEventListener("submit", (event) => event.preventDefault());
  update();
}