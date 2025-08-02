document.addEventListener('DOMContentLoaded', function() {
    const envelope = document.getElementById('envelope');
    const imageContainer = document.getElementById('imageContainer');
    const closeBtn = document.getElementById('closeBtn');
    const specialImage = document.getElementById('specialImage');

    // Función para crear partículas de corazones
    function createHeartParticles(x, y) {
        for (let i = 0; i < 8; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart-particle';
            heart.innerHTML = '❤️';
            heart.style.left = (x - 10 + Math.random() * 20) + 'px';
            heart.style.top = (y - 10 + Math.random() * 20) + 'px';
            heart.style.animationDelay = (Math.random() * 0.5) + 's';
            
            document.body.appendChild(heart);
            
            // Remover la partícula después de la animación
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 3000);
        }
    }

    // Función para mostrar la imagen
    function showImage() {
        imageContainer.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Reproducir sonido de corazón (opcional)
        playHeartSound();
    }

    // Función para ocultar la imagen
    function hideImage() {
        imageContainer.classList.remove('show');
        document.body.style.overflow = 'auto';
    }

    // Función para reproducir sonido (opcional)
    function playHeartSound() {
        // Crear un sonido simple usando Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.3);
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } catch (e) {
            console.log('Audio no disponible');
        }
    }

    // Event listener para hacer clic en la carta
    envelope.addEventListener('click', function(e) {
        const rect = envelope.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        // Crear partículas de corazones
        createHeartParticles(x, y);
        
        // Mostrar la imagen después de un pequeño delay
        setTimeout(() => {
            showImage();
        }, 500);
        
        // Añadir efecto de click
        envelope.style.transform = 'scale(0.95)';
        setTimeout(() => {
            envelope.style.transform = '';
        }, 150);
    });

    // Event listener para cerrar la imagen
    closeBtn.addEventListener('click', hideImage);

    // Cerrar con tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            hideImage();
        }
    });

    // Cerrar haciendo clic fuera de la imagen
    imageContainer.addEventListener('click', function(e) {
        if (e.target === imageContainer) {
            hideImage();
        }
    });

    // Prevenir que la imagen se cierre al hacer clic en ella
    specialImage.addEventListener('click', function(e) {
        e.stopPropagation();
    });

    // Añadir efectos de hover adicionales
    envelope.addEventListener('mouseenter', function() {
        this.style.filter = 'brightness(1.1)';
    });

    envelope.addEventListener('mouseleave', function() {
        this.style.filter = 'brightness(1)';
    });

    // Crear corazones flotantes de fondo ocasionalmente
    function createBackgroundHearts() {
        const heart = document.createElement('div');
        heart.innerHTML = '💕';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.top = window.innerHeight + 'px';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.opacity = '0.3';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1';
        heart.style.animation = 'floatUp 8s linear forwards';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 8000);
    }

    // Crear corazones de fondo cada cierto tiempo
    setInterval(createBackgroundHearts, 3000);
});