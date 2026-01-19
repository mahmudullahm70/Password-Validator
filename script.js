
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('toggleBtn');
    const meter = document.getElementById('meter');
    const message = document.getElementById('message');

    // Show/Hide Password
    toggleBtn.onclick = () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        toggleBtn.textContent = type === 'password' ? '👁️' : '🔒';
    };

    passwordInput.addEventListener('input', () => {
        const val = passwordInput.value;
        let score = 0;

        // Validation Logic
        const requirements = [
            { id: 'length', reg: val.length >= 8 },
            { id: 'upper', reg: /[A-Z]/.test(val) && /[a-z]/.test(val) },
            { id: 'number', reg: /[0-9]/.test(val) },
            { id: 'special', reg: /[^A-Za-z0-9]/.test(val) }
        ];

        requirements.forEach(item => {
            const el = document.getElementById(item.id);
            if (item.reg) {
                el.classList.add('valid');
                score++;
            } else {
                el.classList.remove('valid');
            }
        });

        // UI Updates
        let colors = ['#ff4d4d', '#ff944d', '#ffd11a', '#00ff88'];
        let strengthText = ['Too Weak ⚠️', 'Getting Better 🟠', 'Strong 💪', 'Ultra Secure 🛡️'];

        if (val.length > 0) {
            meter.style.width = (score * 25) + "%";
            meter.style.backgroundColor = colors[score - 1] || colors[0];
            message.innerText = "Security Level: " + (strengthText[score - 1] || strengthText[0]);
            message.style.color = colors[score - 1] || colors[0];
        } else {
            meter.style.width = "0%";
            message.innerText = "Security Level: Waiting...";
            message.style.color = "white";
        }
    });
