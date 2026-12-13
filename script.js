document.addEventListener('DOMContentLoaded', function() {
    // === CONFIG: Penyimpanan Buku Tamu Baru (Dicky & Samra) ===
    // Jika nanti Anda membuat Google Apps Script baru, masukkan URL-nya di bawah ini:
    const NEW_SCRIPT_URL = ""; 
    const STORAGE_KEY = "dicky_samra_wishes_2027";

    // --- DOM Element Selections ---
    const coverPage = document.getElementById('cover-page');
    const openButton = document.getElementById('open-invitation-btn');
    const mainContentContainer = document.getElementById('main-content');
    const innerCard = document.querySelector('.card');
    const audio = document.getElementById('background-music');
    const musicControl = document.getElementById('music-control');
    
    // --- Multilayer Semarak Premium Particle Engine (Emerald & Gold) ---
    const leafContainer = document.getElementById('leaf-container');
    const structures = [
        'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%230a5c36" opacity="0.4"><path d="M17,8C15,10 13,16 18,21C13,20 9,15 11,10C12,7.5 15,5 17,8Z"/></svg>', 
        'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23c5a059" opacity="0.35"><circle cx="12" cy="12" r="6" fill="none" stroke="%23c5a059" stroke-width="1.5"/><circle cx="12" cy="12" r="2"/></svg>', 
        'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23147a4b" opacity="0.28"><path d="M12,2C14,6 20,8 16,12C20,16 14,18 12,22C10,18 4,16 8,12C4,8 10,6 12,2Z"/></svg>' 
    ];

    if (leafContainer) {
        for (let i = 0; i < 24; i++) {
            const element = document.createElement('div');
            element.className = 'particle-flower';
            const size = 12 + Math.random() * 16;
            element.style.width = `${size}px`;
            element.style.height = `${size}px`;
            element.style.backgroundImage = `url('${structures[i % structures.length]}')`;
            element.style.left = `${Math.random() * 100}vw`;
            element.style.animationDelay = `${Math.random() * 14}s`;
            element.style.animationDuration = `${10 + Math.random() * 12}s`;
            leafContainer.appendChild(element);
        }
    }

    // --- URL Query Parameter Name Parsing ---
    const guestNameDisplay = document.getElementById('guest-name-display');
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('to');
    if (guestName) {
        guestNameDisplay.textContent = guestName.replace(/[+]/g, ' ');
    }

    // --- Buka Undangan & Pemicu Audio ---
    if (openButton) {
        openButton.addEventListener('click', function() {
            coverPage.style.opacity = '0';
            coverPage.style.visibility = 'hidden';
            mainContentContainer.style.display = 'flex';
            
            setTimeout(() => { innerCard.classList.add('visible'); }, 50);
            document.body.style.overflowY = 'auto';

            audio.play().then(() => {
                musicControl.classList.add('playing');
                musicControl.innerHTML = '<i class="fa-solid fa-music"></i>';
            }).catch(error => {
                console.warn("Autoplay ditangguhkan kebijakan privasi browser:", error);
                musicControl.classList.remove('playing');
                musicControl.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
            });
        });
    }

    if (musicControl) {
        musicControl.addEventListener('click', function() {
            if (audio.paused) {
                audio.play();
                musicControl.classList.add('playing');
                musicControl.innerHTML = '<i class="fa-solid fa-music"></i>';
            } else {
                audio.pause();
                musicControl.classList.remove('playing');
                musicControl.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
            }
        });
    }

    // --- Countdown Timer System (Target 16 Januari 2027) ---
    const countdownDate = new Date("Jan 16, 2027 11:00:00").getTime();
    const countdownFunction = setInterval(function() {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        if (distance < 0) {
            clearInterval(countdownFunction);
            document.getElementById("countdown").innerHTML = "<h4 style='font-family:var(--font-subheading); color:var(--color-theme-emerald); font-size:1.1rem; width:100%; text-align:center;'>Acara Pernikahan Telah Berlangsung</h4>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = String(days).padStart(2, '0');
        document.getElementById("hours").innerText = String(hours).padStart(2, '0');
        document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
        document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
    }, 1000);

    // --- Scroll Intersection Auto Animation trigger ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || '0.1';
                entry.target.style.animation = `fadeInUp 1s ${delay}s cubic-bezier(0.16, 1, 0.3, 1) forwards`;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05 });

    document.querySelectorAll('.animated-section').forEach((section) => {
        observer.observe(section);
    });

    // --- Sistem Buku Tamu Baru (Bersih dari data lama) ---
    const rsvpForm = document.getElementById('rsvp-form');
    const wishesList = document.getElementById('wishes-list');
    const wishesLoading = document.getElementById('wishes-loading');
    const submitRsvpBtn = document.getElementById('submit-rsvp-btn');

    async function loadWishes() {
        if (!wishesList) return;
        wishesList.innerHTML = '';

        // Jika menggunakan Google Apps Script baru
        if (NEW_SCRIPT_URL !== "") {
            wishesList.innerHTML = '<div class="loading-spinner">Memuat ucapan...</div>';
            try {
                const response = await fetch(NEW_SCRIPT_URL);
                const data = await response.json();
                wishesList.innerHTML = '';
                if (!data || data.length === 0) {
                    wishesList.innerHTML = '<div style="text-align:center; color:var(--color-text-muted); font-size:0.85rem; padding:20px;">Belum ada ucapan. Jadilah yang pertama memberikan doa restu!</div>';
                    return;
                }
                data.forEach(item => renderWishCard(item));
            } catch (error) {
                wishesList.innerHTML = '<div style="text-align:center; color:#c5221f; font-size:0.85rem;">Gagal memuat ucapan.</div>';
            }
            return;
        }

        // Menggunakan penyimpanan lokal baru (localStorage)
        const savedWishes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        if (savedWishes.length === 0) {
            wishesList.innerHTML = '<div style="text-align:center; color:var(--color-text-muted); font-size:0.85rem; padding:20px;">Belum ada ucapan. Jadilah yang pertama memberikan doa restu!</div>';
            return;
        }

        savedWishes.forEach(wish => renderWishCard(wish));
    }

    function renderWishCard(wish) {
        const wishCard = document.createElement('div');
        wishCard.className = 'wish-card';
        const statusClass = wish.status === 'Hadir' ? 'hadir' : 'tidak-hadir';
        
        wishCard.innerHTML = `
            <div class="sender-info">
                <p class="sender-name">${escapeHTML(wish.name)}</p>
                <span class="status-badge ${statusClass}">${escapeHTML(wish.status)}</span>
            </div>
            <p class="message-text">${escapeHTML(wish.message)}</p>
        `;
        wishesList.appendChild(wishCard);
    }

    function escapeHTML(str) {
        if (!str) return '';
        const p = document.createElement("p");
        p.textContent = str;
        return p.innerHTML;
    }

    if (rsvpForm) {
        rsvpForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            
            const nameInput = document.getElementById('rsvp-name').value.trim();
            const statusSelect = document.getElementById('rsvp-status').value;
            const messageInput = document.getElementById('rsvp-message').value.trim();

            if (!nameInput || !statusSelect || !messageInput) {
                showToast('Mohon lengkapi seluruh kolom.', 'error');
                return;
            }

            submitRsvpBtn.disabled = true;
            if (wishesLoading) wishesLoading.style.display = 'block';

            const newWish = {
                name: nameInput,
                status: statusSelect,
                message: messageInput
            };

            if (NEW_SCRIPT_URL !== "") {
                const payload = new URLSearchParams();
                payload.append('name', nameInput);
                payload.append('status', statusSelect);
                payload.append('message', messageInput);

                try {
                    await fetch(NEW_SCRIPT_URL, {
                        method: 'POST',
                        mode: 'no-cors',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: payload.toString()
                    });
                    showToast('Ucapan berhasil dikirim!');
                    rsvpForm.reset();
                    setTimeout(loadWishes, 1000);
                } catch (error) {
                    showToast('Gagal mengirim ucapan.', 'error');
                } finally {
                    submitRsvpBtn.disabled = false;
                    if (wishesLoading) wishesLoading.style.display = 'none';
                }
            } else {
                // Simpan ke daftar ucapan baru secara instan
                const existingWishes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
                existingWishes.unshift(newWish); // Ucapan terbaru muncul paling atas
                localStorage.setItem(STORAGE_KEY, JSON.stringify(existingWishes));

                showToast('Terima kasih! Ucapan dan doa restu Anda telah terkirim.');
                rsvpForm.reset();
                loadWishes();

                submitRsvpBtn.disabled = false;
                if (wishesLoading) wishesLoading.style.display = 'none';
            }
        });
    }

    loadWishes();

    // --- Toast & Clipboard Mechanism ---
    const toast = document.getElementById('toast-notification');
    let toastTimer;
    
    function showToast(message, type = 'success') {
        clearTimeout(toastTimer);
        toast.textContent = message;
        toast.style.borderColor = type === 'error' ? '#c5221f' : 'rgba(10, 92, 54, 0.4)';
        toast.classList.add('show');
        toastTimer = setTimeout(() => { toast.classList.remove('show'); }, 3000);
    }

    document.querySelectorAll('.copy-button').forEach(button => {
        button.addEventListener('click', () => {
            const targetSelector = button.dataset.clipboardTarget;
            const textToCopy = document.querySelector(targetSelector).innerText;
            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast('Berhasil disalin ke clipboard!');
            }).catch(err => showToast('Gagal menyalin teks.', 'error'));
        });
    });
    
    // --- Gallery Lightbox Modal ---
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-image');
    const closeModal = document.querySelector('.modal-close');
    
    document.querySelectorAll('.gallery-item').forEach(img => {
        img.addEventListener('click', function() {
            modal.style.display = "flex";
            modalImg.src = this.src;
        });
    });
    
    if (closeModal) { closeModal.onclick = () => modal.style.display = "none"; }
    window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; }
});
