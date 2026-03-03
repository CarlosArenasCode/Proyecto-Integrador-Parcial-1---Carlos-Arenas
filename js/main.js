/* ============================================
   Cafetería Aromática - JavaScript (ESPAÑOL)
   Validación de Formulario e Interacciones
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    // --- Menú Móvil ---
    var botonMenu = document.getElementById('botonMenuMovil');
    var enlacesNavegacion = document.getElementById('enlacesNavegacion');

    if (botonMenu && enlacesNavegacion) {
        botonMenu.addEventListener('click', function () {
            enlacesNavegacion.classList.toggle('activo');
        });
    }

    // --- Validación de Formulario de Contacto ---
    var formulario = document.getElementById('formularioContacto');

    if (formulario) {
        formulario.addEventListener('submit', function (e) {
            e.preventDefault();
            var esValido = true;

            // Limpiar errores previos
            var controles = formulario.querySelectorAll('.control-formulario');
            for (var i = 0; i < controles.length; i++) {
                var input = controles[i];
                input.classList.remove('invalido');
                var mensajeError = input.nextElementSibling;
                if (mensajeError && mensajeError.className.indexOf('mensaje-error') !== -1) {
                    mensajeError.style.display = 'none';
                }
            }

            // Validar Nombre
            var nombre = document.getElementById('entradaNombre');
            if (nombre.value === '' || nombre.value.length < 3) {
                mostrarError(nombre, 'Por favor ingresa tu nombre (mínimo 3 caracteres).');
                esValido = false;
            }

            // Validar Correo
            var correo = document.getElementById('entradaCorreo');
            var regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (correo.value === '' || !regexCorreo.test(correo.value)) {
                mostrarError(correo, 'Por favor ingresa un correo válido.');
                esValido = false;
            }

            // Validar Teléfono
            var telefono = document.getElementById('entradaTelefono');
            var regexTelefono = /^[0-9]{10,15}$/;
            if (telefono.value === '' || !regexTelefono.test(telefono.value.replace(/[\s\-()]/g, ''))) {
                mostrarError(telefono, 'Ingresa un número válido (10-15 dígitos).');
                esValido = false;
            }

            // Validar Asunto
            var asunto = document.getElementById('entradaAsunto');
            if (!asunto.value || asunto.value === '') {
                mostrarError(asunto, 'Por favor selecciona un asunto.');
                esValido = false;
            }

            // Validar Mensaje
            var mensaje = document.getElementById('entradaMensaje');
            if (mensaje.value === '' || mensaje.value.length < 10) {
                mostrarError(mensaje, 'El mensaje debe tener al menos 10 caracteres.');
                esValido = false;
            }

            // Si todo es válido
            if (esValido) {
                abrirModal('modalExito');
                formulario.reset();
            }
        });
    }

    function mostrarError(input, textoError) {
        input.classList.add('invalido');
        var elementoError = input.nextElementSibling;
        if (elementoError && elementoError.className.indexOf('mensaje-error') !== -1) {
            elementoError.textContent = textoError;
            elementoError.style.display = 'block';
        }
    }

    // --- Lógica del Acordeón (Preguntas Frecuentes) ---
    var botonesAcordeon = document.querySelectorAll('.acordeon-boton');

    for (var j = 0; j < botonesAcordeon.length; j++) {
        botonesAcordeon[j].addEventListener('click', function () {
            // Remover clase activo de todos los demás
            for (var k = 0; k < botonesAcordeon.length; k++) {
                if (botonesAcordeon[k] !== this) {
                    botonesAcordeon[k].classList.remove('activo');
                    botonesAcordeon[k].nextElementSibling.classList.remove('abierto');
                }
            }

            // Alternar el actual
            this.classList.toggle('activo');
            var contenido = this.nextElementSibling;
            contenido.classList.toggle('abierto');
        });
    }

    // --- Sistema de Modales ---
    window.abrirModal = function (idModal) {
        var modal = document.getElementById(idModal);
        if (modal) {
            modal.classList.add('activo');
            document.body.style.overflow = 'hidden'; // Detener scroll
        }
    };

    window.cerrarModales = function () {
        var modales = document.querySelectorAll('.modal-fondo');
        for (var m = 0; m < modales.length; m++) {
            modales[m].classList.remove('activo');
        }
        document.body.style.overflow = ''; // Restaurar scroll
    };

    // Escuchar botones de cierre de modal
    var botonesCerrar = document.querySelectorAll('[data-cerrar-modal]');
    for (var p = 0; p < botonesCerrar.length; p++) {
        botonesCerrar[p].addEventListener('click', cerrarModales);
    }

    // Cerrar al hacer clic en el fondo del modal
    var fondosModal = document.querySelectorAll('.modal-fondo');
    for (var q = 0; q < fondosModal.length; q++) {
        fondosModal[q].addEventListener('click', function (e) {
            if (e.target === this) {
                cerrarModales();
            }
        });
    }

    // --- Desplazamiento Suave (Smooth Scroll) ---
    var enlacesDirectos = document.querySelectorAll('a[href^="#"]');
    for (var r = 0; r < enlacesDirectos.length; r++) {
        enlacesDirectos[r].addEventListener('click', function (e) {
            var destinoId = this.getAttribute('href');
            // Asegurarse de que el destino sea válido y exista en la página
            if (destinoId.length > 1) {
                var destino = document.querySelector(destinoId);
                if (destino) {
                    e.preventDefault();
                    destino.scrollIntoView({ behavior: 'smooth', block: 'start' });

                    var navEnlaces = document.getElementById('enlacesNavegacion');
                    if (navEnlaces && navEnlaces.className.indexOf('activo') !== -1) {
                        navEnlaces.classList.remove('activo');
                    }
                }
            }
        });
    }

    // --- Lógica del Carrusel Minimalista ---
    var carrusel = document.getElementById('carruselGaleria');
    if (carrusel) {
        var contenedor = document.getElementById('carruselContenedor');
        var diapositivas = contenedor.querySelectorAll('.carrusel-diapositiva');
        var botonPrevio = document.getElementById('btnCarruselPrevio');
        var botonSiguiente = document.getElementById('btnCarruselSiguiente');
        var contenedorIndicadores = document.getElementById('carruselIndicadores');

        var indiceActual = 0;
        var totalDiapositivas = diapositivas.length;
        var intervaloCarrusel;

        // Crear indicadores dinámicamente
        for (var i = 0; i < totalDiapositivas; i++) {
            var indicador = document.createElement('span');
            indicador.classList.add('indicador');
            if (i === 0) {
                indicador.classList.add('activo');
            }
            indicador.setAttribute('data-indice', i);
            contenedorIndicadores.appendChild(indicador);

            // Evento para cada indicador usando closure
            (function (index) {
                indicador.addEventListener('click', function () {
                    irADiapositiva(index);
                    reiniciarAutoPlay();
                });
            })(i);
        }

        var indicadores = contenedorIndicadores.querySelectorAll('.indicador');

        function actualizarCarrusel() {
            var porcentaje = -(indiceActual * 100);
            contenedor.style.transform = 'translateX(' + porcentaje + '%)';

            for (var x = 0; x < indicadores.length; x++) {
                if (x === indiceActual) {
                    indicadores[x].classList.add('activo');
                } else {
                    indicadores[x].classList.remove('activo');
                }
            }
        }

        function moverSiguiente() {
            indiceActual = (indiceActual + 1) % totalDiapositivas;
            actualizarCarrusel();
        }

        function moverPrevio() {
            indiceActual = (indiceActual - 1 + totalDiapositivas) % totalDiapositivas;
            actualizarCarrusel();
        }

        function irADiapositiva(indice) {
            indiceActual = indice;
            actualizarCarrusel();
        }

        function iniciarAutoPlay() {
            intervaloCarrusel = setInterval(moverSiguiente, 5000);
        }

        function detenerAutoPlay() {
            clearInterval(intervaloCarrusel);
        }

        function reiniciarAutoPlay() {
            detenerAutoPlay();
            iniciarAutoPlay();
        }

        botonSiguiente.addEventListener('click', function () {
            moverSiguiente();
            reiniciarAutoPlay();
        });

        botonPrevio.addEventListener('click', function () {
            moverPrevio();
            reiniciarAutoPlay();
        });

        carrusel.addEventListener('mouseenter', detenerAutoPlay);
        carrusel.addEventListener('mouseleave', iniciarAutoPlay);

        // Iniciar
        iniciarAutoPlay();
    }

});
