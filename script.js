document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. FITUR MODE GELAP ---
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    // Fungsi untuk menerapkan tema
    function applyTheme(theme) {
        if (theme === 'dark') {
            body.setAttribute('data-theme', 'dark');
            darkModeToggle.textContent = 'Mode Terang';
        } else {
            body.removeAttribute('data-theme');
            darkModeToggle.textContent = 'Mode Gelap';
        }
    }

    // Cek tema yang tersimpan di localStorage saat memuat halaman
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    // Event listener untuk tombol toggle
    darkModeToggle.addEventListener('click', () => {
        let currentTheme = body.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            localStorage.setItem('theme', 'light');
            applyTheme('light');
        } else {
            localStorage.setItem('theme', 'dark');
            applyTheme('dark');
        }
    });

    // --- 2. FITUR FILTER PENCARIAN ---
    const searchBar = document.getElementById('searchBar');
    const galleryGrid = document.getElementById('galleryGrid');
    const cards = galleryGrid.querySelectorAll('.gallery-card');

    searchBar.addEventListener('keyup', (e) => {
        const searchTerm = e.target.value.toLowerCase();

        cards.forEach(card => {
            const title = card.querySelector('h2').textContent.toLowerCase();
            const prompt = card.querySelector('.prompt-text').textContent.toLowerCase();
            
            // Cek apakah judul ATAU isi prompt mengandung kata kunci
            if (title.includes(searchTerm) || prompt.includes(searchTerm)) {
                card.style.display = 'flex'; // Tampilkan kartu
            } else {
                card.style.display = 'none'; // Sembunyikan kartu
            }
        });
    });

    // --- 3. FITUR SALIN PROMPT (Dari sebelumnya) ---
    const copyButtons = document.querySelectorAll('.copy-button');
    copyButtons.forEach(button => {
        button.addEventListener('click', async (event) => {
            const promptText = event.target.closest('.card-content').querySelector('.prompt-text').textContent.trim();
            try {
                await navigator.clipboard.writeText(promptText);
                const originalText = button.textContent;
                button.textContent = 'Tersalin!';
                button.style.backgroundColor = '#28a745';
                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.backgroundColor = '';
                }, 1500);
            } catch (err) {
                console.error('Gagal menyalin prompt: ', err);
            }
        });
    });

    // --- 4. FITUR LIGHTBOX GAMBAR (Dari sebelumnya) ---
    const galleryImages = document.querySelectorAll('.gallery-image');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeButton = document.querySelector('.close-button');

    galleryImages.forEach(image => {
        image.addEventListener('click', () => {
            const cardContent = image.closest('.gallery-card').querySelector('.card-content');
            lightbox.style.display = 'block';
            lightboxImg.src = image.src;
            lightboxCaption.innerHTML = `<strong>${cardContent.querySelector('h2').textContent}</strong><br><br>${cardContent.querySelector('.prompt-text').textContent}`;
        });
    });

    closeButton.addEventListener('click', () => lightbox.style.display = 'none');
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.style.display = 'none';
    });
});