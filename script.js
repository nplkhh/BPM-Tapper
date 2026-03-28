const display = document.querySelector('#bpm-display');
const tapBtn = document.querySelector('#tap-btn');

let taps = [];
let timer = null;

function handleTap() {
    const currentTime = new Date().getTime(); 
    taps.push(currentTime);

    if (taps.length > 5) {
        taps.shift();
    }

    if (taps.length >= 2) {
        let totalTime = 0;
        
        for (let i = 0; i < taps.length - 1; i++) {
            totalTime += (taps[i + 1] - taps[i]);
        }
        
        let avgTime = totalTime / (taps.length - 1);
        let currentBpm = Math.round(60000 / avgTime);
        
        display.innerText = currentBpm; 
    }

    clearTimeout(timer);
    timer = setTimeout(function() {
        taps = [];
        display.innerText = '0';
    }, 2000);
}

tapBtn.addEventListener('click', handleTap);

window.addEventListener('keydown', function(e) {
    if (e.code === 'Space') {
        e.preventDefault();
        
        if (e.repeat) {
            return;
        }
        
        handleTap();
        
        tapBtn.classList.add('active-state');
        setTimeout(function() {
            tapBtn.classList.remove('active-state');
        }, 100);
    }
});