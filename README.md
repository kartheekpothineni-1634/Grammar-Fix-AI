
# Grammar Fix AI

Grammar Fix AI is a beginner friendly AI powered grammar correction website that helps users improve their English writing using a locally running Ollama language model.

## Project Overview

The application allows users to enter text, identify grammatical mistakes, correct spelling and punctuation, and rewrite sentences in different writing styles.

It uses a locally installed AI model through Ollama without requiring paid API keys or a cloud based AI service.

## Features

- Grammar Correction
- Spelling Correction
- Punctuation Correction
- Formal Rewriting
- Simple English Rewriting
- Professional Rewriting
- Sentence Structure Improvement
- Local AI Processing
- No Database Required
- No API Key Required
- Beginner Friendly Interface
- Privacy Focused Processing

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Ollama
- Gemma 3:1B
- REST API
- Fetch API

## Requirements

- Windows, macOS, or Linux
- Modern web browser
- Ollama installed
- Sufficient RAM and storage
- Internet connection for initial model download

## Installation and Setup

### Step 1: Install Ollama

Download Ollama from:

https://ollama.com/

Install it on your computer.

### Step 2: Download the AI Model

Open Command Prompt or Terminal and execute:

```bash
ollama pull gemma3:1b
```

### Step 3: Verify Model Installation

Run the following command:

```bash
ollama list
```

### Step 4: Start Ollama

Start the Ollama application.

Alternatively, execute:

```bash
ollama serve
```

If Ollama is already running, another server does not need to be started.

### Step 5: Run the Website

1. Open the project folder.
2. Locate `index.html`.
3. Open it using your browser.
4. Make sure Ollama is running.
5. Start using Grammar Fix AI.

## Project Structure

```text
Grammar-Fix-AI/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## File Description

### index.html

Contains the website structure, text input area, buttons, and output sections.

### style.css

Controls the website design, colors, fonts, spacing, and responsive layout.

### script.js

Handles user interactions, sends requests to Ollama, processes AI responses, and displays corrected text.

### README.md

Contains project documentation, installation instructions, features, and usage information.

## How It Works

1. User enters a sentence.
2. JavaScript collects the input.
3. The selected correction instruction is prepared.
4. A request is sent to the local Ollama API.
5. Ollama processes the input using Gemma 3:1B.
6. The AI generates corrected text.
7. The corrected result is displayed on the website.

## Ollama API Endpoint

```text
http://localhost:11434/api/generate
```

## Example API Request

```javascript
fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        model: "gemma3:1b",
        prompt: "Correct the grammar: She don't like cricket.",
        stream: false
    })
});
```

## Example Input and Output

### Example 1

**Input:**

```text
She don't like playing cricket.
```

**Output:**

```text
She doesn't like playing cricket.
```

### Example 2

**Input:**

```text
I has completed my assignment yesterday.
```

**Output:**

```text
I completed my assignment yesterday.
```

### Example 3

**Input:**

```text
He go to college every day.
```

**Output:**

```text
He goes to college every day.
```

## Privacy and Security

- Text is processed through the local Ollama service.
- No external AI API key is required.
- No database is required.
- No cloud AI subscription is necessary.
- User text does not need to be uploaded to an external AI platform.

Note: Privacy depends on the application's actual implementation and configuration.

## Advantages

- Free to use after setup.
- Easy to use interface.
- Local AI model execution.
- Multiple rewriting options.
- Helps students improve English.
- No paid API subscription.
- Useful for everyday communication.

## Limitations

- Ollama must be installed.
- Requires sufficient system resources.
- Response speed depends on computer performance.
- AI generated corrections may occasionally be inaccurate.
- Internet is required for the initial model download.
- Grammar correction requires the local Ollama service to be running.

## Troubleshooting

### 1. Ollama Connection Error

Make sure Ollama is running.

Check:

```text
http://localhost:11434
```

### 2. Model Not Found

Execute:

```bash
ollama pull gemma3:1b
```

### 3. Slow Response

- Close unnecessary applications.
- Check available RAM.
- Try shorter sentences.
- Verify that the model is installed correctly.

### 4. Browser Connection Error

Check Ollama's browser access and CORS configuration. You may need to run the website through a local development server.

## Future Enhancements

- Grammar mistake explanations.
- Grammar scoring system.
- Vocabulary improvement suggestions.
- Word and character counter.
- Copy corrected text button.
- Dark mode.
- Multiple language support.
- Voice input.
- PDF download option.
- Correction history.
- Advanced writing suggestions.

## Learning Outcomes

Through this project, students can learn:

- Frontend web development.
- HTML, CSS, and JavaScript integration.
- REST API communication.
- Local AI model integration.
- Prompt engineering.
- Fetch API.
- Asynchronous JavaScript.
- API response handling.
- Practical AI application development.

## Conclusion

Grammar Fix AI demonstrates how artificial intelligence can be integrated into a simple web application using locally running language models.

It provides an affordable and privacy conscious solution for improving grammar, spelling, punctuation, and writing quality.

The project combines frontend development, REST APIs, and local AI technologies to create a practical real world application.

## Project Information

- Project Name: Grammar Fix AI
- Category: Artificial Intelligence / Web Development
- Frontend: HTML, CSS, JavaScript
- AI Framework: Ollama
- AI Model: Gemma 3:1B
- Database: Not Required
- API Key: Not Required
- Project Status: Development Project
