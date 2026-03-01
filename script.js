// ===== CURSOR =====
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.5;
    cursorY += (mouseY - cursorY) * 0.5;
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover эффекты для курсора
document.querySelectorAll('a, button, .gallery-card, .reason-card, .quote-dot, .quiz-btn, .meme-word, .meme-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2)';
        follower.style.transform = 'translate(-50%, -50%) scale(0.5)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        follower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// ===== PARTICLES =====
function createParticles() {
    const container = document.getElementById('heroParticles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        container.appendChild(particle);
    }
}
createParticles();

// ===== INTRO =====
function startSite() {
    const intro = document.getElementById('intro');
    const main = document.getElementById('mainSite');
    
    intro.style.opacity = '0';
    intro.style.transform = 'scale(1.5)';
    
    setTimeout(() => {
        intro.style.display = 'none';
        main.style.opacity = '1';
        main.style.visibility = 'visible';
        initAnimations();
    }, 500);
}

// ===== TILT ЭФФЕКТ =====
document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// ===== REASONS =====
function flipCard(card) {
    card.classList.toggle('flipped');
    
    const statFill = card.querySelector('.stat-fill');
    if (statFill && card.classList.contains('flipped')) {
        const width = statFill.style.width;
        statFill.style.width = '0';
        setTimeout(() => {
            statFill.style.width = width;
        }, 100);
    }
}

// ===== QUIZ =====
const questions = [
    {
        text: 'Сможет ли он развлекать зрителей?',
        answers: [
            { text: '💀 ДА ЛЕГКО', score: 5 },
            { text: '🤔 НУ ВРОДЕ ДА', score: 3 },
            { text: '🔥 КОНЕЧНО ДА!', score: 5 }
        ]
    },
    {
        text: 'Будет ли он стримить регулярно?',
        answers: [
            { text: '📅 ДА, ОН ОТВЕТСТВЕННЫЙ', score: 5 },
            { text: '🤷 КАК ПОЙДЁТ', score: 2 },
            { text: '⚡ ОН ЖЕ ЗАЖЖЁТ!', score: 4 }
        ]
    },
    {
        text: 'Соберёт ли он аудиторию?',
        answers: [
            { text: '👥 ДА, ОН ЖЕ КРУТОЙ!', score: 5 },
            { text: '📈 ПОСТЕПЕННО', score: 3 },
            { text: '🚀 ОН БУДЕТ ТОПОМ!', score: 5 }
        ]
    },
    {
        text: 'Готов ли он к первому стриму?',
        answers: [
            { text: '👑 ДА, ОН ГОТОВ!', score: 5 },
            { text: '🤔 ЕЩЁ БЫ ПОДГОТОВИТЬСЯ', score: 2 },
            { text: '💪 КОНЕЧНО ГОТОВ!', score: 5 }
        ]
    }
];

let currentQuestion = 0;
let totalScore = 0;

function showQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('questionText').textContent = q.text;
    
    const optionsContainer = document.querySelector('.quiz-options');
    optionsContainer.innerHTML = '';
    
    q.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-btn';
        btn.textContent = answer.text;
        btn.onclick = () => answerQuiz(answer.score);
        optionsContainer.appendChild(btn);
    });
}

function answerQuiz(score) {
    totalScore += score;
    currentQuestion++;
    
    if (currentQuestion >= questions.length) {
        showResult();
    } else {
        showQuestion();
    }
}

function showResult() {
    const maxScore = questions.length * 5;
    const percentage = (totalScore / maxScore) * 100;
    
    let emoji, title, text;
    
    if (percentage >= 80) {
        emoji = '🏆';
        title = 'ОН ГОТОВ НА 100%!';
        text = 'БРО, ЭТО БУДУЩАЯ ЛЕГЕНДА ТВИЧА! ИЗИ NO CAP, ГОРИТ!';
    } else if (percentage >= 50) {
        emoji = '🔥';
        title = 'ХОРОШИЙ ПОТЕНЦИАЛ!';
        text = 'ВСЁ БУДЕТ ХОРОШО, ГЛАВНОЕ НАЧАТЬ!';
    } else {
        emoji = '💪';
        title = 'ВСЁ ПОЛУЧИТСЯ!';
        text = 'ГЛАВНОЕ ВЕРИТЬ В СЕБЯ И ВСЁ БУДЕТ ТОП!';
    }
    
    document.querySelector('.quiz-question').style.display = 'none';
    document.querySelector('.quiz-options').style.display = 'none';
    document.getElementById('quizResult').style.display = 'block';
    document.getElementById('resultEmoji').textContent = emoji;
    document.getElementById('resultTitle').textContent = title;
    document.getElementById('resultText').textContent = text;
}

function restartQuiz() {
    currentQuestion = 0;
    totalScore = 0;
    document.querySelector('.quiz-question').style.display = 'block';
    document.querySelector('.quiz-options').style.display = 'flex';
    document.getElementById('quizResult').style.display = 'none';
    showQuestion();
}

showQuestion();

// ===== QUOTES =====
let currentQuote = 0;
const quoteElements = document.querySelectorAll('.quote');
const dotsContainer = document.getElementById('quoteDots');

quoteElements.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'quote-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToQuote(i);
    dotsContainer.appendChild(dot);
});

function goToQuote(index) {
    quoteElements[currentQuote].classList.remove('active');
    quoteElements[currentQuote].classList.add('exit');
    
    setTimeout(() => {
        quoteElements[currentQuote].classList.remove('exit');
    }, 600);
    
    currentQuote = index;
    quoteElements[currentQuote].classList.add('active');
    
    document.querySelectorAll('.quote-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentQuote);
    });
}

function nextQuote() {
    let next = currentQuote + 1;
    if (next >= quoteElements.length) next = 0;
    goToQuote(next);
}

setInterval(nextQuote, 5000);

// ===== CONFETTI =====
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

function launchConfetti() {
    for (let i = 0; i < 400; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            vx: Math.random() * 6 - 3,
            vy: Math.random() * 5 + 3,
            size: Math.random() * 12 + 6,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 15 - 7.5
        });
    }
    animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    confetti.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        p.rotation += p.rotationSpeed;
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
        
        if (p.y > canvas.height) {
            confetti.splice(i, 1);
        }
    });
    
    if (confetti.length > 0) {
        requestAnimationFrame(animateConfetti);
    }
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ===== SCROLL ANIMATIONS =====
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.gallery-card, .reason-card, .stat-box, .meme-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(el);
    });
}

// ===== EASTER EGGS =====
const easterEggs = ['🎮', '🔥', '💀', '👑', '⚡', '🚀', 'ИМБА', 'ИЗИ', 'NO CAP', 'ГОРИТ', '💯', '🤡'];
let eggCount = 0;

document.addEventListener('click', (e) => {
    eggCount++;
    if (eggCount % 15 === 0) {
        const egg = document.createElement('div');
        egg.textContent = easterEggs[Math.floor(Math.random() * easterEggs.length)];
        egg.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            font-size: 2rem;
            pointer-events: none;
            z-index: 9999;
            animation: floatUp 2s ease-out forwards;
        `;
        document.body.appendChild(egg);
        setTimeout(() => egg.remove(), 2000);
    }
});

const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% { transform: translateY(0) scale(1); opacity: 1; }
        100% { transform: translateY(-100px) scale(1.5); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===== GLITCH EFFECT =====
const glitchTitle = document.querySelector('.glitch');
if (glitchTitle) {
    setInterval(() => {
        glitchTitle.style.textShadow = `${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0px rgba(255, 0, 0, 0.5)`;
        setTimeout(() => {
            glitchTitle.style.textShadow = '';
        }, 100);
    }, 3000);
}

// ===== PARALLAX =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

console.log('%c🚀 БУДУЩИЙ СТРИМЕР ЗАГРУЖЕН!', 'font-size: 20px; color: #6366f1; text-shadow: 0 0 10px #6366f1;');
console.log('%cИЗИ NO CAP!', 'font-size: 14px; color: #fbbf24;');
