# AI Autocomplete Chrome Extension

## Description

AI Autocomplete Chrome Extension provides intelligent inline text completion for text fields and textareas on any website.

As users type, the extension generates AI-powered suggestions and displays them inline. Users can press the **Tab** key to accept the suggested completion.

---

## Features

- AI-powered autocomplete suggestions
- Inline text completion while typing
- Press **Tab** to accept suggestions
- Works on textareas and input fields
- Handles cursor position
- Handles scrolling and window resizing
- Debounced requests for improved performance
- Background Service Worker for AI requests

---

## Technologies Used

- JavaScript
- HTML
- CSS
- Chrome Extension Manifest V3
- Chrome Content Scripts
- Background Service Worker
- Groq API (Llama 3.3 70B)

---

## Installation

1. Clone or download the repository.
2. Open Google Chrome.
3. Go to `chrome://extensions`.
4. Enable **Developer Mode**.
5. Click **Load unpacked**.
6. Select the project folder.
7. Add your own Groq API key inside `background.js`.
8. Open any website with a text field and start typing.

---

## How It Works

1. The content script detects typing inside text fields.
2. After a short delay (debounce), the text is sent to the background service worker.
3. The background script requests a completion from the Groq AI API.
4. The suggestion is displayed inline.
5. Pressing **Tab** inserts the suggestion into the text field.

---

## Future Improvements

- Support contenteditable elements (Gmail, Notion, Google Docs)
- Improve AI suggestion quality
- Add extension settings page
- Improve undo/redo support
- Cache AI responses to reduce latency

---




## Skills Learned

- JavaScript
- HTML
- CSS
- Chrome Extension Manifest V3
- Content Scripts
- Background Service Workers
- DOM Manipulation
- REST API Integration
- Groq AI API
- Event Handling
- Debouncing

## Challenges

- Matching the suggestion overlay with the textarea styling.
- Handling cursor position correctly.
- Accepting suggestions using the Tab key.
- Reducing unnecessary AI requests using debounce.
- Communicating between the Content Script and the Background Service Worker.

#Demo Link : 
https://drive.google.com/file/d/16uevn81Lv64UGn8X5XsDxTCM6WIFyPVw/view
