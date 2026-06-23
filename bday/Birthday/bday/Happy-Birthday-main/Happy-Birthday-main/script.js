document.addEventListener('DOMContentLoaded', function() {
    const birthDate = new Date('2006-06-25T00:00:00');
    const countdownElement = document.getElementById('countdown');
    const count = document.getElementById('count');
    const loadingText = document.getElementById('loadingText');
    const countScreen = document.getElementById('countScreen');
    const mainContainer = document.getElementById('main');
    const scroller = document.getElementById('hall-of-fame-scroller');
    const scrollLeftBtn = document.getElementById('scroll-left-btn');
    const scrollRightBtn = document.getElementById('scroll-right-btn');
    const videoUploadInput = document.getElementById('video-upload');
    const videoPlayer = document.getElementById('video-player');
    const videoUploadLabel = document.getElementById('video-upload-label');

    function updateAge() {
        const now = new Date();
        let years = now.getFullYear() - birthDate.getFullYear();
        let months = now.getMonth() - birthDate.getMonth();
        let days = now.getDate() - birthDate.getDate();
        let hours = now.getHours() - birthDate.getHours();
        let minutes = now.getMinutes() - birthDate.getMinutes();
        let seconds = now.getSeconds() - birthDate.getSeconds();

        if (seconds < 0) { seconds += 60; minutes--; }
        if (minutes < 0) { minutes += 60; hours--; }
        if (hours < 0) { hours += 24; days--; }
        if (days < 0) {
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
            months--;
        }
        if (months < 0) { months += 12; years--; }

        countdownElement.innerHTML = `${years}y ${months}m ${days}d <br> ${hours}h ${minutes}m ${seconds}s`;
    }

    function initializePage() {
        AOS.init({ duration: 800, once: true });
        lightGallery(document.getElementById('lightgallery'), { speed: 500, download: false });

        if (scroller && scrollLeftBtn && scrollRightBtn) {
            const card = scroller.querySelector('.snap-center');
            if (card) {
                const gap = parseInt(window.getComputedStyle(card.parentElement).gap) || 16;
                const cardWidth = card.offsetWidth + gap;

                scrollRightBtn.addEventListener('click', () => {
                    scroller.scrollBy({ left: cardWidth, behavior: 'smooth' });
                });
                scrollLeftBtn.addEventListener('click', () => {
                    scroller.scrollBy({ left: -cardWidth, behavior: 'smooth' });
                });
            }
        }

        if (videoUploadInput && videoPlayer && videoUploadLabel) {
            videoUploadLabel.addEventListener('click', () => videoUploadInput.click());
            videoUploadInput.addEventListener('change', (event) => {
                const file = event.target.files[0];
                if (file) {
                    const videoURL = URL.createObjectURL(file);
                    videoPlayer.src = videoURL;
                    videoPlayer.classList.remove('hidden');
                    videoUploadLabel.classList.add('hidden');
                    videoPlayer.play();
                }
            });
        }
    }

    function createStars() {
        for (let i = 0; i < 120; i++) {
            const s = document.createElement('div');
            s.className = 'star';
            s.innerHTML = '✨';
            s.style.left = `${Math.random() * 100}%`;
            s.style.top = `${Math.random() * 100}%`;
            s.style.fontSize = `${10 + Math.random() * 20}px`;
            s.style.animationDuration = `${1 + Math.random() * 3}s`;
            document.body.appendChild(s);
        }
    }

    function createBalloons() {
        const emojis = ['🎈','🎈','🎈','💖','🎀','🎉','🎊','🎁','🌸'];
        for (let i = 0; i < 35; i++) {
            const b = document.createElement('div');
            b.className = 'balloon';
            b.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            b.style.left = `${Math.random() * 100}%`;
            b.style.animationDuration = `${6 + Math.random() * 8}s`;
            b.style.animationDelay = `${Math.random() * 5}s`;
            b.style.fontSize = `${35 + Math.random() * 50}px`;
            document.body.appendChild(b);
        }
    }

    function createConfetti() {
        const colors = ['#ff0', '#0ff', '#0f0', '#fff', '#f00', '#ff69b4', '#00f', 'orange'];
        for (let i = 0; i < 250; i++) {
            const c = document.createElement('div');
            c.className = 'confetti';
            c.style.left = `${Math.random() * 100}%`;
            c.style.background = colors[Math.floor(Math.random() * colors.length)];
            c.style.animationDuration = `${3 + Math.random() * 5}s`;
            c.style.animationDelay = `${Math.random() * 5}s`;
            c.style.width = `${5 + Math.random() * 10}px`;
            c.style.height = `${5 + Math.random() * 10}px`;
            document.body.appendChild(c);
        }
    }

    function revealPage() {
        countScreen.style.display = 'none';
        mainContainer.classList.remove('hidden');
        createStars();
        createBalloons();
        createConfetti();
        initializePage();
    }

    let countdown = 3;
    count.innerHTML = countdown;
    const interval = setInterval(() => {
        countdown -= 1;
        if (countdown >= 0) {
            count.innerHTML = countdown;
        }
        if (countdown < 0) {
            clearInterval(interval);
            count.style.display = 'none';
            loadingText.style.display = 'block';
            setTimeout(revealPage, 3500);
        }
    }, 1000);

    setInterval(updateAge, 1000);
    updateAge();

    const canvas = document.getElementById('sakura-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let petals = [];
        const numPetals = 50;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        function Petal() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height * 2 - canvas.height;
            this.w = 25 + Math.random() * 15;
            this.h = 20 + Math.random() * 10;
            this.opacity = this.w / 40;
            this.xSpeed = 1.5 + Math.random() * 2;
            this.ySpeed = 1 + Math.random();
        }

        Petal.prototype.draw = function() {
            if (this.y > canvas.height || this.x > canvas.width) {
                this.x = -this.w;
                this.y = Math.random() * canvas.height * 2 - canvas.height;
                this.xSpeed = 1.5 + Math.random() * 2;
                this.ySpeed = 1 + Math.random();
            }
            ctx.globalAlpha = this.opacity;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.bezierCurveTo(this.x + this.w / 2, this.y - this.h / 2, this.x + this.w, this.y, this.x + this.w / 2, this.y + this.h / 2);
            ctx.bezierCurveTo(this.x, this.y + this.h, this.x - this.w / 2, this.y, this.x, this.y);
            ctx.closePath();
            ctx.fillStyle = '#FFB7C5';
            ctx.fill();
        };

        Petal.prototype.update = function() {
            this.x += this.xSpeed;
            this.y += this.ySpeed;
            this.draw();
        };

        function createPetals() {
            petals = [];
            for (let i = 0; i < numPetals; i++) {
                petals.push(new Petal());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            petals.forEach(petal => petal.update());
            requestAnimationFrame(animate);
        }

        createPetals();
        animate();
    }
});

