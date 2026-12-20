// ALL SPACE QUESTIONS


// ALL SPACE QUESTIONS - 40 QUESTIONS

const questions = [

{
question: "Which planet is known as the Red Planet?",
options: ["Venus", "Mars", "Jupiter", "Saturn"],
answer: "Mars"
},
{
question: "What is the largest planet in our Solar System?",
options: ["Earth", "Neptune", "Jupiter", "Saturn"],
answer: "Jupiter"
},
{
question: "Which star is closest to Earth?",
options: ["Sirius", "Polaris", "Sun", "Vega"],
answer: "Sun"
},
{
question: "How many planets are in our Solar System?",
options: ["7", "8", "9", "10"],
answer: "8"
},
{
question: "Which planet is famous for its rings?",
options: ["Mars", "Saturn", "Mercury", "Earth"],
answer: "Saturn"
},
{
question: "What is the natural satellite of Earth?",
options: ["Moon", "Titan", "Europa", "Phobos"],
answer: "Moon"
},
{
question: "Which planet is closest to the Sun?",
options: ["Venus", "Earth", "Mercury", "Mars"],
answer: "Mercury"
},
{
question: "What galaxy do we live in?",
options: ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"],
answer: "Milky Way"
},
{
question: "Which planet has the Great Red Spot?",
options: ["Neptune", "Jupiter", "Uranus", "Saturn"],
answer: "Jupiter"
},
{
question: "What do astronauts wear in space?",
options: ["Diving Suit", "Spacesuit", "Raincoat", "Lab Coat"],
answer: "Spacesuit"
},
{
question: "Which planet rotates on its side?",
options: ["Earth", "Uranus", "Mars", "Venus"],
answer: "Uranus"
},
{
question: "Which planet is the hottest in our Solar System?",
options: ["Mercury", "Venus", "Mars", "Jupiter"],
answer: "Venus"
},
{
question: "What is the center of our Solar System?",
options: ["Earth", "Moon", "Sun", "Jupiter"],
answer: "Sun"
},
{
question: "Which planet is known as the Blue Planet?",
options: ["Neptune", "Earth", "Uranus", "Venus"],
answer: "Earth"
},
{
question: "What force keeps planets in orbit around the Sun?",
options: ["Magnetism", "Gravity", "Friction", "Electricity"],
answer: "Gravity"
},
{
question: "Which is the smallest planet in our Solar System?",
options: ["Mars", "Mercury", "Venus", "Earth"],
answer: "Mercury"
},
{
question: "What is a shooting star actually called?",
options: ["Meteor", "Asteroid", "Comet", "Satellite"],
answer: "Meteor"
},
{
question: "Which planet has the most prominent ring system?",
options: ["Earth", "Mars", "Saturn", "Neptune"],
answer: "Saturn"
},
{
question: "What is the name of the first artificial satellite?",
options: ["Apollo 11", "Sputnik 1", "Voyager 1", "Hubble"],
answer: "Sputnik 1"
},
{
question: "Which planet has the longest day (rotation period)?",
options: ["Mars", "Venus", "Jupiter", "Earth"],
answer: "Venus"
},

// NEW QUESTIONS (21-40)

{
question: "Which planet is farthest from the Sun?",
options: ["Saturn", "Uranus", "Neptune", "Jupiter"],
answer: "Neptune"
},
{
question: "Who was the first human to travel into space?",
options: ["Neil Armstrong", "Yuri Gagarin", "Buzz Aldrin", "John Glenn"],
answer: "Yuri Gagarin"
},
{
question: "What is the name of NASA's famous space telescope launched in 1990?",
options: ["Kepler", "Hubble", "James Webb", "Spitzer"],
answer: "Hubble"
},
{
question: "Which planet is known for having a blue appearance due to methane?",
options: ["Mars", "Neptune", "Mercury", "Venus"],
answer: "Neptune"
},
{
question: "What is the name of the first human-made object to reach the Moon?",
options: ["Luna 2", "Apollo 11", "Sputnik 1", "Voyager 2"],
answer: "Luna 2"
},
{
question: "Which space agency is responsible for India's space missions?",
options: ["NASA", "ESA", "ISRO", "JAXA"],
answer: "ISRO"
},
{
question: "What is the name of the largest moon of Saturn?",
options: ["Europa", "Titan", "Ganymede", "Callisto"],
answer: "Titan"
},
{
question: "Which planet has the most moons currently confirmed?",
options: ["Earth", "Mars", "Saturn", "Mercury"],
answer: "Saturn"
},
{
question: "What is the name of the boundary around a black hole beyond which nothing can escape?",
options: ["Solar Flare", "Event Horizon", "Asteroid Belt", "Nebula"],
answer: "Event Horizon"
},
{
question: "What is the Sun primarily made of?",
options: ["Oxygen and Nitrogen", "Iron and Nickel", "Hydrogen and Helium", "Carbon and Oxygen"],
answer: "Hydrogen and Helium"
},
{
question: "Which planet is famous for its extreme winds?",
options: ["Neptune", "Mercury", "Earth", "Mars"],
answer: "Neptune"
},
{
question: "What is the name of the first woman in space?",
options: ["Sally Ride", "Valentina Tereshkova", "Kalpana Chawla", "Sunita Williams"],
answer: "Valentina Tereshkova"
},
{
question: "Which galaxy is the nearest major galaxy to the Milky Way?",
options: ["Sombrero Galaxy", "Whirlpool Galaxy", "Andromeda Galaxy", "Pinwheel Galaxy"],
answer: "Andromeda Galaxy"
},
{
question: "What is the name of the region between Mars and Jupiter containing many asteroids?",
options: ["Kuiper Belt", "Asteroid Belt", "Oort Cloud", "Van Allen Belt"],
answer: "Asteroid Belt"
},
{
question: "Which planet has a moon named Phobos?",
options: ["Jupiter", "Mars", "Saturn", "Neptune"],
answer: "Mars"
},
{
question: "What is a group of stars forming a recognizable pattern called?",
options: ["Galaxy", "Constellation", "Nebula", "Solar System"],
answer: "Constellation"
},
{
question: "Which spacecraft was the first to land humans on the Moon?",
options: ["Apollo 8", "Apollo 10", "Apollo 11", "Apollo 13"],
answer: "Apollo 11"
},
{
question: "What is the name of the closest known star system to our Solar System?",
options: ["Sirius", "Alpha Centauri", "Vega", "Betelgeuse"],
answer: "Alpha Centauri"
},
{
question: "What do we call a huge cloud of gas and dust in space?",
options: ["Nebula", "Meteor", "Comet", "Pulsar"],
answer: "Nebula"
},
{
question: "Which Indian astronaut became the first Indian citizen to travel into space?",
options: ["Kalpana Chawla", "Rakesh Sharma", "Sunita Williams", "Ravish Malhotra"],
answer: "Rakesh Sharma"
}

];


// GAME VARIABLES

let currentQuestion = 0;
let score = 0;
let timeLeft = 20;
let timerInterval;
let answered = false;

let gameQuestions = [];


// RANDOM QUESTION SELECTION

function shuffleQuestions() {

    let shuffled = [...questions];

    // Shuffle questions randomly

    for (let i = shuffled.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];

    }

    // Select 10 questions

    return shuffled.slice(0, 10);

}


// START QUIZ

function startQuiz() {

    document.getElementById("startScreen").style.display = "none";

    document.getElementById("quiz").style.display = "block";

    currentQuestion = 0;
    score = 0;

    gameQuestions = shuffleQuestions();

    showQuestion();

}


// DISPLAY QUESTION

function showQuestion() {

    clearInterval(timerInterval);

    answered = false;

    timeLeft = 20;

    const q = gameQuestions[currentQuestion];

    document.getElementById("question").textContent = q.question;

    document.getElementById("questionCount").textContent =
        `Question ${currentQuestion + 1}/${gameQuestions.length}`;

    document.getElementById("score").textContent = score;

    document.getElementById("timer").textContent = "⏱ 20s";

    document.getElementById("progressBar").style.width =
        `${(currentQuestion / gameQuestions.length) * 100}%`;

    document.getElementById("feedback").textContent = "";

    document.getElementById("nextBtn").disabled = true;

    const optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    q.options.forEach(option => {

        const button = document.createElement("button");

        button.className = "option";

        button.textContent = option;

        button.onclick = () => selectAnswer(button, option);

        optionsDiv.appendChild(button);

    });


    // TIMER

    timerInterval = setInterval(() => {

        timeLeft--;

        document.getElementById("timer").textContent =
            `⏱ ${timeLeft}s`;

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            timeUp();

        }

    }, 1000);

}


// CHECK ANSWER

function selectAnswer(button, selected) {

    if (answered) return;

    answered = true;

    clearInterval(timerInterval);

    const correct = gameQuestions[currentQuestion].answer;

    const buttons = document.querySelectorAll(".option");

    buttons.forEach(btn => {

        btn.disabled = true;

        if (btn.textContent === correct) {

            btn.classList.add("correct");

        }

    });


    if (selected === correct) {

        score++;

        document.getElementById("feedback").textContent =
            "🎉 Correct! Great job, astronaut!";

    } else {

        button.classList.add("wrong");

        document.getElementById("feedback").textContent =
            `❌ Incorrect! Correct answer: ${correct}`;

    }

    document.getElementById("score").textContent = score;

    document.getElementById("nextBtn").disabled = false;

}


// TIME UP

function timeUp() {

    if (answered) return;

    answered = true;

    const correct = gameQuestions[currentQuestion].answer;

    document.querySelectorAll(".option").forEach(btn => {

        btn.disabled = true;

        if (btn.textContent === correct) {

            btn.classList.add("correct");

        }

    });

    document.getElementById("feedback").textContent =
        `⏰ Time's up! Answer: ${correct}`;

    document.getElementById("nextBtn").disabled = false;

}


// NEXT QUESTION

function nextQuestion() {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < gameQuestions.length) {

        showQuestion();

    } else {

        showResult();

    }

}


// SHOW FINAL RESULT

function showResult() {

    clearInterval(timerInterval);

    document.getElementById("quiz").style.display = "none";

    document.getElementById("result").style.display = "block";

    document.getElementById("progressBar").style.width = "100%";

    document.getElementById("finalScore").textContent =
        `${score}/${gameQuestions.length}`;

    let message = "";

    if (score === gameQuestions.length) {

        message = "🌟 Perfect! You are a true Galaxy Master!";

    } else if (score >= 7) {

        message = "🚀 Excellent! You know a lot about space!";

    } else if (score >= 4) {

        message = "🪐 Good effort! Keep exploring the universe!";

    } else {

        message = "🌍 Keep learning, future astronaut!";

    }

    document.getElementById("message").textContent = message;

}


// PLAY AGAIN WITH NEW QUESTIONS

function restartQuiz() {

    document.getElementById("result").style.display = "none";

    document.getElementById("quiz").style.display = "block";

    currentQuestion = 0;

    score = 0;

    // Generate a fresh random set of questions

    gameQuestions = shuffleQuestions();

    showQuestion();

}
