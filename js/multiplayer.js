// js/multiplayer.js

const Multiplayer = {
    pollingInterval: null,
    
    init() {
        if (!window.leaderboardAPI) return;
        
        // Start polling every 5 seconds
        this.pollingInterval = setInterval(() => {
            this.checkAttacks();
        }, 5000);
    },

    stop() {
        if (this.pollingInterval) {
            clearInterval(this.pollingInterval);
            this.pollingInterval = null;
        }
    },

    sendAttack(attacker, target, runeId) {
        if (!window.leaderboardAPI || !attacker || !target || !runeId) return;

        const cbName = 'sendRuneCb_' + Date.now() + Math.floor(Math.random() * 1000);
        window[cbName] = function(data) {
            delete window[cbName];
            const script = document.getElementById(cbName);
            if (script) script.remove();
        };

        const s = document.createElement('script');
        s.id = cbName;
        s.src = window.leaderboardAPI + '?action=sendRune&attacker=' + encodeURIComponent(attacker) + '&target=' + encodeURIComponent(target) + '&runeId=' + encodeURIComponent(runeId) + '&callback=' + cbName + '&t=' + Date.now();
        document.body.appendChild(s);
    },

    checkAttacks() {
        if (!Users.current || !window.leaderboardAPI) return;

        // Use JSONP to get attacks
        const cbName = 'runeAttackCb_' + Date.now() + Math.floor(Math.random() * 1000);
        window[cbName] = function(data) {
            if (data && data.success && data.attacks) {
                data.attacks.forEach(attack => {
                    if (typeof receiveRuneAttack === 'function') {
                        receiveRuneAttack(attack.attacker, attack.runeId);
                    }
                });
            }
            delete window[cbName];
            const script = document.getElementById(cbName);
            if (script) script.remove();
        };

        const s = document.createElement('script');
        s.id = cbName;
        s.src = window.leaderboardAPI + '?action=getAttacks&name=' + encodeURIComponent(Users.current) + '&callback=' + cbName + '&t=' + Date.now();
        document.body.appendChild(s);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Multiplayer.init();
});
