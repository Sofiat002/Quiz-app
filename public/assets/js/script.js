const questions = [
    {
        question: "Which is the largest animal in the world?",
        answers: [
            { text: "Shark", correct: false },
            { text: "Blue Whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Hippo", correct: false }
        ]
    },
    {
        question: "Which is the fastest land animal?",
        answers: [
            { text: "Lion", correct: false },
            { text: "Cheetah", correct: true },
            { text: "Horse", correct: false },
            { text: "Leopard", correct: false }
        ]
    },
    {
        question: "What do we call animals that eat only plants?",
        answers: [
            { text: "omnivores", correct: false },
            { text: "Carnivores", correct: false },
            { text: "Herbivores", correct: true },
            { text: "insectivores", correct: false }
        ]
    },
    {
        question: "Which ocean is the largest?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Artic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true }
        ]
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        answers: [
            { text: "Oxygen", correct: false },
            { text: "Carbon dioxide", correct: true },
            { text: "Nitrogen", correct: false },
            { text: "Hydrogen", correct: false }
        ]
    },
    {
        question: "What does 'HTML' stand for?",
        answers: [
            { text: "Hyper Trainer Marking Language", correct: false },
            { text: "High Transfer Media Link", correct: false },
            { text: "Hyper Text Markup Language", correct: true },
            { text: "Hyperlink and Text Mark Language", correct: false }
        ]
    },
    {
    question: "What year did Nigeria gain independence?",
    answers: [
        { text: "1957", correct: false },
        { text: "1960", correct: true },
        { text: "1963", correct: false },
        { text: "1970", correct: false }
    ]
},
{
    question: "Which of these is NOT a programming language?",
    answers: [
        { text: "Python", correct: false },
        { text: "Java", correct: false },
        { text: "HTML", correct: true },
        { text: "C++", correct: false }
    ]
},
    {
        question: "Which CSS property is used to change the text color?",
        answers: [
            { text: "font-style", correct: false },
            { text: "text-color", correct: false },
            { text: "color", correct: true },
            { text: "font-color", correct: false }
        ]
    },
    {
        question: "In JavaScript, which keyword is used to declare a variable?",
        answers: [
            { text: "var", correct: false },
            { text: "let", correct: false },
            { text: "const", correct: false },
            { text: "All of the above", correct: true }
        ]
    }
];

const questionTexts = document.getElementById("quest");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("nexts");

let currentQuestionIndex = 0;
let score = 0; 

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0; 
    nextButton.textContent = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    questionTexts.textContent =
        (currentQuestionIndex + 1) + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");

        if (answer.correct) {
            button.dataset.correct = "true";
        }

        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    answerButtons.innerHTML = "";
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const correct = selectedBtn.dataset.correct === "true";

    if (correct) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(btn => {
        btn.disabled = true;

        if (btn.dataset.correct === "true") {
            btn.classList.add("correct");
        }
    });

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        questionTexts.textContent = 
            `Quiz Completed 🎉 
            You scored ${score} out of ${questions.length}`;
        answerButtons.innerHTML = "";
        nextButton.textContent = "Restart";
        nextButton.style.display = "block";
        nextButton.onclick = startQuiz;
    }
});

startQuiz();

