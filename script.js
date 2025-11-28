document.addEventListener('DOMContentLoaded', () => {
    console.log('Quantum Fitness initialized');

    const observeBtn = document.getElementById('observeBtn');
    const resultDiv = document.getElementById('simulationResult');
    const canvas = document.getElementById('probabilityVisualizer');
    const ctx = canvas.getContext('2d');

    // Resize canvas
    function resizeCanvas() {
        if (canvas.parentElement) {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = 300;
        }
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Quantum interference visualizer
    let time = 0;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Create gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
        gradient.addColorStop(0, 'rgba(33, 150, 243, 0.2)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(1, 'rgba(244, 67, 54, 0.2)');

        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2);

        for (let x = 0; x < canvas.width; x++) {
            // Superposition of two waves
            const y1 = Math.sin(x * 0.02 + time) * 30;
            const y2 = Math.sin(x * 0.03 - time * 1.5) * 20;
            const noise = (Math.random() - 0.5) * 5; // Quantum noise

            const y = canvas.height / 2 + (y1 + y2 + noise) * Math.sin(time * 0.5);
            ctx.lineTo(x, y);
        }

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#2196F3';
        ctx.stroke();
        ctx.shadowBlur = 0;

        time += 0.05;
        requestAnimationFrame(animate);
    }
    animate();

    observeBtn.addEventListener('click', () => {
        // Collapse wavefunction logic
        const states = ['Strength State', 'Endurance State', 'Hypertrophy State', 'Recovery State'];
        const randomState = states[Math.floor(Math.random() * states.length)];
        resultDiv.textContent = `Wavefunction Collapsed: You are now in ${randomState}`;
        resultDiv.style.color = '#FFFFFF';

        // Flash effect
        canvas.style.backgroundColor = '#FFFFFF';
        setTimeout(() => {
            canvas.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
        }, 100);
    });
});
