document.addEventListener('DOMContentLoaded', () => {

    // 1. Scroll Active Navbar Logic
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 2. Discord Form Submission Logic
    const form = document.getElementById("portfolio-form");
    const status = document.getElementById("form-status");
    const button = document.getElementById("submit-btn");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault(); // Page reload rokne ke liye

            const nameInput = form.querySelector('input[name="name"]');
            const emailInput = form.querySelector('input[name="email"]');
            const messageInput = form.querySelector('textarea[name="message"]');

            if (!nameInput || !emailInput || !messageInput) {
                console.error("Inputs missing in HTML!");
                return;
            }

            button.innerText = "Sending...";
            button.disabled = true;

            // ⚠️ YAHAN APNA DISCORD LINK DALO
            const webhookURL = "https://formspree.io/f/mkoalnnn";

            const requestData = {
                username: "Portfolio Bot",
                content: `📩 **New Message from Client!**\n👤 **Name:** ${nameInput.value}\n📧 **Email:** ${emailInput.value}\n💬 **Message:** ${messageInput.value}`
            };

            fetch(webhookURL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestData)
            })
                .then(res => {
                    if (status) {
                        status.innerHTML = "✓ Message sent successfully! Check Discord.";
                        status.style.color = "#06b6d4";
                    }
                    form.reset();
                    button.innerText = "Send Message";
                    button.disabled = false;
                })
                .catch(err => {
                    if (status) {
                        status.innerHTML = "✗ Failed to send message.";
                        status.style.color = "#ef4444";
                    }
                    button.innerText = "Send Message";
                    button.disabled = false;
                });
        });
    }
});