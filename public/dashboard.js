function handleLogin() {
    const loginBtn = document.getElementById('login-btn');
    const countdownDisplay = document.getElementById('countdown-display');

    loginBtn.disabled = true;
    countdownDisplay.classList.remove('hidden');

    let countdown = 2;
    countdownDisplay.textContent = `Redirecting in ${countdown} seconds...`;

    const intervalId = setInterval(() => {
        countdown--;
        if (countdown > 0) {
            countdownDisplay.textContent = `Redirecting in ${countdown} seconds...`;
        } else {
            clearInterval(intervalId);
            countdownDisplay.textContent = 'Redirecting now...';
            setTimeout(() => {
                window.location.href = 'https://www.example.com/login';
            }, 500);
        }
    }, 1000);
}
