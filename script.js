// Navigation Logic
let currentPage = 1;

function nextPage(pageNumber) {
    const currentSection = document.querySelector('.page.active');
    const nextSection = document.getElementById(`page${pageNumber}`);

    if (currentSection && nextSection) {
        currentSection.classList.remove('active');
        nextSection.classList.add('active');
        currentPage = pageNumber;
    }
}

function acceptProposal() {
    const currentSection = document.querySelector('.page.active');
    const successSection = document.getElementById('successPage');

    if (currentSection) {
        currentSection.classList.remove('active');
    }
    successSection.classList.add('active');

    // Launch Confetti (Simple implementation)
    createConfetti();
}

// Tricky Button Logic
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const messageContainer = document.createElement('div');
messageContainer.id = 'taunt-message';
document.body.appendChild(messageContainer);

// Style the message container via JS for simplicity
messageContainer.style.position = 'fixed';
messageContainer.style.color = '#ff6f91';
messageContainer.style.fontWeight = 'bold';
messageContainer.style.fontSize = '1.5rem';
messageContainer.style.pointerEvents = 'none';
messageContainer.style.transition = 'opacity 0.5s';
messageContainer.style.zIndex = '10000';
messageContainer.style.textShadow = '1px 1px 2px white';
messageContainer.style.opacity = '0';

let yesScale = 1;

const taunts = [
    "Too slow! 😜",
    "You can't catch me! 🐰",
    "Nope! Try again! 😂",
    "Nice try! 😉",
    "I'm too fast for you! ⚡",
    "Just say YES already! 💖",
    "Click the other one! 👇",
    "Missed me! 😝"
];

function showTaunt(x, y) {
    const message = taunts[Math.floor(Math.random() * taunts.length)];
    messageContainer.innerText = message;
    messageContainer.style.left = `${x}px`;
    messageContainer.style.top = `${y - 40}px`; // Show above the new button position
    messageContainer.style.opacity = '1';

    setTimeout(() => {
        messageContainer.style.opacity = '0';
    }, 1500);
}

function moveButton() {
    // Get viewport dimensions
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    // Force No button to be on top layer
    noBtn.style.zIndex = '9999';
    yesBtn.style.zIndex = '1';

    let newX, newY;
    let attempts = 0;

    // Attempt to find a non-overlapping position
    do {
        newX = Math.random() * maxX;
        newY = Math.random() * maxY;

        // Simpler, stricter collision check
        // Check if the new position is anywhere near the Yes button (with large buffer)
        const currentYesRect = yesBtn.getBoundingClientRect(); // Get current size
        const buffer = 50; // Buffer to ensure no overlap

        const noLeft = newX;
        const noRight = newX + noBtn.offsetWidth;
        const noTop = newY;
        const noBottom = newY + noBtn.offsetHeight;

        const yesLeft = currentYesRect.left - buffer;
        const yesRight = currentYesRect.right + buffer;
        const yesTop = currentYesRect.top - buffer;
        const yesBottom = currentYesRect.bottom + buffer;

        // If 'No' button is inside 'Yes' button's expanded box, retry
        if (noRight > yesLeft && noLeft < yesRight && noBottom > yesTop && noTop < yesBottom) {
            // Overlaps
            continue;
        } else {
            break;
        }
        attempts++;
    } while (attempts < 100); // Increase retries to find a spot

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;

    // Grow existing Yes button
    yesScale += 0.3; // Increased growth rate
    yesBtn.style.transform = `scale(${yesScale})`;

    // Show taunt
    showTaunt(newX, newY);
}

// Secret Message Logic
function revealSecret() {
    document.getElementById('secretModal').style.display = 'block';
}

function closeSecret() {
    document.getElementById('secretModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('secretModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Custom Cursor Logic
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

// Keep the bunny in the follower
follower.textContent = '🐰';
follower.style.fontSize = '24px';
follower.style.display = 'flex';
follower.style.justifyContent = 'center';
follower.style.alignItems = 'center';
follower.style.backgroundColor = 'transparent'; // Remove dot background
follower.style.width = 'auto'; // Auto size for emoji
follower.style.height = 'auto';

// Ensure style.css logic for hiding on mobile persists
if (window.innerWidth <= 768) {
    follower.style.display = 'none';
    cursor.style.display = 'none';
}

document.addEventListener('mousemove', (e) => {
    // Smooth follow logic for bunny
    // Using simple direct assignment for responsiveness, 
    // css transition handles smooth movement
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    follower.style.left = e.clientX + 'px';
    follower.style.top = e.clientY + 'px';
});

// Add hover effect to interactive elements
const interactiveElements = document.querySelectorAll('button, a, input, .theme-switch');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursor.style.backgroundColor = 'rgba(255, 111, 145, 0.2)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.backgroundColor = 'transparent';
    });
});

// Dark Mode Logic
const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const currentTheme = localStorage.getItem('theme') ? localStorage.getItem('theme') : null;

if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (currentTheme === 'dark') {
        toggleSwitch.checked = true;
    }
}

function switchTheme(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
}

toggleSwitch.addEventListener('change', switchTheme, false);

// Confetti Effect
function createConfetti() {
    const confettiCount = 100;
    const colors = ['#ff6f91', '#ff9aa2', '#ffb7b2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea'];

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.zIndex = '9999';
        confetti.style.borderRadius = '50%';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear infinite`;
        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Add falling animation style dynamically
const styleType = document.createElement('style');
styleType.innerHTML = `
@keyframes fall {
    to {
        transform: translateY(100vh) rotate(720deg);
    }
}`;
document.head.appendChild(styleType);
