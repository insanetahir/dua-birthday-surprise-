let currentScene = 1;
const totalScenes = 3;

function nextScene() {
    // Hide current scene
    document.getElementById('scene' + currentScene).classList.remove('active');
    
    // Show next scene
    currentScene++;
    if (currentScene <= totalScenes) {
        document.getElementById('scene' + currentScene).classList.add('active');
    }
}

function openGift(giftElement) {
    // Add opened class for animation
    giftElement.classList.add('opened');
    
    // Change gift to heart and show message
    setTimeout(() => {
        giftElement.innerHTML = '💝';
        alert('Happy Birthday Dua! 🎉\nYou are the best sister! 💕');
    }, 500);
}

// Add background music (optional)
function playMusic() {
    // Aap baad mein background music add kar sakte hain
    console.log('Music would play here');
}

// Start music when page loads
window.onload = playMusic;
