async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    textarea.remove();
}

async function sharePage(button) {
    const shareButton = button || document.querySelector('#share');
    if (!shareButton) {
        return;
    }

    const shareData = {
        title: document.title,
        text: 'Подивись цей сайт',
        url: window.location.href
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
            shareButton.textContent = 'Поділено';
        } else {
            await copyText(window.location.href);
            shareButton.textContent = 'Посилання скопійовано';
        }
    } catch (error) {
        if (error && error.name === 'AbortError') {
            return;
        }

        try {
            await copyText(window.location.href);
            shareButton.textContent = 'Посилання скопійовано';
        } catch (_) {
            shareButton.textContent = 'Не вдалося поділитися';
        }
    }

    window.setTimeout(() => {
        shareButton.innerHTML = '<span aria-hidden="true">↗</span> Поділитися';
    }, 2200);
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            if (typeof window.gtag === 'function') {
                window.gtag('event', 'click', {
                    event_category: 'Link',
                    event_label: 'Page Link'
                });
            }
        });
    });

    document.querySelectorAll('#share').forEach((button) => {
        button.addEventListener('click', () => sharePage(button));
    });

    document.querySelectorAll('.answer-button').forEach((button) => {
        button.addEventListener('click', () => {
            const container = button.closest('div');
            let result = container.querySelector('.answer-result');

            if (!result) {
                result = document.createElement('p');
                result.className = 'answer-result';
                container.appendChild(result);
            }

            result.textContent = `Правильна відповідь: ${button.dataset.answer}`;
            button.textContent = 'Відповідь показано';
            button.disabled = true;
        });
    });
});