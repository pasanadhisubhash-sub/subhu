# AI Summarizer CLI Tool

## Overview
A simple CLI tool that converts unstructured text into a structured summary using an LLM API.

## Tech Stack
- Node.js
- Axios
- OpenAI API

## How to Run

npm install
cp .env.example .env
# add your API key

node index.js "your text here"

## LLM Choice
Used OpenAI API for reliable structured output and easy integration.

## Prompt Design
The prompt enforces:
- strict JSON format
- fixed number of key points
- controlled sentiment labels

## Trade-offs
- No file input (CLI text only for simplicity)
- Minimal error handling
- No UI (focused on core logic)

## Future Improvements
- File input support
- Batch processing
- Web UI
- Better validation

## Example Output

Summary:
AI is transforming industries by improving efficiency.

Key Points:
1. Automation increases productivity
2. Reduces manual effort
3. Used across sectors

Sentiment:
positive
