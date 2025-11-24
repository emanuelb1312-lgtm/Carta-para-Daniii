// El array sincronizado de la letra del Duki con la SINCRONIZACIÓN y LAYOUTS FINALES
// **IMPORTANTE**: Reemplaza las URL_IMAGEN_X.jpg con tus propias URL de imágenes.
const LETRA_SINCRONIZADA = [
    // --- Grupo 1 (Layout A: Texto IZQ, Imagen IZQ) ---
    { texto: "Uuh-uh", duracion: 3000, imagen: "https://i.postimg.cc/0QBcmMQw/por-que-aullan-los-perros.jpg", layout: "layout-A" }, 
    { texto: "Uuh-uh", duracion: 4000, imagen: "", layout: "layout-A" }, 
    { texto: "Uu-uh", duracion: 3500, imagen: "", layout: "layout-A" },

    // --- Grupo 2 (Layout B: Texto DER, Imagen IZQ) ---
    { texto: "♪♪♪", duracion: 1500, imagen: "", layout: "layout-B" },
    { texto: "Uuuh", duracion: 3000, imagen: "https://i.postimg.cc/JnDdpcSq/IMG-20251122-134805.png", layout: "layout-B" }, 
    { texto: "Si pudiera bajarte una estrella del cielo", duracion: 4000, imagen: "", layout: "layout-B" }, 
    
    // --- Grupo 3 (Layout C: Texto IZQ, Imagen DER) ---
    { texto: "Lo haria sin pensarlo 2 veces", duracion: 3000, imagen: "", layout: "layout-C" },
    { texto: "Porque te quiero, ay", duracion: 2000, imagen: "https://i.postimg.cc/gjkHXZ18/images-(3).jpg", layout: "layout-C" }, 
    { texto: "♪♪♪", duracion: 2000, imagen: "", layout: "layout-C" }
];

const DURACION_TOTAL = LETRA_SINCRONIZADA.reduce((acc, linea) => acc + linea.duracion, 0); 
let lineaIndex = 0; 
let scrollInterval; 
const contenedorLetra = document.getElementById('contenedorLetra');


// --- LÓGICA DE APARICIÓN SINCRONIZADA ---
function mostrarLinea() {
    if (lineaIndex >= LETRA_SINCRONIZADA.length) {
        detenerMusicaYScroll(); 
        return;
    }

    const lineaActual = LETRA_SINCRONIZADA[lineaIndex];
    const lineaDiv = document.createElement('div');
    lineaDiv.classList.add('linea-completa');
    lineaDiv.classList.add(lineaActual.layout); 
    lineaDiv.style.opacity = '0'; 
    
    const textoSpan = document.createElement('span');
    textoSpan.classList.add('linea-texto');
    textoSpan.textContent = lineaActual.texto;

    let imagenDiv = null;
    if (lineaActual.imagen) {
        imagenDiv = document.createElement('div');
        imagenDiv.classList.add('linea-imagen');
        imagenDiv.innerHTML = `<img src="${lineaActual.imagen}" alt="Imagen sincronizada">`;
    }

    if (lineaActual.layout === "layout-B") {
        if (imagenDiv) {
            lineaDiv.appendChild(imagenDiv);
        }
        lineaDiv.appendChild(textoSpan);
    } else {
        lineaDiv.appendChild(textoSpan);
        if (imagenDiv) {
            lineaDiv.appendChild(imagenDiv);
        }
    }

    contenedorLetra.appendChild(lineaDiv);

    setTimeout(() => {
        lineaDiv.style.opacity = '1';
    }, 50); 
    
    lineaIndex++;
    setTimeout(mostrarLinea, lineaActual.duracion);
}


// --- FUNCIONES PRINCIPALES DE CONTROL ---
function iniciarCarta() {
    document.querySelector('.control-audio').style.display = 'none';

    const audio1 = document.getElementById('musicaUno');
    audio1.play();

    mostrarLinea();
    
    // Lógica para el scroll constante
    setTimeout(() => {
        const DURACION_SCROLL_MS = 26000;
        const totalScrollHeight = document.body.scrollHeight - window.innerHeight;
        
        const scrollPerInterval = 1; 
        const intervalTime = (DURACION_SCROLL_MS / totalScrollHeight) * 1.55; 

        scrollInterval = setInterval(function() {
            if (window.scrollY < totalScrollHeight) {
                window.scrollBy(0, scrollPerInterval);
            } else {
                clearInterval(scrollInterval);
            }
        }, intervalTime); 
    }, 100); 
}

function detenerMusicaYScroll() {
    clearInterval(scrollInterval);
    
    const audio1 = document.getElementById('musicaUno');
    audio1.pause();
    
    document.getElementById('mensajeParteDos').style.display = 'block';

    setTimeout(() => {
        document.getElementById('controlAudioDos').style.display = 'block';
    }, 500); 
}

function iniciarSegundaMusica() {
    // 1. Ocultar elementos de la Parte 2
    document.getElementById('controlAudioDos').style.display = 'none';
    document.getElementById('mensajeParteDos').style.display = 'none'; 
    document.getElementById('contenedorLetra').style.display = 'none'; 
    
    // 2. MOSTRAR PARTES 3, 4, 5, 6, 7 y 8
    document.getElementById('paginaTres').style.display = 'block';
    document.getElementById('paginaCuatro').style.display = 'block'; 
    document.getElementById('paginaCinco').style.display = 'block'; 
    document.getElementById('paginaSeis').style.display = 'block'; 
    document.getElementById('paginaSiete').style.display = 'block'; 
    document.getElementById('paginaOcho').style.display = 'block'; 

    // 3. Remover el fondo negro para que la Parte 8 se vea sobre el color original
    document.body.classList.remove('fondo-negro');

    // 4. Reproducir la segunda música (detener la primera si aún sonaba)
    const audio1 = document.getElementById('musicaUno');
    if (!audio1.paused) audio1.pause();
    
    const audio2 = document.getElementById('musicaDos');
    audio2.play();

    // 5. Desplazamiento suave al inicio de la Parte 3
    const targetElement = document.getElementById('paginaTres'); 
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}


function iniciarTerceraMusica() {
    // Detener música anterior
    const audio2 = document.getElementById('musicaDos');
    if (!audio2.paused) audio2.pause();
    
    // Reproducir la nueva música
    const audio3 = document.getElementById('musicaTres');
    audio3.play();
}


// --- LÓGICA DE CORAZONES FLOTANTES ---
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '❤️'; 
    
    // Genera una posición horizontal aleatoria
    const startX = Math.random() * window.innerWidth;
    heart.style.left = `${startX}px`;
    
    // Los corazones empiezan justo debajo del viewport
    heart.style.bottom = `-50px`; 
    
    // Valores de movimiento horizontal aleatorio para la animación
    const randomX = (Math.random() - 0.5) * 200; 

    heart.style.setProperty('--x-random', `${randomX}px`);
    
    document.body.appendChild(heart);

    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

// Intervalo que lanza un nuevo corazón cada 30000ms (30s) para que salgan pocos.
setInterval(createHeart, 30000);
