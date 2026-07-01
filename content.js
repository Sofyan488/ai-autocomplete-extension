console.log("content.js is working");

let activeElement = null;
let currentSuggestion = "";
let debounceTimer = null;

const suggestionBox = document.createElement("div");
suggestionBox.className = "ai-suggestion";
document.body.appendChild(suggestionBox);

function fakeAIResponse(text) {
  if (!text.trim()) return "";

  const lowerText = text.toLowerCase().trim();

 
  if (lowerText.includes("how are you today")) {
    return "";
  }

  if (lowerText.endsWith("hello") || lowerText.endsWith("hel")) {
    return " how are you today?";
  }

  if (lowerText.endsWith("i want")) {
    return " to improve my writing using AI.";
  }

  return " this is an AI autocomplete suggestion.";
}

function isTextField(element) {
  return (
    element &&
    (element.tagName === "TEXTAREA" ||
      (element.tagName === "INPUT" &&
        ["text", "search", "email", "url"].includes(element.type)))
  );
}

function positionSuggestionBox(element) {
  const rect = element.getBoundingClientRect();
  const style = window.getComputedStyle(element);

  suggestionBox.style.left = `${rect.left + window.scrollX}px`;
  suggestionBox.style.top = `${rect.top + window.scrollY}px`;
  suggestionBox.style.width = `${rect.width}px`;
  suggestionBox.style.height = `${rect.height}px`;

  suggestionBox.style.fontFamily = style.fontFamily;
  suggestionBox.style.fontSize = style.fontSize;
  suggestionBox.style.fontWeight = style.fontWeight;
  suggestionBox.style.lineHeight = style.lineHeight;
  suggestionBox.style.padding = style.padding;
  suggestionBox.style.border = style.border;
  suggestionBox.style.boxSizing = style.boxSizing;
}

function updateSuggestion(element) {
  activeElement = element;

  const text = element.value;
  const cursorPosition = element.selectionStart;

  if (cursorPosition !== text.length) {
    currentSuggestion = "";
    suggestionBox.textContent = "";
    return;
  }

  currentSuggestion = fakeAIResponse(text);

  if (!currentSuggestion) {
    suggestionBox.textContent = "";
    return;
  }

  positionSuggestionBox(element);
  suggestionBox.textContent = text + currentSuggestion;
}

document.addEventListener("input", (event) => {
  const element = event.target;

  if (!isTextField(element)) return;

  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    updateSuggestion(element);
  }, 1000); // تأخير ثانية كاملة
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Tab" && activeElement && currentSuggestion) {
    event.preventDefault();

    const start = activeElement.selectionStart;
    const end = activeElement.selectionEnd;
    const value = activeElement.value;

    activeElement.value =
      value.slice(0, start) + currentSuggestion + value.slice(end);

    const newCursorPosition = start + currentSuggestion.length;
    activeElement.selectionStart = newCursorPosition;
    activeElement.selectionEnd = newCursorPosition;

    currentSuggestion = "";
    suggestionBox.textContent = "";

    activeElement.dispatchEvent(new Event("input", { bubbles: true }));
  }
});

document.addEventListener("selectionchange", () => {

});

window.addEventListener("scroll", () => {
  if (activeElement) {
    positionSuggestionBox(activeElement);
  }
});

window.addEventListener("resize", () => {
  if (activeElement) {
    positionSuggestionBox(activeElement);
  }
});

document.addEventListener("blur", () => {
  currentSuggestion = "";
  suggestionBox.textContent = "";
}, true);