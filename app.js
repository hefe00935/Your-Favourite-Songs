const audio = document.getElementById('audio');
const canvas = document.getElementById('visualizer');
const ctx = canvas.getContext('2d');

let audioCtx, analyser, source, dataArray, bufferLength;

function setMood(mood) {
    console.log("Selected mood:", mood);

    // Replace with real song URLs or API call
    const songs = {
        happy: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        sad: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        chill: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        energetic: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
    };

    audio.src = songs[mood];
    audio.play();
    initVisualizer();
}

function initVisualizer() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioCtx.createAnalyser();
        source = audioCtx.createMediaElementSource(audio);
        source.connect(analyser);
        analyser.connect(audioCtx.destination);

        analyser.fftSize = 256;
        bufferLength = analyser.frequencyBinCount;
        dataArray = new Uint8Array(bufferLength);
    }

    draw();
}

function draw() {
    requestAnimationFrame(draw);

    analyser.getByteFrequencyData(dataArray);

    ctx.fillStyle = '#222';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const barWidth = (canvas.width / bufferLength) * 2.5;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
        const barHeight = dataArray[i];
        ctx.fillStyle = `rgb(${barHeight + 100},50,${255 - barHeight})`;
        ctx.fillRect(x, canvas.height - barHeight / 2, barWidth, barHeight / 2);
        x += barWidth + 1;
    }
}
