# AI Email Writer Assistant 📧🤖

A sophisticated full-stack productivity tool that integrates generative AI directly into the Gmail interface. This project features a **Chrome Extension** for seamless DOM injection, a **React Dashboard** for standalone use, and a **Spring Boot Microservice** to securely communicate with the Google Gemini AI API.

---

## ✨ Key Features

* **🎯 Gmail Integration:** Uses `MutationObserver` to dynamically inject "AI-Reply" buttons and tone selectors into the Gmail compose window.
* **🎭 Customizable Tones:** Allows users to choose from **Professional**, **Friendly**, **Casual**, or **Urgent** tones to tailor the AI's response.
* **🛡️ Secure API Proxy:** A Spring Boot backend hides sensitive AI API keys from the client-side, preventing exposure in the browser.
* **🔍 Intelligent Context Scraping:** Automatically extracts the content of the email you are replying to from the Gmail DOM to provide context to the LLM.
* **💻 Cross-Platform UI:** Includes a standalone React application built with Material UI for manual email generation.

---

## 🛠️ Tech Stack

* **Backend:** Java 21, Spring Boot, Spring Web (REST API), Jackson.
* **Frontend:** React.js, Material UI (MUI), Axios.
* **Browser Extension:** JavaScript (Manifest V3), Chrome Extensions API, CSS.
* **AI Engine:** Google Gemini 1.5 Flash API.

---

## 🏗️ System Architecture

1.  **Chrome Extension:** Monitors the Gmail DOM for reply/compose windows. Upon detection, it injects a tone selector and an "AI-Reply" button.
2.  **Spring Boot Server:** Receives the email content and tone. It constructs a structured prompt and calls the Gemini API.
3.  **Gemini AI:** Processes the prompt and returns a contextually relevant email draft.
4.  **Injection:** The extension receives the text and uses `document.execCommand('insertText')` to paste the reply into the Gmail textbox.

## 📥 Installation & Setup

### 1. Backend (Spring Boot)
```bash
# Navigate to backend folder
cd backend-folder

# Run the application using Maven
./mvnw spring-boot:run
```
### 2.Chrome Extension

1. Open Chrome and go to chrome://extensions.

2. Enable Developer Mode.

3. Click Load Unpacked and select the folder containing manifest.json.

### 3. Frontend (React)
```bash
# Navigate to frontend folder
cd frontend-folder

# Install and start
npm install
npm run dev
```
## 🧠 Technical Challenges Overcome

*  CORS Management: Configured Spring Boot @CrossOrigin to allow secure communication between mail.google.com and localhost.
*  Dynamic DOM Observation: Solved Gmail's asynchronous UI loading by implementing a MutationObserver targeting specific toolbar classes (.btC, .aDh).
*  Text Injection: Utilized insertText commands to interact with Gmail's contenteditable areas while preserving "Undo" history.


## 🗺️ Future Roadmap
* **📧 Multi-Language Support:** Translation capabilities for global communication.

* **🧠 Contextual Threading:** Reading previous messages in a thread for better accuracy.

* **🛡️ PII Masking:** Automatically redacting sensitive info before sending data to the AI
  
