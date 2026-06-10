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

    sumarPuntos(puntos) {
        this.puntaje = this.puntaje + puntos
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
        if (typeof value == 'Array') {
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
        this.#preguntas = preguntas
        this.#preguntaActual = this.preguntas[this.#indice]
        this.#jugador = jugador
        this.#indice = 0
    }

    get preguntas() {
        return this.#preguntas
    }

    // get preguntaActual() {
    //     return this.#preguntaActual
    // }

    get jugador() {
        return this.#jugador
    }

    set preguntas(value) {
        this.preguntas = value
    }

    set preguntaActual(value) {
        this.preguntaActual = value
    }

    set jugador(value) {
        this.jugador = value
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

    finalizarQuiz() {
        if (this.#indice == this.preguntas.length - 1) {
            return 'Se a terminado el quiz, vera los resultados mas adelante'
        } else {
            return 'No a terminado las preguntas del Quiz'
        }
    }
}

let btnIniciar = document.querySelector('#formIniciar')
let pantallaUno = document.querySelector('#pantalla-inicio')
let pantallaDos = document.querySelector('#pantalla-quiz')

let estadoJugador = document.querySelector('#estado-jugador')

btnIniciar.addEventListener('submit', (event) => {
    event.preventDefault()
    let playerOne = new Jugador(event.target['nombre-jugador'].value)
    pantallaUno.classList.add('d-none')
    pantallaDos.classList.remove('d-none')
    estadoJugador.textContent = `Jugador: ${playerOne.nombre}`
    console.log(playerOne)
})

