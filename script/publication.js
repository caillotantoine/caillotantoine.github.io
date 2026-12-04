document.addEventListener('DOMContentLoaded', () => {
    loadHTML('template/header.html', 'header');
    loadHTML('template/footer.html', 'footer');
    const button = document.querySelector('[data-copy-bibtex]');
    const bibtex = document.getElementById('paper-bibtex');
    const status = document.querySelector('[data-copy-status]');
    if (!button || !bibtex || !status) return;
    button.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(bibtex.textContent.trim());
            status.textContent = 'Copied.';
        } catch {
            status.textContent = 'Copy unavailable. Select the BibTeX text manually.';
        }
    });
});