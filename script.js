
// ==================================
// MENU DE NAVIGATION
// ==================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("open");
});

// Fermer le menu après un clic
const links = navLinks.querySelectorAll("a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("open");
    });
});


// ==================================
// QUIZ CYBERSECURITE
// ==================================

const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");
const restartQuiz = document.getElementById("restartQuiz");

const correctAnswers = {
    q1: "b",
    q2: "c",
    q3: "d",
    q4: "a",
    q5: "b"
};

const explanations = {
    q1: "La cybersécurité protège les systèmes, les réseaux et les données numériques.",

    q2: "Un mot de passe sécurisé doit être long, unique et difficile à deviner.",

    q3: "Le phishing consiste à tromper une personne pour obtenir ses informations confidentielles.",

    q4: "Il faut toujours vérifier la source d'un lien avant de cliquer dessus.",

    q5: "Les mises à jour permettent notamment de corriger les failles de sécurité."
};

const questionNames = [
    "q1",
    "q2",
    "q3",
    "q4",
    "q5"
];


// VALIDER LE QUIZ

quizForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let score = 0;
    let correctionHTML = "";

    // Vérifier que toutes les questions sont répondues

    for (let question of questionNames) {

        const selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (!selected) {
            alert("Veuillez répondre à toutes les questions avant de valider.");
            return;
        }
    }

    // Calculer le score

    questionNames.forEach(function(question, index) {

        const selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        const isCorrect = selected.value === correctAnswers[question];

        if (isCorrect) {
            score++;
        }

        const answerLabel = document.querySelector(
            'input[name="' + question + '"][value="' +
            correctAnswers[question] + '"]'
        ).parentElement.textContent.trim();

        correctionHTML += `
            <p class="${isCorrect ? "correct-answer" : "wrong-answer"}">
                <strong>Question ${index + 1} :</strong>
                ${isCorrect ? "Bonne réponse !" : "Mauvaise réponse."}
                <br>
                <strong>Réponse correcte :</strong> ${answerLabel}
                <br>
                ${explanations[question]}
            </p>
        `;

    });

    // Message selon le résultat

    let message = "";

    if (score === 5) {
        message = "Excellent ! Tu maîtrises très bien les bases de la cybersécurité.";
    } else if (score >= 3) {
        message = "Bon travail ! Tu as de bonnes connaissances. Continue à apprendre.";
    } else {
        message = "Continue à apprendre ! Relis les notions de cybersécurité et réessaie.";
    }

    // Afficher le résultat

    quizResult.innerHTML = `
        <h3>Résultat du quiz</h3>

        <div class="score">${score}/5</div>

        <p>${message}</p>

        <div class="correction">
            <h3>Correction des réponses</h3>
            ${correctionHTML}
        </div>
    `;

    quizResult.style.display = "block";

    restartQuiz.style.display = "block";

    // Empêcher de modifier les réponses après validation

    quizForm.querySelectorAll("input").forEach(function(input) {
        input.disabled = true;
    });

    quizForm.querySelector(".quiz-btn").disabled = true;

    quizForm.querySelector(".quiz-btn").style.opacity = "0.5";

    // Aller vers le résultat

    quizResult.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// ==================================
// RECOMMENCER LE QUIZ
// ==================================

restartQuiz.addEventListener("click", function() {

    // Réinitialiser le formulaire

    quizForm.reset();

    // Réactiver les réponses

    quizForm.querySelectorAll("input").forEach(function(input) {
        input.disabled = false;
    });

    quizForm.querySelector(".quiz-btn").disabled = false;

    quizForm.querySelector(".quiz-btn").style.opacity = "1";

    // Cacher le résultat

    quizResult.style.display = "none";

    restartQuiz.style.display = "none";

    // Revenir au début du quiz

    document.getElementById("quiz").scrollIntoView({
        behavior: "smooth"
    });

});
