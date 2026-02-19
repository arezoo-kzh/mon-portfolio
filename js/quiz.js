const quizContainer = document.getElementById("quiz-container");

quizContainer.innerHTML = `
    <form id="quiz-form">
        <h3>1. Qu'est-ce qu'un objectif pédagogique ?</h3>
        <input type="radio" name="q1" value="0"> Une activité<br>
        <input type="radio" name="q1" value="1"> Un résultat attendu<br>

        <h3>2. Quelle est la première étape de conception ?</h3>
        <input type="radio" name="q2" value="1"> Analyse des besoins<br>
        <input type="radio" name="q2" value="0"> Évaluation<br>

        <h3>3. Que signifie "formative" ?</h3>
        <input type="radio" name="q3" value="1"> Permet d'apprendre en cours de route<br>
        <input type="radio" name="q3" value="0"> Examen final<br><br>

        <button type="submit">Valider</button>
    </form>
    <p id="result"></p>
`;

const form = document.getElementById("quiz-form");
form.addEventListener("submit", function(e){
    e.preventDefault();
    let score = 0;
    const q1 = parseInt(form.q1.value);
    const q2 = parseInt(form.q2.value);
    const q3 = parseInt(form.q3.value);
    score = q1 + q2 + q3;
    document.getElementById("result").textContent = "Votre score: " + score + "/3";
});
