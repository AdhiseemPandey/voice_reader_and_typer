// --- Speech Recognition Setup ---
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
const micButton = document.getElementById('micButton');
const outputText = document.getElementById('outputText');
let isListening = false;

// --- Text-to-Speech Setup ---
const speechSynthesis = window.speechSynthesis;
const speakerButton = document.getElementById('speakerButton');
let isSpeaking = false;

// Check for browser support
if (!SpeechRecognition || !speechSynthesis) {
    alert('Sorry, your browser does not support the Web Speech API. Try using Google Chrome or Microsoft Edge.');
}

// --- Recognition Logic ---
recognition.continuous = true;
recognition.lang = 'en-US';
recognition.interimResults = true;

recognition.onstart = () => {
    isListening = true;
    micButton.classList.add('listening');
};

recognition.onend = () => {
    isListening = false;
    micButton.classList.remove('listening');
};

recognition.onresult = (event) => {
    let interimTranscript = '';
    let finalTranscript = '';
    for (let i = 0; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
            finalTranscript += transcript;
        } else {
            interimTranscript += transcript;
        }
    }
    outputText.textContent = finalTranscript + interimTranscript;
};

// --- Click Handler for Mic Button ---
micButton.addEventListener('click', () => {
    if (isListening) {
        recognition.stop();
    } else {
        recognition.start();
    }
});

// --- Click Handler for Speaker Button ---
speakerButton.addEventListener('click', () => {
    const textToSpeak = outputText.textContent;
    
    // Check if there's text and it's not the placeholder
    if (textToSpeak && textToSpeak !== '...your speech will appear here.') {
        if (isSpeaking) {
            // If currently speaking, stop it
            speechSynthesis.cancel();
        } else {
            // Otherwise, start speaking
            const utterance = new SpeechSynthesisUtterance(textToSpeak);
            
            // This event fires when speaking is finished
            utterance.onend = () => {
                isSpeaking = false;
                speakerButton.classList.remove('speaking');
            };
            
            speechSynthesis.speak(utterance);
            isSpeaking = true;
            speakerButton.classList.add('speaking');
        }
    }
});

// Safety check to reset speaker button if speech is cancelled midway
speechSynthesis.onvoiceschanged = () => {
  if (!speechSynthesis.speaking) {
    isSpeaking = false;
    speakerButton.classList.remove('speaking');
  }
};