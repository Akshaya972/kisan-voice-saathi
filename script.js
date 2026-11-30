
// ==========================================
// KISAN VOICE SAATHI
// Voice interaction and farming assistant
// ==========================================

const languageSelect = document.getElementById("language");
const micButton = document.getElementById("micButton");
const micStatus = document.getElementById("micStatus");
const questionInput = document.getElementById("question");
const askButton = document.getElementById("askButton");
const answerBox = document.getElementById("answer");
const speakButton = document.getElementById("speakButton");
const historyList = document.getElementById("history");

let currentAnswer = "";
let recognition = null;

// Language settings
const languageNames = {
    "ta-IN": "Tamil",
    "hi-IN": "Hindi",
    "te-IN": "Telugu",
    "en-IN": "English"
};

// Demo farming knowledge
const farmingAnswers = {
    rice: {
        en: "Yellow leaves in rice plants can be caused by nitrogen deficiency, water stress, pests or diseases. Check whether the yellowing starts from older or younger leaves. Inspect the roots and field for pests. Avoid applying fertilizer without identifying the cause. Consult your local agricultural officer if the problem spreads.",
        ta: "நெற்பயிரில் இலைகள் மஞ்சளாக மாறுவதற்கு நைட்ரஜன் குறைபாடு, நீர் பற்றாக்குறை, பூச்சிகள் அல்லது நோய்கள் காரணமாக இருக்கலாம். முதலில் எந்த இலைகள் மஞ்சளாகின்றன என்பதை கவனியுங்கள். காரணத்தை கண்டறியாமல் உரம் இட வேண்டாம். பிரச்சனை அதிகரித்தால் வேளாண்மை அலுவலரை அணுகவும்."
    },
    water: {
        en: "Water requirements depend on the crop, soil type and growth stage. Check soil moisture before irrigation. Avoid overwatering because it can damage roots and waste water. Use suitable irrigation methods such as drip irrigation where appropriate.",
        ta: "பயிரின் வகை, மண் மற்றும் வளர்ச்சி நிலையைப் பொறுத்து நீரின் தேவை மாறுபடும். நீர் பாய்ச்சுவதற்கு முன் மண்ணின் ஈரப்பதத்தை சரிபார்க்கவும். அதிகமாக நீர் பாய்ச்சுவதை தவிர்க்கவும்."
    },
    pest: {
        en: "Inspect both sides of leaves and the stems for insects, eggs and damage. Identify the pest before choosing a treatment. Use integrated pest management methods and seek local agricultural expert advice before applying pesticides.",
        ta: "இலைகளின் இருபுறங்களிலும் தண்டுகளிலும் பூச்சிகள் மற்றும் சேதங்கள் உள்ளனவா என்று பாருங்கள். பூச்சியை சரியாக கண்டறிந்த பிறகே கட்டுப்பாட்டு முறையை தேர்வு செய்யுங்கள். பூச்சிக்கொல்லி பயன்படுத்துவதற்கு முன் வேளாண்மை நிபுணரின் ஆலோசனையை பெறுங்கள்."
    },
    soil: {
        en: "To improve soil health, test the soil, add suitable organic matter, maintain crop rotation and avoid excessive fertilizer application. Choose fertilizers based on soil test results.",
        ta: "மண்ணின் ஆரோக்கியத்தை மேம்படுத்த மண் பரிசோதனை செய்யுங்கள். பொருத்தமான இயற்கை உரங்களை பயன்படுத்துங்கள். பயிர் சுழற்சி முறையை பின்பற்றுங்கள். மண் பரிசோதனை முடிவுகளுக்கு ஏற்ப உரமிடுங்கள்."
    },
    general: {
        en: "Welcome to Kisan Voice Saathi! I can help with crop diseases, irrigation, pest management and soil health. Please tell me your crop name and describe the problem in more detail.",
        ta: "கிசான் வாய்ஸ் சாதிக்கு வரவேற்கிறோம்! பயிர் நோய்கள், நீர்ப்பாசனம், பூச்சி கட்டுப்பாடு மற்றும் மண் ஆரோக்கியம் பற்றி உதவ முடியும். உங்கள் பயிரின் பெயரையும் பிரச்சனையையும் விரிவாக கூறுங்கள்."
    }
};

// Detect topic and generate a demo answer
function getFarmingAnswer(question, language) {
    const text = question.toLowerCase();

    let topic = "general";

    if (
        text.includes("rice") ||
        text.includes("paddy") ||
        text.includes("yellow") ||
        text.includes("நெல்") ||
        text.includes("மஞ்சள்")
    ) {
        topic = "rice";
    } else if (
        text.includes("water") ||
        text.includes("irrigation") ||
        text.includes("நீர்") ||
        text.includes("பாசனம்")
    ) {
        topic = "water";
    } else if (
        text.includes("pest") ||
        text.includes("insect") ||
        text.includes("பூச்சி")
    ) {
        topic = "pest";
    } else if (
        text.includes("soil") ||
        text.includes("மண்")
    ) {
        topic = "soil";
    }

    const answer = farmingAnswers[topic];

    if (language === "ta-IN") return answer.ta;

    return answer.en;
}

// Display answer
function displayAnswer(answer, question) {
    currentAnswer = answer;
    answerBox.textContent = answer;

    // Add question to recent history
    if (question) {
        const item = document.createElement("li");
        item.textContent = question;
        historyList.prepend(item);

        if (historyList.children.length > 5) {
            historyList.lastElementChild.remove();
        }
    }
}

// Handle typed questions
function askQuestion() {
    const question = questionInput.value.trim();

    if (!question) {
        answerBox.textContent =
            "Please type or speak your farming question first.";
        return;
    }

    const language = languageSelect.value;

    answerBox.textContent = "🌱 Kisan Saathi is preparing your answer...";

    const answer = getFarmingAnswer(question, language);

    setTimeout(() => {
        displayAnswer(answer, question);
    }, 600);
}

askButton.addEventListener("click", askQuestion);

// Enter a question using the feature buttons
document.querySelectorAll(".feature").forEach(button => {
    button.addEventListener("click", () => {
        questionInput.value = button.dataset.question;
        askQuestion();
    });
});

// Text-to-speech
speakButton.addEventListener("click", () => {
    if (!currentAnswer) {
        answerBox.textContent = "Please ask a question first.";
        return;
    }

    if (!("speechSynthesis" in window)) {
        answerBox.textContent =
            "Speech output is not supported by this browser.";
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(currentAnswer);
    speech.lang = languageSelect.value;
    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
});

// Voice recognition
const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
        micStatus.textContent = "Listening... Speak now!";
        micButton.classList.add("listening");
    };

    recognition.onresult = (event) => {
        const transcript =
            event.results[0][0].transcript;

        questionInput.value = transcript;
        micStatus.textContent = "Question captured successfully!";

        askQuestion();
    };

    recognition.onerror = (event) => {
        micStatus.textContent =
            "Voice error: " + event.error +
            ". Please try again or type your question.";

        micButton.classList.remove("listening");
    };

    recognition.onend = () => {
        micButton.classList.remove("listening");
    };

    micButton.addEventListener("click", () => {
        recognition.lang = languageSelect.value;

        try {
            recognition.start();
        } catch (error) {
            micStatus.textContent =
                "Microphone is busy. Please try again.";
        }
    });

} else {
    micStatus.textContent =
        "Voice recognition is unavailable. Please type your question.";
    micButton.disabled = true;
}

// Update language information
languageSelect.addEventListener("change", () => {
    const selectedLanguage = languageSelect.value;

    micStatus.textContent =
        "Selected language: " + languageNames[selectedLanguage];

    window.speechSynthesis?.cancel();
});

// Initial status
console.log("Kisan Voice Saathi initialized successfully!");
