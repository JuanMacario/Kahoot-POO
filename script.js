class Jugador {
    #nombre;
    #puntaje;
    #correctas;

    constructor(nombre) {
        this.#nombre = nombre
        this.#puntaje = 0
        this.#correctas = 0
    }

    get nombre() {
        return this.#nombre
    }

    set nombre(value) {
        this.#nombre = value
    }

    get puntaje() {
        return `Tienes ${this.#puntaje} puntos`
    }

    set puntaje(value) {
        this.#puntaje = value
    }

    get correctas() {
        return this.#correctas
    }

    set correctas(value) {
        this.#correctas = value
    }

    get puntos() {
        return this.#puntaje
    }

    sumarPuntos(puntos) {
        this.#puntaje = this.#puntaje + puntos
    }

    aumentarCorrectas() {
        this.correctas = this.correctas + 1
    }

    reiniciar() {
        this.nombre = ''
        this.puntaje = 0
        this.correctas = 0
    }
}

class Pregunta {
    #texto; //Pregunta sobre el nombre
    #opciones; //las opciones disponibles
    #respuestaCorrecta; //La respuesta correcta de la pregunta
    #puntos; //valor de puntos de la pregunta

    constructor(texto, opciones, respuestaCorrecta, puntos) {
        this.texto = texto
        this.opciones = opciones
        this.respuestaCorrecta = respuestaCorrecta
        this.puntos = puntos
    }

    get texto() {
        return this.#texto
    }

    set texto(value) {
        this.#texto = value
    }

    get opciones() {
        return this.#opciones
    }

    set opciones(value) {
        if (Array.isArray(value)) {
            this.#opciones = value
        } else {
            throw new Error('No se aceptan valores diferentes de un arreglo')
        }
    }

    get respuestaCorrecta() {
        return this.#respuestaCorrecta
    }

    set respuestaCorrecta(value) {
        this.#respuestaCorrecta = value
    }

    set puntos(value) {
        this.#puntos = value
    }

    get puntos() {
        return this.#puntos
    }

    validarRespueta(opcion) {
        return opcion == this.#respuestaCorrecta
    }
}

class Quiz {
    #preguntas;
    #preguntaActual;
    #jugador;
    #indice;

    constructor(preguntas, jugador) {
        this.preguntas = preguntas
        this.jugador = jugador
        this.#indice = 0
    }

    get preguntas() {
        return this.#preguntas
    }

    get preguntaActual() {
        return this.#preguntaActual
    }

    get jugador() {
        return this.#jugador
    }

    set preguntas(value) {
        this.#preguntas = value
    }

    set preguntaActual(value) {
        this.#preguntaActual = value
    }

    set jugador(value) {
        this.#jugador = value
    }

    iniciar() {
        this.#indice = 0
        this.preguntaActual = this.preguntas[this.#indice]
    }

    mostrarPregunta() {
        return this.preguntaActual
    }

    responder(respuesta) {
        //capturar la respuesta del usuario
        let validacion = this.preguntaActual.validarRespueta(respuesta)
        if (validacion) {
            this.jugador.aumentarCorrectas()
            this.jugador.sumarPuntos(this.preguntaActual.puntos)
        }
    }

    siguientePregunta() {
        this.#indice++
        this.preguntaActual = this.preguntas[this.#indice]
    }

    estadoPregunta() {
        return `Pregunta ${this.#indice + 1} de ${this.#preguntas.length}`
    }

    porcentaje() {
        let porcentaje = 100 / this.preguntas.length
        return (this.#indice + 1) * porcentaje
    }

    finalizarQuiz() {
        return { nombre: this.jugador.nombre, puntaje: this.jugador.puntos, correctas: this.jugador.correctas }
    }
}

let btnIniciar = document.querySelector('#formIniciar')
let pantallaUno = document.querySelector('#pantalla-inicio')
let pantallaDos = document.querySelector('#pantalla-quiz')
let pantallaFinalizar = document.querySelector('#pantalla-final')
let inputJugador = document.querySelector('#nombre-jugador')
let botonReiniciar = document.querySelector('#btn-iniciar')

let estadoJugador = document.querySelector('#estado-jugador')
let estadoPuntaje = document.querySelector('#estado-puntaje')
let estadoCorrectas = document.querySelector('#estado-correctas')

const preguntaOne = new Pregunta('¿Cuál es mi edad?', ['10', '20', '30', '50'], '30', 10)
const preguntaTwo = new Pregunta('¿Cuál es mi comida favorita?', ['10', '20', '30', '50'], '50', 10)
const preguntaTree = new Pregunta('¿Cuál es mi sueño?', ['10', '20', '30', '50'], '10', 10)
const preguntaFour = new Pregunta('¿Cuál es mi mercado?', ['10', '20', '30', '50'], '30', 10)
const preguntaFive = new Pregunta('¿Cuál es mi profesion?', ['10', '20', '30', '50'], '20', 10)

const preguntaVisual = document.querySelector('#texto-pregunta')
const respuestaVisual = document.querySelector('#opciones-respuesta')
const feedbackRespuesta = document.querySelector('#feedback-respuesta')
const btnSiguiente = document.querySelector('#btn-siguiente')
const btnFinalizar = document.querySelector('#btn-finalizado')
const btnReiniciar = document.querySelector('#btn-reiniciar')

const arregloPreguntas = [preguntaOne, preguntaTwo, preguntaTree, preguntaFour, preguntaFive]
let quizOne;

const estadoPregunta = document.querySelector('#estado-pregunta')
const barraProgreso = document.querySelector('#barra-progreso')

const resultadoJugador = document.querySelector('#resultado-jugador')
const resultadoPuntaje = document.querySelector('#resultado-puntaje')
const resultadoCorrectas = document.querySelector('#resultado-correctas')

btnIniciar.addEventListener('submit', (event) => {
    event.preventDefault()
    let playerOne = new Jugador(event.target['nombre-jugador'].value)
    quizOne = new Quiz(arregloPreguntas, playerOne)
    quizOne.iniciar()

    pantallaUno.classList.add('d-none')
    pantallaDos.classList.remove('d-none')

    renderizar(playerOne)

    respuestaVisual.addEventListener('click', (event) => {
        if (event.target.classList.contains('btn')) {
            if (event.target.disabled != undefined) {
                event.target.classList.add('active')
                let esCorrecta = quizOne.preguntaActual.validarRespueta(event.target.textContent)
                feedbackRespuesta.textContent = `Su respuesta es ${esCorrecta ? 'correcta' : 'incorrecta'}`
                if (!esCorrecta) {
                    feedbackRespuesta.classList.remove('alert-success')
                    feedbackRespuesta.classList.add('alert-danger')
                }
                feedbackRespuesta.classList.remove('d-none')
                let botonesRespuestas = respuestaVisual.childNodes
                botonesRespuestas.forEach(btn => btn.disabled = true)

                quizOne.responder(event.target.textContent)
                btnSiguiente.classList.remove('btn-secondary')
                btnSiguiente.classList.add('btn-primary')
                btnSiguiente.disabled = false

                if (!btnFinalizar.classList.contains('d-none')) {
                    btnFinalizar.disabled = false
                }
            }
        }
    })
})

function renderizar(playerOne) {
    estadoPregunta.textContent = quizOne.estadoPregunta()
    barraProgreso.style = `width: ${quizOne.porcentaje()}%`

    feedbackRespuesta.classList.add('d-none')
    feedbackRespuesta.classList.add('alert-success')
    feedbackRespuesta.classList.remove('alert-danger')
    btnSiguiente.disabled = true
    btnSiguiente.classList.add('btn-secondary')
    btnSiguiente.classList.remove('btn-primary')

    estadoJugador.textContent = `Jugador: ${playerOne.nombre}`
    estadoPuntaje.textContent = `Puntaje: ${playerOne.puntaje}`
    estadoCorrectas.textContent = `Correctas: ${playerOne.correctas}`
    preguntaVisual.textContent = quizOne.preguntaActual.texto
    respuestaVisual.innerHTML = ''

    quizOne.preguntaActual.opciones.forEach(opcion => {
        let btnRespuesta = document.createElement('button')
        btnRespuesta.className = "btn btn-outline-primary text-start py-3"
        btnRespuesta.textContent = opcion
        respuestaVisual.append(btnRespuesta)

    });

    if (quizOne.porcentaje() == 100) {
        btnFinalizar.classList.remove('d-none')
        btnSiguiente.classList.add('d-none')
    }

    botonReiniciar.disabled = true
}

btnSiguiente.addEventListener('click', (event) => {
    quizOne.siguientePregunta();
    renderizar(quizOne.jugador)

})

btnFinalizar.addEventListener('click', (event) => {
    pantallaDos.classList.add('d-none')
    pantallaFinalizar.classList.remove('d-none')

    let fin = quizOne.finalizarQuiz()
    resultadoJugador.textContent = fin.nombre
    resultadoPuntaje.textContent = fin.puntaje
    resultadoCorrectas.textContent = fin.correctas

    btnFinalizar.classList.add('d-none')
    btnSiguiente.classList.remove('d-none')
})

btnReiniciar.addEventListener('click', (event) => {
    quizOne.jugador.reiniciar()
    pantallaFinalizar.classList.add('d-none')
    pantallaUno.classList.remove('d-none')
    inputJugador.value = ''
})

inputJugador.addEventListener('input', (event) => {
    if (event.target.value.length > 3) {
        botonReiniciar.disabled = false
    } else {
        botonReiniciar.disabled = true
    }
})