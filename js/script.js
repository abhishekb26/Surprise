/* ===== PERSONAL DATA ===== */
const girlName = "Sahana Y S";
const nickname = "My Junior";
const password = "sahana2610"; // Change this to your desired password

/* ===== WAIT FOR DOM TO LOAD ===== */
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize proposal text
    document.getElementById("proposalText").innerText = `${girlName}, Will You Be Mine Forever? ❤️`;
    
    /* ===== PASSWORD UNLOCK BUTTON ===== */
    const unlockBtn = document.getElementById("unlockBtn");
    const passwordInput = document.getElementById("passwordInput");
    
    unlockBtn.addEventListener('click', checkPassword);
    
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });
    
    /* ===== PASSWORD CHECK FUNCTION ===== */
    function checkPassword() {
        const input = passwordInput.value;
        const errorMsg = document.getElementById("passwordError");
        
        if (input === password) {
            document.getElementById("passwordScreen").style.display = "none";
            document.getElementById("mainContent").style.display = "block";
            
            // Start rose petals falling automatically after unlock
            startRosePetals();
            setInterval(startRosePetals, 8000); // New petals every 8 seconds
            
            // Start animations
            setTimeout(typeName, 500);
        } else {
            errorMsg.innerText = "❌ Wrong password! Try again...";
            passwordInput.value = "";
            setTimeout(() => {
                errorMsg.innerText = "";
            }, 2000);
        }
    }
    
    /* ===== NAME TYPING ANIMATION WITH GLOW ===== */
    function typeName() {
        const mainTitle = document.getElementById("mainTitle");
        const nameText = `Happy Valentine's Day <span class="glow-name">${girlName}</span> ❤️`;
        const subtitle = `<br><span style="font-size:1.5rem;">Forever Yours, ${nickname}</span>`;
        
        let i = 0;
        let currentHTML = "";
        let inTag = false;
        let fullHTML = nameText;
        
        function typeChar() {
            if (i < fullHTML.length) {
                if (fullHTML[i] === '<') {
                    inTag = true;
                }
                
                currentHTML += fullHTML[i];
                
                if (fullHTML[i] === '>') {
                    inTag = false;
                }
                
                mainTitle.innerHTML = currentHTML;
                i++;
                setTimeout(typeChar, inTag ? 0 : 80);
            } else {
                // After name is typed, add subtitle
                setTimeout(() => {
                    mainTitle.innerHTML += subtitle;
                    // Then start the message typewriter
                    setTimeout(typeWriter, 500);
                }, 500);
            }
        }
        
        typeChar();
    }
    
    /* ===== TYPEWRITER MESSAGE ===== */
    const message = `${girlName}, from the moment you walked into my life,
you became my peace, my happiness, my forever.
You are not just my love…
you are my heart, ${nickname}. ❤️`;
    
    let messageIndex = 0;
    function typeWriter() {
        if (messageIndex < message.length) {
            document.getElementById("text").innerHTML += message.charAt(messageIndex);
            messageIndex++;
            setTimeout(typeWriter, 40);
        }
    }
    
    /* ===== REVEAL PHOTOS ON CLICK ===== */
    const frames = document.querySelectorAll('.frame');
    frames.forEach(frame => {
        frame.addEventListener('click', function() {
            this.classList.add('reveal');
        });
    });
    
    /* ===== OPEN HEART BUTTON ===== */
    const heartBtn = document.getElementById("heartBtn");
    heartBtn.addEventListener('click', openPopup);
    
    function openPopup() {
        document.getElementById("popup").classList.add("show");
        document.getElementById("mainContent").classList.add("blur");
    }
    
    /* ===== CLOSE MODAL ===== */
    const closeBtn = document.getElementById("closeBtn");
    closeBtn.addEventListener('click', closePopup);
    
    function closePopup() {
        document.getElementById("popup").classList.remove("show");
        document.getElementById("mainContent").classList.remove("blur");
    }
    
    /* ===== YES BUTTON ===== */
    const yesBtn = document.getElementById("yesBtn");
    yesBtn.addEventListener('click', sayYes);
    
    function sayYes() {
        document.getElementById("response").innerText = `You just made me the happiest person alive ❤️✨`;
        
        // MASSIVE DIWALI CELEBRATION!
        startConfetti();
        startRosePetals();
        startPartySparks();
        startDiwaliFireworks();
        createBlastCircles();
        createCrackers();
        createSparklers();
        
        // More bursts after delays
        setTimeout(startDiwaliFireworks, 1000);
        setTimeout(createBlastCircles, 1500);
        setTimeout(createCrackers, 2000);
        
        fadeMusicIn();
    }
    
    /* ===== NO BUTTON (RUNNING AWAY) ===== */
    const noBtn = document.getElementById("noBtn");
    
    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        moveButton();
    });
    
    function moveButton() {
        // Add scared animation
        noBtn.classList.add('scared');
        setTimeout(() => {
            noBtn.classList.remove('scared');
        }, 300);
        
        const maxX = window.innerWidth > 768 ? 200 : 100;
        const maxY = window.innerWidth > 768 ? 200 : 100;
        const x = Math.random() * maxX - maxX / 2;
        const y = Math.random() * maxY - maxY / 2;
        noBtn.style.transform = `translate(${x}px, ${y}px)`;
        noBtn.style.transition = 'transform 0.3s ease';
    }
    
    /* ===== CONFETTI ===== */
    function startConfetti() {
        const count = window.innerWidth > 768 ? 150 : 80;
        for (let i = 0; i < count; i++) {
            const conf = document.createElement("div");
            conf.classList.add("confetti");
            conf.style.left = Math.random() * 100 + "vw";
            conf.style.background = Math.random() > 0.5 ? "red" : "pink";
            document.body.appendChild(conf);
            setTimeout(() => conf.remove(), 3000);
        }
    }
    
    /* ===== DIWALI STYLE FIREWORKS ===== */
    function createFirework(x, y) {
        const colors = ['#ff0000', '#ff6b6b', '#ffd700', '#ff1493', '#00ff00', '#0080ff', '#ff8c00', '#ff69b4'];
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'firework-particle';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = 100 + Math.random() * 100;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            particle.style.animation = `fireworkParticle 1s ease-out forwards`;
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');
            
            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 1000);
        }
        
        // Add CSS animation dynamically
        if (!document.getElementById('fireworkStyle')) {
            const style = document.createElement('style');
            style.id = 'fireworkStyle';
            style.textContent = `
                @keyframes fireworkParticle {
                    to {
                        transform: translate(var(--tx), var(--ty));
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    /* ===== BLAST CIRCLES ===== */
    function createBlastCircles() {
        const count = 5;
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const blast = document.createElement('div');
                blast.className = 'blast-circle';
                blast.style.left = (20 + Math.random() * 60) + '%';
                blast.style.top = (20 + Math.random() * 60) + '%';
                blast.style.width = '20px';
                blast.style.height = '20px';
                blast.style.border = '3px solid ' + ['#ff0000', '#ffd700', '#ff1493', '#00ff00'][Math.floor(Math.random() * 4)];
                document.body.appendChild(blast);
                setTimeout(() => blast.remove(), 1000);
            }, i * 200);
        }
    }
    
    /* ===== CRACKERS ===== */
    function createCrackers() {
        const crackerEmojis = ['💥', '✨', '🎆', '🎇', '⚡', '💫', '🌟'];
        const count = window.innerWidth > 768 ? 40 : 25;
        
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const cracker = document.createElement('div');
                cracker.className = 'cracker';
                cracker.textContent = crackerEmojis[Math.floor(Math.random() * crackerEmojis.length)];
                cracker.style.left = Math.random() * 100 + 'vw';
                cracker.style.top = '100vh';
                cracker.style.animationDelay = Math.random() * 0.5 + 's';
                document.body.appendChild(cracker);
                setTimeout(() => cracker.remove(), 2000);
            }, i * 50);
        }
    }
    
    /* ===== SPARKLERS ===== */
    function createSparklers() {
        const count = window.innerWidth > 768 ? 60 : 35;
        
        for (let i = 0; i < count; i++) {
            const sparkler = document.createElement('div');
            sparkler.className = 'sparkler';
            sparkler.style.left = Math.random() * 100 + 'vw';
            sparkler.style.top = '-20px';
            sparkler.style.setProperty('--tx', (Math.random() * 200 - 100) + 'px');
            sparkler.style.animationDelay = Math.random() * 0.5 + 's';
            document.body.appendChild(sparkler);
            setTimeout(() => sparkler.remove(), 1500);
        }
    }
    
    /* ===== MULTIPLE FIREWORK BURSTS ===== */
    function startDiwaliFireworks() {
        // Create multiple firework bursts at random positions
        const burstCount = window.innerWidth > 768 ? 8 : 5;
        
        for (let i = 0; i < burstCount; i++) {
            setTimeout(() => {
                const x = (20 + Math.random() * 60) * window.innerWidth / 100;
                const y = (20 + Math.random() * 60) * window.innerHeight / 100;
                createFirework(x, y);
            }, i * 300);
        }
    }
    
    /* ===== ROSE PETALS - Enhanced ===== */
    function startRosePetals() {
        const count = window.innerWidth > 768 ? 60 : 35;
        for (let i = 0; i < count; i++) {
            const petal = document.createElement("div");
            petal.classList.add("petal");
            petal.innerHTML = "🌹";
            petal.style.left = Math.random() * 100 + "vw";
            petal.style.animationDuration = (4 + Math.random() * 4) + "s";
            petal.style.fontSize = (18 + Math.random() * 15) + "px";
            petal.style.opacity = 0.7 + Math.random() * 0.3;
            document.body.appendChild(petal);
            setTimeout(() => petal.remove(), 8000);
        }
    }
    
    /* ===== PARTY SPARKS ===== */
    function startPartySparks() {
        const count = window.innerWidth > 768 ? 80 : 50;
        for (let i = 0; i < count; i++) {
            const spark = document.createElement("div");
            spark.classList.add("spark");
            spark.style.left = Math.random() * 100 + "vw";
            spark.style.background = ["red", "pink", "gold", "orange", "white"][Math.floor(Math.random() * 5)];
            spark.style.animationDuration = (1 + Math.random()) + "s";
            document.body.appendChild(spark);
            setTimeout(() => spark.remove(), 2000);
        }
    }
    
    /* ===== MUSIC FADE IN ===== */
    function fadeMusicIn() {
        const music = document.getElementById("bgMusic");
        music.volume = 0;
        music.play();
        let vol = 0;
        const fade = setInterval(() => {
            if (vol < 0.6) {
                vol += 0.02;
                music.volume = vol;
            } else {
                clearInterval(fade);
            }
        }, 200);
    }
    
});
