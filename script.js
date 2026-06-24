const bienvenida = document.getElementById("bienvenida");
const password = document.getElementById("password");
const consejos = document.getElementById("consejos");
const quiz = document.getElementById("quiz");

const btnComenzar = document.getElementById("btnComenzar");
const btnValidar = document.getElementById("btnValidar");
const btnIrQuiz = document.getElementById("btnIrQuiz");
const btnResultado = document.getElementById("btnResultado");
const btnVolverConsejos = document.getElementById("btnVolverConsejos");

function ocultarTodo(){
    bienvenida.classList.remove("show");
    password.classList.remove("show");
    consejos.classList.remove("show");
    quiz.classList.remove("show");
}

function mostrar(pantalla){
    ocultarTodo();
    pantalla.classList.add("show");
}

// inicio
window.onload = function(){
    mostrar(bienvenida);
};

// navegación
btnComenzar.addEventListener("click", () => mostrar(password));
btnValidar.addEventListener("click", () => mostrar(consejos));
btnIrQuiz.addEventListener("click", () => mostrar(quiz));
btnVolverConsejos.addEventListener("click", () => mostrar(consejos));
const btnReiniciarQuiz = document.getElementById("btnReiniciarQuiz");
// quiz opciones
document.querySelectorAll(".opcion").forEach(btn => {
    btn.addEventListener("click", function(){

        const correct = this.dataset.correct === "true";

        this.style.background = correct ? "green" : "red";
    });
});

// resultado
btnResultado.addEventListener("click", function(){

    let correctas = 0;

    document.querySelectorAll(".opcion").forEach(btn => {
        if(btn.dataset.correct === "true" && btn.style.background === "green"){
            correctas++;
        }
    });

    const resultado = document.getElementById("resultado");

    if(correctas === 3){
        resultado.innerText = "🏆 Excelente - Seguridad alta";
    } else if(correctas === 2){
        resultado.innerText = "👍 Bueno - Puedes mejorar";
    } else {
        resultado.innerText = "⚠️ Bajo - Aprende más seguridad";
    }
});
btnReiniciarQuiz.addEventListener("click", function(){

    // limpiar colores de todas las opciones
    document.querySelectorAll(".opcion").forEach(btn => {
        btn.style.background = "#1f2937";
    });

    // limpiar resultado
    document.getElementById("resultado").innerText = "";

});