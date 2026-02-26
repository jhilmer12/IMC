function calcularIMC() {

    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;
    const peso = parseFloat(document.getElementById("peso").value);
    const estatura = parseFloat(document.getElementById("estatura").value);

    const error = document.getElementById("error");
    const valorIMC = document.getElementById("valorIMC");
    const categoria = document.getElementById("categoria");
    const mensaje = document.getElementById("mensaje");
    const recomendaciones = document.getElementById("recomendaciones");
    const imagen = document.getElementById("imagenIMC");

    error.textContent = "";
    recomendaciones.innerHTML = "";

    if (!nombre || !edad || !peso || !estatura) {
        error.textContent = "Todos los campos son obligatorios.";
        return;
    }

    if (peso <= 0 || estatura <= 0 || edad <= 0) {
        error.textContent = "Los valores deben ser positivos.";
        return;
    }

    let imc = peso / (estatura * estatura);
    imc = imc.toFixed(2);

    let clasificacion = "";
    let claseColor = "";
    let imgSrc = "";
    let listaRecomendaciones = [];

    if (imc < 18.5) {
        clasificacion = "Bajo peso";
        claseColor = "bajo";
        imgSrc = "assets/bajo-peso.png";
        listaRecomendaciones = [
            "Aumentar consumo calórico saludable",
            "Consumir proteínas",
            "Consultar nutricionista"
        ];
    } 
    else if (imc < 25) {
        clasificacion = "Normal";
        claseColor = "normal";
        imgSrc = "assets/normal.png";
        listaRecomendaciones = [
            "Mantener hábitos saludables",
            "Ejercicio regular",
            "Dieta balanceada"
        ];
    } 
    else if (imc < 30) {
        clasificacion = "Sobrepeso";
        claseColor = "sobrepeso";
        imgSrc = "assets/sobrepeso.png";
        listaRecomendaciones = [
            "Aumentar actividad física",
            "Reducir azúcares",
            "Control médico periódico"
        ];
    } 
    else {
        clasificacion = "Obesidad";
        claseColor = "obesidad";
        imgSrc = "assets/obesidad.png";
        listaRecomendaciones = [
            "Consultar especialista",
            "Plan nutricional",
            "Actividad física supervisada"
        ];
    }

    valorIMC.textContent = "IMC: " + imc;
    categoria.textContent = clasificacion;
    categoria.className = claseColor;
    mensaje.textContent = nombre + ", tu estado es: " + clasificacion;

    imagen.src = imgSrc;

    listaRecomendaciones.forEach(rec => {
        let li = document.createElement("li");
        li.textContent = rec;
        recomendaciones.appendChild(li);
    });
}

function enviarResultados() {
    const correo = document.getElementById("correo").value;

    if (!correo) {
        document.getElementById("error").textContent = "Ingresa un correo válido.";
        return;
    }

    alert("Resultados enviados a " + correo + " (simulación)");
}