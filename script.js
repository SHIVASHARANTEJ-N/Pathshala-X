function showTypingAnimation() {
    const typingAnimation = document.getElementById('typing-animation');
    typingAnimation.innerHTML = 'AI is typing';
    let dots = 0;
    const interval = setInterval(() => {
        dots = (dots + 1) % 4;
        typingAnimation.innerHTML = 'AI is typing' + '.'.repeat(dots);
    }, 500);
    return interval;
}

async function generateExplanation() {
    const question = document.getElementById('question').value;
    const answer = document.getElementById('answer').value;

    const typingInterval = showTypingAnimation();
    const explanationContainer = document.getElementById('simplified-explanation');
    explanationContainer.innerHTML = '';

    try {
        const response = await fetch('http://localhost:3000/api/explain', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question, answer }),
        });

        if (!response.ok) throw new Error('Failed to fetch explanation');

        const data = await response.json();
        clearInterval(typingInterval);
        document.getElementById('typing-animation').innerHTML = '';
        explanationContainer.innerHTML = `<p id="original-explanation">${data.explanation}</p>`;
    } catch (error) {
        clearInterval(typingInterval);
        document.getElementById('typing-animation').innerHTML = '';
        explanationContainer.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
}

async function translateExplanation() {
    const explanation = document.getElementById('original-explanation')?.innerText;
    const language = document.getElementById('language').value;

    if (!explanation) {
        alert('Please generate explanation first.');
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/api/translate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: explanation, language }),
        });

        if (!response.ok) throw new Error('Translation failed');

        const data = await response.json();
        document.getElementById('simplified-explanation').innerHTML += `<p><b>Translated:</b> ${data.translatedText}</p>`;
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

function previewUpload() {
    const fileInput = document.getElementById('upload');
    const filePreview = document.getElementById('file-preview');
    filePreview.innerHTML = '';

    const file = fileInput.files[0];
    if (!file) return;

    if (file.type.startsWith('image/')) {
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        img.style.maxWidth = '100%';
        filePreview.appendChild(img);
    } else if (file.type === 'application/pdf') {
        const iframe = document.createElement('iframe');
        iframe.src = URL.createObjectURL(file);
        iframe.width = '100%';
        iframe.height = '400px';
        filePreview.appendChild(iframe);
    } else {
        filePreview.innerText = 'Unsupported file type.';
    }
}

async function generateVideo() {
    const explanation = document.getElementById('original-explanation')?.innerText;
    if (!explanation) {
        alert('Please generate explanation first.');
        return;
    }

    const videoOutput = document.getElementById('video-output');
    videoOutput.innerHTML = 'Generating video...';

    try {
        const response = await fetch('http://localhost:3000/api/video', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: explanation }),
        });

        if (!response.ok) throw new Error('Video generation failed');

        const data = await response.json();
        videoOutput.innerHTML = `<video controls src="${data.videoUrl}" width="100%"></video>`;
    } catch (error) {
        videoOutput.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
}
