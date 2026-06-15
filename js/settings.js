document.addEventListener('DOMContentLoaded', () => {
    const settingsBtn = document.getElementById('settings-btn');
    const settingsOverlay = document.getElementById('settings-overlay');
    const closeSettings = document.getElementById('close-settings');
    const toggleMusicBtn = document.getElementById('toggle-music-btn');
    const toggleVfxBtn = document.getElementById('toggle-vfx-btn');

    const termsLink = document.getElementById('terms-link');
    const termsOverlay = document.getElementById('terms-overlay');
    const termsModal = document.getElementById('terms-modal');
    const closeTerms = document.getElementById('close-terms');
    const termsContainer = document.getElementById('terms-content-container');

    // Load terms from terms.js if available
    if (termsContainer && typeof gameTermsAndConditions !== 'undefined') {
        termsContainer.innerHTML = gameTermsAndConditions + '<br><br><br>';
    }

    // Check if user previously saved preferences
    let musicEnabled = localStorage.getItem('musicEnabled') !== 'false';
    let vfxEnabled = localStorage.getItem('vfxEnabled') !== 'false';

    const applyMusicState = () => {
        toggleMusicBtn.textContent = musicEnabled ? 'ON' : 'OFF';
        toggleMusicBtn.style.background = musicEnabled ? '#00f3ff' : '#003366';
        toggleMusicBtn.style.color = musicEnabled ? '#003366' : '#fff';

        // Mute or unmute all audio elements in the document
        document.querySelectorAll('audio').forEach(audio => {
            audio.muted = !musicEnabled;
        });
        localStorage.setItem('musicEnabled', musicEnabled);
    };

    const applyVfxState = () => {
        toggleVfxBtn.textContent = vfxEnabled ? 'ON' : 'OFF';
        toggleVfxBtn.style.background = vfxEnabled ? '#00f3ff' : '#003366';
        toggleVfxBtn.style.color = vfxEnabled ? '#003366' : '#fff';
        localStorage.setItem('vfxEnabled', vfxEnabled);
    };

    // Initial application
    applyMusicState();
    applyVfxState();

    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            settingsOverlay.style.display = 'flex';
            settingsBtn.style.transform = 'rotate(90deg)';
            setTimeout(() => settingsBtn.style.transform = 'rotate(0deg)', 200);
        });
    }

    if (closeSettings) {
        closeSettings.addEventListener('click', () => {
            settingsOverlay.style.display = 'none';
        });
    }

    if (toggleMusicBtn) {
        toggleMusicBtn.addEventListener('click', () => {
            musicEnabled = !musicEnabled;
            applyMusicState();
        });
    }

    if (toggleVfxBtn) {
        toggleVfxBtn.addEventListener('click', () => {
            vfxEnabled = !vfxEnabled;
            applyVfxState();
        });
    }

    if (termsLink) {
        termsLink.addEventListener('click', () => {
            termsOverlay.style.display = 'flex';
            // Small delay to allow display:flex to apply before animating height
            setTimeout(() => {
                termsModal.style.height = '75vh';
            }, 10);
        });
    }

    const hideTerms = () => {
        termsModal.style.height = '0';
        setTimeout(() => {
            termsOverlay.style.display = 'none';
        }, 400); // match transition duration
    };

    if (closeTerms) {
        closeTerms.addEventListener('click', hideTerms);
    }

    // Also close if clicked on backdrop
    if (termsOverlay) {
        termsOverlay.addEventListener('click', (e) => {
            if (e.target === termsOverlay) hideTerms();
        });
    }
});
