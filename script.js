// Simple accordion functionality
        const faqButtons = document.querySelectorAll('.faq-question-btn');

        faqButtons.forEach(button => {
            button.addEventListener('click', () => {
                const faqItem = button.parentElement;
                const panel = button.nextElementSibling;
                const isExpanded = button.getAttribute('aria-expanded') === 'true';

                // Optional: Close other items in the same column or everywhere
                // Remove this block if you want multiple items open at once
                document.querySelectorAll('.faq-item').forEach(item => {
                    if (item !== faqItem && item.classList.contains('active')) {
                        item.classList.remove('active');
                        item.querySelector('.faq-question-btn').setAttribute('aria-expanded', 'false');
                        item.querySelector('.faq-answer-panel').style.maxHeight = null;
                    }
                });

                // Toggle current item
                faqItem.classList.toggle('active');
                button.setAttribute('aria-expanded', !isExpanded);

                if (faqItem.classList.contains('active')) {
                    panel.style.maxHeight = panel.scrollHeight + "px";
                } else {
                    panel.style.maxHeight = null;
                }
            });
        });