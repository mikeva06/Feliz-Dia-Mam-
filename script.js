// El script.js permanece exactamente igual que antes
// Mensajes emotivos para mamá
const mensajes = [
    "💖 Mamá, gracias por ser mi refugio, mi guía y mi amor más sincero. En este Día de la Madre quiero recordarte lo mucho que te amo y lo agradecido que estoy por tenerte como mamá💖",
    "🌸 Feliz Día de la Madre. Gracias por cada consejo, cada abrazo y cada sacrificio que hiciste por mí. 🌸",
    "💝 Mamá, se que casi nunca te lo digo verbalmente, pero te amo con todo mi corazón. Gracias por cuidarme y apoyarme. Feliz día. 💝",
    "🌺 Hoy quiero decirte que eres una mujer maravillosa, fuerte y llena de amor. Gracias por enseñarme tanto y por estar siempre para mí. 🌺",
    "💕 Eres la mejor mamá del mundo. 💕",
    "🌷 Eres y siempre seras un ejemplo para mí. Ya cuando vuelva a pucallpa celebramos juntos tu día, aunque sea atrasado. 🌷",
    "💗 Gracias por cada sacrificio y cada abrazo. 💗"
];

let mensajeActual = 0;

// Elementos del DOM
const envelope = document.getElementById('envelope');
const initialScreen = document.getElementById('initial-screen');
const messagesScreen = document.getElementById('messages-screen');
const finalScreen = document.getElementById('final-screen');
const messageCard = document.getElementById('message-card');
const continueBtn = document.getElementById('continue-btn');
const restartBtn = document.getElementById('restart-btn');

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    crearEfectosFlotantes();
});

// Abrir sobre
envelope.addEventListener('click', function() {
    envelope.classList.add('open');
    
    setTimeout(() => {
        initialScreen.classList.remove('active');
        messagesScreen.classList.add('active');
        mostrarMensaje();
    }, 800);
});

function mostrarMensaje() {
    messageCard.innerHTML = `<div class="message-text">${mensajes[mensajeActual]}</div>`;
    
    setTimeout(() => {
        document.querySelector('.message-text').classList.add('show');
        messageCard.classList.add('fade-in');
    }, 100);
    
    setTimeout(() => {
        messageCard.classList.remove('fade-in');
    }, 2000);
}

continueBtn.addEventListener('click', function() {
    mensajeActual++;
    
    if (mensajeActual < mensajes.length) {
        mostrarMensaje();
    } else {
        messagesScreen.classList.remove('active');
        finalScreen.classList.add('active');
    }
});

restartBtn.addEventListener('click', function() {
    mensajeActual = 0;
    envelope.classList.remove('open');
    finalScreen.classList.remove('active');
    initialScreen.classList.add('active');
});

function crearEfectosFlotantes() {
    for (let i = 0; i < 15; i++) {
        crearPetal();
    }
    
    setInterval(crearCorazonFlotante, 2000);
}

function crearPetal() {
    const petalo = document.createElement('div');
    petalo.className = 'petal';
    petalo.innerHTML = ['🌸', '🌺', '🌷', '🌹'][Math.floor(Math.random() * 4)];
    petalo.style.left = Math.random() * 100 + '%';
    petalo.style.animationDuration = (Math.random() * 10 + 10) + 's';
    petalo.style.animationDelay = Math.random() * 5 + 's';
    document.querySelector('.floating-petals').appendChild(petal);
    
    setTimeout(() => {
        petalo.remove();
    }, 20000);
}

function crearCorazonFlotante() {
    const corazon = document.createElement('div');
    corazon.className = 'heart-float';
    corazon.innerHTML = ['💖', '💝', '💕', '💗'][Math.floor(Math.random() * 4)];
    corazon.style.left = Math.random() * 100 + '%';
    corazon.style.animationDuration = (Math.random() * 5 + 6) + 's';
    document.querySelector('.floating-hearts').appendChild(corazon);
    
    setTimeout(() => {
        corazon.remove();
    }, 9000);
}

document.querySelectorAll('.continue-btn, .restart-btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});