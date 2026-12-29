let currentSlide = 0;
let personalityMusicTimer = null;

const slides = document.querySelectorAll(".slide");


function nextSlide() {
const creditosMusic = document.getElementById("creditos-music");
    if (currentSlide >= slides.length - 1) {
        return;
    }

    // PARAR MÚSICAS DAS CALLS
    const videoIds = [
        "calls-intro-video",
        "kahoot-video",
        "fortnite-video",
        "gartic-video"
    ];

    videoIds.forEach(id => {
        const video = document.getElementById(id);

        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    });

    const trotesAudio = document.getElementById("trotes-audio");

    if (trotesAudio) {
        trotesAudio.pause();
        trotesAudio.currentTime = 0;
    }

    // MUDAR DE SLIDE
    const previousSlide = slides[currentSlide].id;
if (previousSlide === "creditos") {
    creditosMusic.pause();
    creditosMusic.currentTime = 0;
}
    slides[currentSlide].classList.remove("active");

    currentSlide++;

    slides[currentSlide].classList.add("active");

    const currentSlideId = slides[currentSlide].id;// MÚSICA DAS ESTATÍSTICAS
// MÚSICA DOS CRÉDITOS FINAIS
if (currentSlideId === "mensagem-final") {
    creditosMusic.currentTime = 0;
    creditosMusic.play().catch(error => {
        console.log("A reprodução automática foi bloqueada.", error);
    });
}
const statsMusic = document.getElementById("estatisticas-music");

// Começar no primeiro slide das estatísticas
if (currentSlideId === "total") {
    statsMusic.currentTime = 0;
    statsMusic.play().catch(error => {
        console.log("A reprodução automática foi bloqueada.", error);
    });
}

// Parar ao sair do gráfico mensal
if (currentSlideId === "calls-intro") {
    statsMusic.pause();
    statsMusic.currentTime = 0;
}

    // MÚSICAS DAS CALLS
    const musicBySlide = {
        "calls-intro": "calls-intro-video",
        "calls-kahoot": "kahoot-video",
        "calls-fortnite": "fortnite-video",
        "calls-gartic": "gartic-video",
        "calls-trotes": "trotes-audio"
    };

    const videoId = musicBySlide[currentSlideId];

    if (videoId) {
        const video = document.getElementById(videoId);

        video.play().catch(error => {
            console.log("A reprodução automática foi bloqueada.", error);
        });
    }

    // MÚSICA DAS PERSONALIDADES
    const personalityMusic = document.getElementById("personalidades-music");
    const finalMusic = document.getElementById("personalidade-final-music");

    if (currentSlideId === "personalidades") {

        personalityMusic.currentTime = 0;
        personalityMusic.play().catch(error => {
            console.log("A reprodução automática foi bloqueada.", error);
        });

        personalityMusicTimer = setTimeout(() => {
            personalityMusic.pause();
            personalityMusic.currentTime = 0;
        }, 30000);
    }

    if (currentSlideId === "personalidade-final") {

        clearTimeout(personalityMusicTimer);

        personalityMusic.pause();
        personalityMusic.currentTime = 0;

        finalMusic.currentTime = 0;
        finalMusic.play().catch(error => {
            console.log("A reprodução automática foi bloqueada.", error);
        });
    }

    if (previousSlide === "personalidade-final") {
        finalMusic.pause();
        finalMusic.currentTime = 0;
    }

    // ANIMAÇÕES
    if (currentSlideId === "total") {
        animateCounter();
    }

    if (currentSlideId === "top-channel") {
        animateChannelCounter();
    }

    if (currentSlideId === "ghost-channel") {
        animateNumber("ghost-counter", 1);
    }

    if (currentSlideId === "third-place") {
        animateNumber("third-counter", 67017);
    }

    if (currentSlideId === "second-place") {
        animateNumber("second-counter", 94816);
    }

    if (currentSlideId === "first-place") {
        animateNumber("first-counter", 99321);
    }

    if (currentSlideId === "top-month") {
        animateNumber("month-counter", 102875);
    }

    if (currentSlideId === "bottom-month") {
        animateNumber("bottom-month-counter", 33222);
    }

if (currentSlideId === "year-chart") {
    createActivityChart();
}

}

function animateCounter() {
    animateNumber("counter", 852444);
}

function animateChannelCounter() {
    animateNumber("channel-counter", 715658);
}

function animateNumber(elementId, target) {
    const counter = document.getElementById(elementId);
    const duration = 2500;
    const start = performance.now();

    function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);

        counter.textContent = Math.floor(target * eased)
            .toLocaleString("pt-PT");

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}
let activityChart = null;

function createActivityChart() {
    if (activityChart) return;

    const canvas = document.getElementById("activity-chart");
    const ctx = canvas.getContext("2d");

    activityChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: [
                "Jan", "Fev", "Mar", "Abr",
                "Mai", "Jun", "Jul", "Ago",
                "Set", "Out", "Nov", "Dez"
            ],
            datasets: [{
                label: "Mensagens",
                data: [
                    88315, 85040, 49071, 102123,
                    64740, 50310, 71222, 102875,
                    101201, 53949, 47102, 33222
                ],
                backgroundColor: "#8affc1",
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 1500
            },
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    ticks: { color: "#aaaab5" },
                    grid: { display: false }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#aaaab5",
                        callback: value => (value / 1000) + "k"
                    },
                    grid: {
                        color: "#ffffff15"
                    }
                }
            }
        }
    });
}