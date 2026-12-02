# Grammar Fix AI

A beginner-friendly AI grammar correction website using a local Ollama model.

## Features

- Grammar correction
- Spelling and punctuation correction
- Formal rewriting
- Simple English rewriting
- Professional rewriting
- No database
- No API key
- AI runs locally through Ollama

## Requirements

- Windows/macOS/Linux
- Ollama
- A local Ollama model such as `gemma3:1b`

## Setup

1. Install Ollama.
2. Open Command Prompt.
3. Run:

   ollama pull gemma3:1b

4. Start Ollama if it is not already running.
5. Open `index.html` in a browser.

## Important

The website sends text only to the Ollama service running on your own computer:

http://localhost:11434

No external API key is used and no database is required.
