// =============================================================================
// CONFIGURACIÓN GLOBAL
// =============================================================================

const CONFIG = {
    // 1. URL API GOOGLE APPS SCRIPT
    API_URL: "https://script.google.com/macros/s/AKfycbx6Q0XgM5uMxez6bHmE5BTXKZBYdlFC5N8RLQgf4Fd_lQiZ00UAvDC5HWAL50Bh7XuoEg/exec",

    // 2. SALTS (CRÍTICO: SECURITY_SALT_API debe coincidir con Google Apps Script)
    SECURITY_SALT_COINS: "ArcaneMastery2026_X",
    SECURITY_SALT_STORAGE: "tom_secure_salt_2026_X",
    SECURITY_SALT_API: "trialsofmastery2025",

    ADMIN_PASSWORD_HASH: "92115aa11c4ebbd8547544c0d18015d06f5787e79e89936805cb110403725f7e"
};

window.CONFIG = CONFIG;
console.log("⚙️ Configuración global cargada.");
