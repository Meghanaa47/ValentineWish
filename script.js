const slides = [
    {
        title: "First, a memory... 📸",
        message: "Every moment we spend together is my favorite. You make every day feel like a celebration just by being you!",
        photo: "https://images.pexels.com/photos/8185454/pexels-photo-8185454.jpeg",
        btn: "Keep going... 😊"
    },
    {
        title: "You are special ✨",
        message: "I looked for the best person in the world, and I found you. I promise to always make you smile and laugh!",
        photo: "https://static.vecteezy.com/system/resources/previews/051/703/167/non_2x/arrangement-of-pink-roses-and-petals-on-a-soft-pink-background-for-a-calming-aesthetic-free-photo.jpeg",
        btn: "One more thing... 🙊"
    },
    {
        title: "A little promise 🤝",
        message: "I will be your best friend, your partner, and your biggest fan. I will always share my snacks with you!",
        photo: "https://images.stockcake.com/public/2/c/5/2c589bf9-8842-471f-be4a-969c415aec0f_large/romantic-roses-arrangement-stockcake.jpg",
        btn: "Ready for the question? 💘"
    },
    {
        title: "Will you be mine? ❤️",
        message: "You are my favorite human. Will you make me the luckiest person ever and say YES to being together?",
        photo: "https://media.istockphoto.com/id/1365013018/photo/bunch-of-beautiful-red-roses.jpg?s=612x612&w=0&k=20&c=MsY56ZzNFSPdn7ncoBpOEszHI3it8beaLtVE04TdlhI=",
        btn: "YES, I WILL! 💖",
        isFinal: true
    }
];

let currentStep = 0;

function nextPage() {
    if (currentStep < slides.length) {
        const data = slides[currentStep];
        
        // 1. Update Text with a small fade effect
        const textFlow = document.getElementById('text-flow');
        textFlow.style.opacity = 0;
        
        setTimeout(() => {
            document.getElementById('title').innerText = data.title;
            document.getElementById('message').innerText = data.message;
            textFlow.style.opacity = 1;
        }, 300);
        
        // 2. Update Photo
        document.getElementById('display-photo').style.backgroundImage = `url('${data.photo}')`;
        
        // 3. Update Progress Bar
        document.getElementById('bar').style.width = ((currentStep + 1) / slides.length) * 100 + "%";

        // 4. Update Buttons
        const btnArea = document.getElementById('button-area');
        btnArea.innerHTML = `<button class="btn btn-next" onclick="${data.isFinal ? 'startCelebration()' : 'nextPage()'}">${data.btn}</button>`;
        
        // 5. Logic for the Runaway 'No' Button
        if (data.isFinal) {
            const noBtn = document.createElement('button');
            noBtn.className = 'btn btn-no';
            noBtn.innerText = 'No 😜';
            noBtn.id = 'run-away';
            btnArea.appendChild(noBtn);
            
            noBtn.addEventListener('mouseover', () => {
                // Generate random position within the viewport
                const x = Math.random() * (window.innerWidth - 150);
                const y = Math.random() * (window.innerHeight - 100);
                
                noBtn.style.position = 'fixed';
                noBtn.style.left = x + 'px';
                noBtn.style.top = y + 'px';
                noBtn.innerText = "Wrong choice! 😂";
            });
        }
        currentStep++;
    }
}

function startCelebration() {
    // Hide the card and progress bar
    document.getElementById('main-card').style.display = 'none';
    document.querySelector('.progress-container').style.display = 'none';

    // Show the Big Finale page
    const partyPage = document.getElementById('party-page');
    partyPage.style.display = 'flex';

    // Trigger Heart & Flower rain
    setInterval(dropEmoji, 150);
}

function dropEmoji() {
    const emojis = ['❤️', '🌹', '🌸', '💖', '✨', '🌷'];
    const container = document.getElementById('confetti-wrap');
    const e = document.createElement('div');
    
    e.className = 'confetti'; 
    e.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    e.style.left = Math.random() * 100 + 'vw';
    e.style.fontSize = Math.random() * 20 + 20 + 'px';
    e.style.position = 'absolute';
    e.style.top = '-50px';
    e.style.zIndex = '100';
    
    container.appendChild(e);

    // Simple falling animation using JS Web Animations API
    const fall = e.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { transform: `translateY(110vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: Math.random() * 3000 + 2000,
        easing: 'linear'
    });

    fall.onfinish = () => e.remove();
}