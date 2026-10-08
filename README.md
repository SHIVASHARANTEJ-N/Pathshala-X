# Pathshala-X

A learning assistant for students. A student enters a question and an answer, and Pathshala-X explains the answer in simple words, translates the explanation into the student's own language, and turns it into a short narrated video.

## Features

- **AI explanation.** Sends the question and answer to an AI model and shows a clear explanation, with a typing indicator while it loads.
- **Translation.** Translates the explanation into the language the student picks and shows it under the original.
- **Video explanation.** Converts the explanation into speech and builds a short video that plays inside the page.
- **File preview.** Shows a preview of an uploaded image or PDF before it is used.

## How it works

The project has two parts:

1. **Front end** (`index.html`, `style.css`, `script.js`). A single page that collects the question and answer and shows the results.
2. **API server** (Node.js with Express, port 3000). The front end calls three endpoints on it:

   | Endpoint | What it does |
   |---|---|
   | `POST /api/explain` | Returns an AI explanation of the answer |
   | `POST /api/translate` | Translates the explanation into the chosen language |
   | `POST /api/video` | Creates a narrated video of the explanation and returns its URL |

The server reaches the AI models through the OpenRouter API. Speech is generated with gTTS, and the video is put together with FFmpeg.

## Built with

- HTML, CSS, JavaScript
- Tailwind CSS
- Node.js and Express
- OpenRouter API
- gTTS and FFmpeg (through `fluent-ffmpeg`)
- Multer and `pdf-parse` for file uploads and PDF text

## How to run

1. Clone the repository:

   ```
   git clone https://github.com/SHIVASHARANTEJ-N/Pathshala-X.git
   cd Pathshala-X
   ```

2. Install the dependencies:

   ```
   npm install
   ```

3. Get an API key from [OpenRouter](https://openrouter.ai) and give it to the server as an environment variable. Do not write the key into any file that is committed.

4. Start the API server on port 3000, then open `index.html` in a browser.

## Author

Shiva Sharan Tej Nallamalli

- GitHub: [SHIVASHARANTEJ-N](https://github.com/SHIVASHARANTEJ-N)
- LinkedIn: [shiva-sharan-tej-nallamalli](https://www.linkedin.com/in/shiva-sharan-tej-nallamalli/)
