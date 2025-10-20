document.addEventListener('DOMContentLoaded', () => {
    // Referencias a los elementos del DOM
    const container = document.getElementById('container');
    const saludo = document.getElementById('saludo');
    const arranquitos = document.getElementById('arranquitos');
    const mensajesBonitos = [
        document.getElementById('mensaje1'),
        document.getElementById('mensaje2'),
        document.getElementById('mensaje3')
    ];
    const parrafoMotivacional = document.getElementById('parrafo-motivacional');
    const botonSorpresa = document.getElementById('boton-sorpresa');
    const resultadoFinal = document.getElementById('resultado-final');
    const mensajeFinal = document.getElementById('mensaje-final');
    const fireworksContainer = document.getElementById('fireworks-container');

    // Función de ayuda para animar la entrada (fadeIn)
    function animateIn(element) {
        element.style.display = 'block';
        setTimeout(() => {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }, 50); // Pequeño delay para aplicar la transición
    }

    // Función de ayuda para animar la salida (fadeOut)
    function animateOut(element, callback) {
        element.style.opacity = 0;
        element.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            element.style.display = 'none';
            if (callback) callback();
        }, 1000); // Duración de la animación en CSS
    }

    /**
     * 2. Arranquitos y 3. Quitar Saludo
     */
    function startSequence() {
        // El saludo ya está visible por CSS. Lo dejamos 2 segundos.
        
        setTimeout(() => {
            animateOut(saludo, () => {
                // 2. Aparece Arranquitos
                animateIn(arranquitos);
                
                setTimeout(() => {
                    // 3. Se quita Arranquitos
                    animateOut(arranquitos, () => {
                        showMessages(0); // Inicia los mensajes bonitos
                    });
                }, 1500); // Deja "Arranquitos" por 1.5 segundos
            });
        }, 2000); // Deja el saludo "Hola Angie Mosquera" por 2 segundos
    }

    /**
     * 4 & 5. Muestra los mensajes bonitos uno tras otro.
     */
    function showMessages(index) {
        if (index < mensajesBonitos.length) {
            const currentMessage = mensajesBonitos[index];
            
            // 4. Aparece el mensaje
            animateIn(currentMessage);

            // 5. Desaparece el mensaje actual y aparece el siguiente
            setTimeout(() => {
                animateOut(currentMessage, () => {
                    showMessages(index + 1); // Llama al siguiente mensaje
                });
            }, 2500); // Muestra cada mensaje por 2.5 segundos
        } else {
            showMotivationalParagrapgh();
        }
    }

    /**
     * 5. Muestra la frase motivacional (tiempo de visualización aumentado).
     */
    function showMotivationalParagrapgh() {
        animateIn(parrafoMotivacional);

        // 6. Se quita el párrafo después de un tiempo
        setTimeout(() => {
            animateOut(parrafoMotivacional, showButton);
        }, 15000); // **¡Tiempo aumentado a 8 segundos para que se pueda leer bien!**
    }

    /**
     * 7. Aparece el botón de sorpresa.
     */
    function showButton() {
        animateIn(botonSorpresa);

        // 8. Al tocar el botón...
        botonSorpresa.addEventListener('click', handleSurprise);
    }

    /**
     * 8. Maneja la sorpresa final: fuegos artificiales y mensaje "Te ganaste una oblea".
     */
    function handleSurprise() {
        // Oculta el contenedor principal con una animación elegante
        animateOut(container, () => {
             container.remove(); // Elimina después de la animación para limpiar el espacio
        });
        
        // Muestra el contenedor final
        resultadoFinal.style.display = 'flex';
        
        // El mensaje final
        mensajeFinal.textContent = "¡Te ganaste una oblea! 🥳";

        // Lanza los fuegos artificiales
        for (let i = 0; i < 15; i++) {
            setTimeout(createFirework, i * 400); // Lanza un fuego cada 400ms
        }
    }

    /**
     * Función para crear la animación de un fuego artificial (partículas).
     */
    function createFirework() {
        const fireworkCenter = {
            x: Math.random() * window.innerWidth, // Posición x aleatoria
            y: Math.random() * window.innerHeight * 0.7 + window.innerHeight * 0.1 // Posición y en la mitad superior
        };

        const particleCount = 30;
        // Colores más vibrantes para los fuegos
        const colors = ['#FFD700', '#FF69B4', '#ADFF2F', '#00FFFF', '#FF4500']; 

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            particle.style.left = `${fireworkCenter.x}px`;
            particle.style.top = `${fireworkCenter.y}px`;
            
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            const angle = Math.random() * 2 * Math.PI;
            const distance = Math.random() * 120 + 60; // Explosión más grande
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            particle.style.setProperty('--x', `${x}px`);
            particle.style.setProperty('--y', `${y}px`);
            
            particle.style.animationDelay = `${Math.random() * 0.2}s`;

            fireworksContainer.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 1500);
        }
    }

    // ¡Inicia todo el proceso!
    startSequence();
});