
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobil menyu
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Test sualları
const questions = [
    {
        question: "HTML nə üçün istifadə olunur?",
        options: [
            "Veb səhifənin strukturunu yaratmaq üçün",
            "Veb səhifənin rənglərini dəyişmək üçün",
            "Məlumatları saxlamaq üçün",
            "Kompüteri idarə etmək üçün"
        ],
        correct: 0,
        explanation: "HTML veb səhifənin əsas strukturunu və məzmununu yaradır."
    },
    {
        question: "CSS-in əsas vəzifəsi nədir?",
        options: [
            "Məlumatları hesablamaq",
            "Səhifənin görünüşünü tərtib etmək",
            "Server yaratmaq",
            "Faylları yükləmək"
        ],
        correct: 1,
        explanation: "CSS səhifənin rəngini, ölçüsünü, şriftini və yerləşməsini tənzimləyir."
    },
    {
        question: "JavaScript nə üçün istifadə olunur?",
        options: [
            "Yalnız mətn yazmaq üçün",
            "Şəkil çəkmək üçün",
            "Veb səhifəyə interaktivlik əlavə etmək üçün",
            "Domen adı almaq üçün"
        ],
        correct: 2,
        explanation: "JavaScript düymələr, menyular, testlər və digər interaktiv funksiyaları təmin edir."
    },
    {
        question: "Domen adı nədir?",
        options: [
            "Saytın internetdəki adıdır",
            "Saytın dizaynıdır",
            "Proqramlaşdırma dilidir",
            "Şəkil formatıdır"
        ],
        correct: 0,
        explanation: "Domen adı istifadəçilərin sayta daxil olmaq üçün yazdığı ünvandır."
    },
    {
        question: "GitHub Pages nə üçün istifadə olunur?",
        options: [
            "Video redaktə etmək üçün",
            "Veb saytı internetdə yayımlamaq üçün",
            "Kompüterin yaddaşını artırmaq üçün",
            "Şəkilləri çəkmək üçün"
        ],
        correct: 1,
        explanation: "GitHub Pages HTML, CSS və JavaScript əsaslı saytları internetdə yayımlamağa imkan verir."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionNumber = document.getElementById("questionNumber");
const scoreElement = document.getElementById("score");
const progress = document.getElementById("progress");
const questionElement = document.getElementById("question");
const quizOptions = document.getElementById("quizOptions");
const quizResult = document.getElementById("quizResult");
const nextQuestion = document.getElementById("nextQuestion");
const quizFinish = document.getElementById("quizFinish");
const finalScore = document.getElementById("finalScore");
const restartQuiz = document.getElementById("restartQuiz");

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionNumber.textContent = `Sual ${currentQuestion + 1}/${questions.length}`;
    scoreElement.textContent = score;
    questionElement.textContent = q.question;
    progress.style.width = `${(currentQuestion / questions.length) * 100}%`;

    quizOptions.innerHTML = "";
    quizResult.textContent = "";
    nextQuestion.disabled = true;
    nextQuestion.hidden = false;
    quizFinish.hidden = true;

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("quiz-option");

        button.addEventListener("click", () => checkAnswer(index, button));

        quizOptions.appendChild(button);
    });
}

function checkAnswer(selectedIndex, selectedButton) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];
    const buttons = quizOptions.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === q.correct) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === q.correct) {
        score++;
        quizResult.textContent = "Düzgün cavab! " + q.explanation;
    } else {
        selectedButton.classList.add("wrong");
        quizResult.textContent = "Yanlış cavab. " + q.explanation;
    }

    scoreElement.textContent = score;
    progress.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
    nextQuestion.disabled = false;
}

nextQuestion.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
});

function finishQuiz() {
    questionElement.hidden = true;
    quizOptions.hidden = true;
    quizResult.hidden = true;
    nextQuestion.hidden = true;

    questionNumber.textContent = "Test tamamlandı";
    progress.style.width = "100%";

    finalScore.textContent = `${score} / ${questions.length}`;
    quizFinish.hidden = false;
}

restartQuiz.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;

    questionElement.hidden = false;
    quizOptions.hidden = false;
    quizResult.hidden = false;

    showQuestion();
});

// İlk sualı göstər
showQuestion();
