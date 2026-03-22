/* js/form-validation.js */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formAlert = document.getElementById('formAlert');

    if(!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Reset state
        let isValid = true;
        const groups = form.querySelectorAll('.form-group');
        groups.forEach(g => g.classList.remove('has-error'));
        formAlert.className = 'form-alert';
        formAlert.textContent = '';

        // Validate elements
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const purpose = document.getElementById('purpose').value;
        const message = document.getElementById('message').value.trim();

        // Rules
        if (!name) {
            document.getElementById('grp-name').classList.add('has-error');
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            document.getElementById('grp-email').classList.add('has-error');
            isValid = false;
        }

        if (!purpose) {
            document.getElementById('grp-purpose').classList.add('has-error');
            isValid = false;
        }

        if (message.length < 10) {
            document.getElementById('grp-message').classList.add('has-error');
            isValid = false;
        }

        if (isValid) {
            submitBtn.classList.add('loading');
            
            // Simulate network request
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                formAlert.textContent = '感謝您的來信！我已收到您的訊息，將盡快回覆。';
                formAlert.classList.add('success');
                form.reset();
            }, 1500);
        } else {
            formAlert.textContent = '請檢查上方標紅的欄位並更正錯誤。';
            formAlert.classList.add('error');
        }
    });
});
