const display = document.querySelector(".qn");
const score = document.querySelector(".scoreObtained");
const scoreObt = document.querySelector(".score");
const startGame = document.querySelector(".startGame");
const startUp = document.querySelector(".startUp");
const option = document.querySelectorAll(".option");
const logo = document.querySelectorAll(".title");
const quizSet = [
    {
        "question": "Which country won the 2022 FIFA World Cup?",
        "options": ["Germany", "France", "Argentina", "Brazil"],
        "answer": 2,
        "explanation": "Argentina won the 2022 FIFA World Cup by defeating France in the final."
    },
    {
        "question": "What is the capital of Australia?",
        "options": ["Brisbane", "Sydney", "Canberra", "Melbourne"],
        "answer": 2,
        "explanation": "Canberra is the capital city of Australia."
    },
    {
        "question": "Who is the current CEO of Microsoft?",
        "options": ["Satya Nadella", "Sundar Pichai", "Tim Cook", "Elon Musk"],
        "answer": 0,
        "explanation": "Satya Nadella is the CEO of Microsoft."
    },
    {
        "question": "Which element has the atomic number 1?",
        "options": ["Oxygen", "Helium", "Carbon", "Hydrogen"],
        "answer": 3,
        "explanation": "Hydrogen has the atomic number 1."
    },
    {
        "question": "What is the largest ocean on Earth?",
        "options": ["Arctic", "Atlantic", "Pacific", "Indian"],
        "answer": 2,
        "explanation": "The Pacific Ocean is the largest ocean on Earth."
    },
    {
        "question": "Which programming language is known for web development?",
        "options": ["JavaScript", "Java", "Python", "C++"],
        "answer": 0,
        "explanation": "JavaScript is widely used for web development."
    },
    {
        "question": "What is the square root of 81?",
        "options": ["8", "7", "9", "10"],
        "answer": 2,
        "explanation": "The square root of 81 is 9."
    },
    {
        "question": "Which planet is closest to the Sun?",
        "options": ["Mars", "Venus", "Earth", "Mercury"],
        "answer": 3,
        "explanation": "Mercury is the closest planet to the Sun."
    },
    {
        "question": "What does CPU stand for?",
        "options": ["Computer Power Unit", "Central Processing Unit", "Core Processing Unit", "Control Panel Utility"],
        "answer": 1,
        "explanation": "CPU stands for Central Processing Unit."
    },
    {
        "question": "Which country is famous for the Eiffel Tower?",
        "options": ["France", "Germany", "Spain", "Italy"],
        "answer": 0,
        "explanation": "The Eiffel Tower is located in Paris, France."
    },
    {
        "question": "Which vitamin is produced when skin is exposed to sunlight?",
        "options": ["Vitamin D", "Vitamin A", "Vitamin C", "Vitamin B"],
        "answer": 0,
        "explanation": "Vitamin D is produced when skin is exposed to sunlight."
    },
    {
        "question": "What is the chemical formula for table salt?",
        "options": ["H2O", "KCl", "NaCl", "CaCO3"],
        "answer": 2,
        "explanation": "Table salt is chemically known as sodium chloride (NaCl)."
    },
    {
        "question": "Which continent has the most countries?",
        "options": ["Europe", "Africa", "Asia", "South America"],
        "answer": 1,
        "explanation": "Africa has the most countries among all continents."
    },
    {
        "question": "Who invented the telephone?",
        "options": ["Nikola Tesla", "Alexander Graham Bell", "Isaac Newton", "Thomas Edison"],
        "answer": 1,
        "explanation": "Alexander Graham Bell is credited with inventing the telephone."
    },
    {
        "question": "Which gas is essential for human respiration?",
        "options": ["Nitrogen", "Hydrogen", "Oxygen", "Carbon Dioxide"],
        "answer": 2,
        "explanation": "Humans need oxygen to breathe."
    },
    {
        "question": "What is the currency of Japan?",
        "options": ["Euro", "Dollar", "Yen", "Won"],
        "answer": 2,
        "explanation": "The currency of Japan is the Yen."
    },
    {
        "question": "Which organ is responsible for pumping blood?",
        "options": ["Heart", "Liver", "Brain", "Lungs"],
        "answer": 0,
        "explanation": "The heart pumps blood throughout the body."
    },
    {
        "question": "Which app is primarily used for video conferencing?",
        "options": ["Slack", "Telegram", "Zoom", "WhatsApp"],
        "answer": 2,
        "explanation": "Zoom is widely used for video conferencing."
    },
    {
        "question": "Which year did the COVID-19 pandemic begin?",
        "options": ["2020", "2018", "2021", "2019"],
        "answer": 3,
        "explanation": "COVID-19 was first identified in late 2019."
    },
    {
        "question": "Which instrument is used to measure atmospheric pressure?",
        "options": ["Hygrometer", "Barometer", "Altimeter", "Thermometer"],
        "answer": 1,
        "explanation": "A barometer is used to measure atmospheric pressure."
    }
];
let correctAnswers = 0;
let count = 0;
startGame.addEventListener("click", () => {
    option.forEach(opt => {
        opt.style.display = "flex";
        display.style.display = "block"
        startGame.style.display = "none"
        startUp.style.display = "none";
        scoreObt.style.display = "block";
        // logo.style.paddingTop = "60px";
    });
    loadQn(); // Also start the quiz here
});
console.log(quizSet[count].question);
const loadQn = () => {

    display.innerText = quizSet[count].question;
    option.forEach((element, i) => {
        element.innerText = quizSet[count].options[i];
    })
}
option.forEach((element, i) => {
    element.addEventListener("click", () => {
        const correctIndex = quizSet[count].answer;
        if (i === correctIndex) {
            correctAnswers++;
            score.innerText = correctAnswers;

        }
        if (quizSet.length - 1 > count) {

            count++;
            loadQn();
        } else {
            alert("Finished")
            option.forEach(opt => opt.style.display = "none");
            display.innerText = `Your ${correctAnswers} answers are correct`;

        };
    });
});
