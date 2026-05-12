let pages = document.querySelectorAll(".page");
let current = 0;

function showPage(i){
pages.forEach(p => p.classList.remove("active"));
pages[i].classList.add("active");
}

function nextPage(){
if(current < pages.length-1){
current++;
showPage(current);
}
}

function prevPage(){
if(current > 0){
current--;
showPage(current);
}
}

/* ================= QUIZ ================= */

const quiz = [

{
question:"¿Qué significa PMBOK?",
options:[
"Project Management Body of Knowledge",
"Planning Modern Book",
"Project Master Base",
"Professional Management Book"
],
correct:0,
explanation:"PMBOK es una guía de buenas prácticas creada por el PMI para gestionar proyectos.",
points:7
},

{
question:"¿Cuántos grupos de procesos tiene PMBOK?",
options:["3","5","7","10"],
correct:1,
explanation:"PMBOK tiene 5 grupos de procesos: inicio, planificación, ejecución, monitoreo y cierre.",
points:7
},

{
question:"¿Cuál es el primer grupo de procesos de PMBOK?",
options:[
"Planificación",
"Ejecución",
"Inicio",
"Cierre"
],
correct:2,
explanation:"Todo proyecto comienza con el grupo de procesos de Inicio.",
points:7
},

{
question:"¿Cuál área de conocimiento se encarga del presupuesto?",
options:[
"Calidad",
"Costos",
"Riesgos",
"Alcance"
],
correct:1,
explanation:"El área de Costos administra el presupuesto del proyecto.",
points:7
},

{
question:"¿Qué área de PMBOK controla amenazas y problemas potenciales?",
options:[
"Recursos",
"Comunicación",
"Riesgos",
"Interesados"
],
correct:2,
explanation:"El área de Riesgos identifica y controla posibles problemas.",
points:7
},

{
question:"¿Qué es Scrum?",
options:[
"Un videojuego",
"Un framework ágil",
"Un lenguaje de programación",
"Un sistema operativo"
],
correct:1,
explanation:"Scrum es un framework ágil para gestionar proyectos y equipos.",
points:7
},

{
question:"¿Cómo se llaman los ciclos de trabajo en Scrum?",
options:[
"Procesos",
"Etapas",
"Sprints",
"Bloques"
],
correct:2,
explanation:"Scrum trabaja mediante Sprints, periodos cortos de trabajo.",
points:7
},

{
question:"¿Quién administra el Product Backlog?",
options:[
"Cliente",
"Developers",
"Scrum Master",
"Product Owner"
],
correct:3,
explanation:"El Product Owner es responsable del Product Backlog.",
points:7
},

{
question:"¿Cuál es la reunión diaria de Scrum?",
options:[
"Sprint Review",
"Daily Scrum",
"Sprint Planning",
"Retrospective"
],
correct:1,
explanation:"El Daily Scrum es una reunión rápida diaria de 15 minutos.",
points:7
},

{
question:"¿Qué evento sirve para revisar el trabajo terminado?",
options:[
"Sprint Review",
"Daily Scrum",
"Inicio",
"Backlog"
],
correct:0,
explanation:"Sprint Review sirve para mostrar el trabajo realizado.",
points:7
},

{
question:"¿Cuál NO es un valor de Scrum?",
options:[
"Respeto",
"Control",
"Coraje",
"Compromiso"
],
correct:1,
explanation:"Control no es un valor Scrum.",
points:7
},

{
question:"¿Qué artefacto contiene TODO lo que necesita el producto?",
options:[
"Sprint",
"Incremento",
"Product Backlog",
"Ruta Crítica"
],
correct:2,
explanation:"El Product Backlog contiene todas las necesidades del producto.",
points:7
},

{
question:"¿Qué significa adaptación en Scrum?",
options:[
"No cambiar nada",
"Cambiar rápidamente si algo falla",
"Eliminar reuniones",
"Terminar tarde"
],
correct:1,
explanation:"La adaptación permite corregir problemas rápidamente.",
points:7
},

{
question:"¿Qué metodología es más flexible ante cambios?",
options:[
"PMBOK tradicional",
"Scrum",
"Waterfall",
"Cascada"
],
correct:1,
explanation:"Scrum está diseñado para adaptarse rápidamente a cambios.",
points:7
},

{
question:"¿Qué herramienta ayuda a organizar tareas Scrum?",
options:[
"Photoshop",
"Jira",
"Word",
"Spotify"
],
correct:1,
explanation:"Jira es una herramienta popular para gestionar proyectos Scrum.",
points:2
}

];

let currentQuestion = 0;
let score = 0;

function startQuiz(){

current++;
showPage(current);

loadQuestion();

}

function loadQuestion(){

document.getElementById("questionCounter").innerHTML =
"Pregunta " + (currentQuestion+1) + "/" + quiz.length;

document.getElementById("questionText").innerHTML =
quiz[currentQuestion].question;

document.getElementById("scoreText").innerHTML =
"Puntos: " + score;

for(let i=0;i<4;i++){

document.getElementById("opt"+i).innerHTML =
quiz[currentQuestion].options[i];

}

}

function selectAnswer(index){

let q = quiz[currentQuestion];

if(index === q.correct){

score += q.points;

alert(" Correcto\n\n+"+q.points+" puntos");

}else{

alert(
"❌ Te equivocaste\n\n" +
"Respuesta correcta: " + q.options[q.correct] +
"\n\nRetroalimentación:\n" +
q.explanation
);

}

currentQuestion++;

if(currentQuestion < quiz.length){

loadQuestion();

}else{

showResult();

}

}

function showResult(){

current++;
showPage(current);

let percentage = score;

document.getElementById("finalScore").innerHTML =
"Tu calificación final fue: " + percentage + "/100";

if(percentage >= 90){

document.getElementById("finalTitle").innerHTML =
" ¡EXCELENTE!";

document.getElementById("finalMessage").innerHTML =
"¡Eres un verdadero Scrum Hero!";

document.getElementById("resultImage").src =
"hero3.png";

}
else if(percentage >= 70){

document.getElementById("finalTitle").innerHTML =
" ¡Buen trabajo!";

document.getElementById("finalMessage").innerHTML =
"Has aprobado el examen y aprendiste bastante.";

document.getElementById("resultImage").src =
"hero.png";

}
else{

document.getElementById("finalTitle").innerHTML =
" El Villano ganó...";

document.getElementById("finalMessage").innerHTML =
"Necesitas estudiar más PMBOK y Scrum para derrotar al villano.";

document.getElementById("resultImage").src =
"villano2.png";

}

}
function restartCourse(){

current = 0;

currentQuestion = 0;

score = 0;

showPage(current);

}