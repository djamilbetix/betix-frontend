<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes" />
    <title>Betix - Event Ticketing Platform on Pi Network</title>
    <meta name="description" content="Betix - The first decentralized event platform on Pi Network" />
    <!-- Favicon de secours intégré (fonctionne même si le fichier logo n'est pas encore mis en ligne) -->
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230B1F5C'/%3E%3Cpath d='M17 12h18c11 0 17 5 17 14 0 6-3 10-8 12 7 2 10 6 10 12 0 9-7 14-19 14H17V12zm12 10v12h6c4 0 6-2 6-6s-2-6-6-6h-6zm0 21v11h7c5 0 7-2 7-6s-2-5-7-5h-7z' fill='white'/%3E%3C/svg%3E" />
    <link rel="icon" type="image/jpeg" sizes="32x32" href="/Logo.jpg.jpeg" />
    <link rel="apple-touch-icon" href="/Logo.jpg.jpeg" />
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
    <link rel="stylesheet" href="style.css?v=betix-auth-repair-20270101-2252" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js" async></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js" async></script>
    <script src="https://sdk.minepi.com/pi-sdk.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script src="https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js" async></script>
    <script src="https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js" defer></script>
    </head>
<body class="betix-auth-required">
<!-- LOADER -->
<!-- BETIX ENTRY / SIGN-IN GATE -->
<div id="betixStartupLoader" class="betix-startup-loader" role="status" aria-live="polite">
    <div class="betix-startup-mark" aria-hidden="true">
        <span class="betix-startup-ring"></span>
        <span class="betix-startup-b">B</span>
    </div>
    <div class="betix-startup-wordmark">Betix<span class="betix-startup-dots">...</span></div>
    <p>Loading your experience</p>
</div>
<section id="betixAuthGate" class="betix-auth-gate" aria-labelledby="betixAuthTitle" style="background:#ffffff !important;color:#08143f;">
    <div class="betix-auth-card" style="background:#ffffff !important;color:#08143f;border:2px solid #dce4f4;">
        <div class="betix-auth-brand">
            <img src="/Logo.jpg.jpeg" alt="Betix logo" class="betix-auth-logo"
                 onerror="this.onerror=null;this.src='/logo.jpg.jpeg';" />
        </div>
        <p class="betix-auth-eyebrow">WELCOME TO BETIX</p>
        <h1 id="betixAuthTitle">Welcome to Betix</h1>
        <p class="betix-auth-subtitle">Discover the first event ticketing platform in the Pi ecosystem. Find events, get your tickets and connect with your community — all in one place.</p>
        <div id="betixAuthLoading" class="betix-auth-loading" aria-live="polite" hidden><span class="betix-auth-spinner"></span><span>Connecting to Pi Network…</span></div>
        <button type="button" id="betixAuthConnectBtn" class="betix-auth-primary">
            <i class="fas fa-right-to-bracket"></i>
            <span>Connect</span>
        </button>
        <button type="button" id="betixAuthPiBtn" class="betix-auth-secondary">
            <i class="fas fa-shield-halved"></i>
            <span>Sign in with Pi</span>
        </button>
        <p class="betix-auth-note"><i class="fas fa-lock"></i> Secure sign-in with your Pi Network account.</p>
        <p id="betixAuthFeedback" class="betix-auth-feedback" role="status" aria-live="polite"></p>
    </div>
</section>

<div id="main-content" style="display: none;">

<!-- HEADER -->
<header class="header" id="mainHeader">
    <div class="header-left">
        <button class="back-btn hidden" id="backBtn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span class="back-btn-label" data-betix-i18n="back">Back</span>
        </button>
        <div class="logo" id="mainLogo" onclick="handleLogoClick()">
            <span class="logo-text">Betix</span>
        </div>
    </div>
</header>

<!-- SIDEBAR -->
<div class="sidebar" id="sidebar">
    <div class="sidebar-header">
        <button class="close-sidebar" id="closeSidebarBtn"><i class="fas fa-times"></i></button>
        <button class="sidebar-notif-icon-top" onclick="showPage('notifications')" title="Notifications">
            <i class="fas fa-bell"></i>
            <span class="sidebar-notif-badge" id="sidebarNotifBadge">0</span>
        </button>
        <div class="sidebar-avatar-wrapper">
            <div class="sidebar-avatar" id="sidebarAvatar">
                <span id="sidebarAvatarText">U</span>
            </div>
        </div>
        <h3 id="sidebarName">Guest</h3>
        <p id="sidebarWallet">Not connected</p>
        <button class="wallet-sidebar-btn" id="sidebarWalletBtn">Connect Pi</button>
</div>
    <div class="sidebar-nav">
        <button class="sidebar-item" data-page="home"><i class="fas fa-home"></i> Home</button>
        <button class="sidebar-item" data-page="myevents"><i class="fas fa-calendar-plus"></i> My Events</button>
        <button class="sidebar-item" data-page="profile"><i class="fas fa-user"></i> Profile</button>
        <button class="sidebar-item" data-page="settings"><i class="fas fa-cog"></i> Settings</button>
        <button class="sidebar-item" data-page="tickets"><i class="fas fa-ticket-alt"></i> My Tickets</button>
        <button class="sidebar-item" data-page="history"><i class="fas fa-history"></i> Ticket History</button>
        <button class="sidebar-item" id="scanMenuItem" data-page="scan" style="display: none; background: #08143F; color: white; border-radius: 8px;">
            <i class="fas fa-qrcode"></i> Scan Ticket
        </button>
        <button class="sidebar-item" onclick="window.location.href='whitepaper.html'"><i class="fas fa-file-alt"></i> Whitepaper</button>
        <button class="sidebar-item" onclick="window.location.href='faq.html'"><i class="fas fa-question-circle"></i> FAQ</button>
        <button class="sidebar-item" id="adminMenuItem" data-page="admin" style="display: none; background: linear-gradient(135deg, #1a1a2e, #08143F); color: white;"><i class="fas fa-shield-alt"></i> Administration</button>
        <div class="sidebar-social">
            <div class="sidebar-social-title">Follow us</div>
            <div class="sidebar-social-icons">
                <a href="https://x.com/betix_app" target="_blank" class="social-link"><i class="fab fa-twitter"></i></a>
                <a href="https://discord.gg/MqhdmPCH" target="_blank" class="social-link"><i class="fab fa-discord"></i></a>
                <a href="https://whatsapp.com/channel/0029VbDr7DRJ93wNX9Pccb1S" target="_blank" class="social-link"><i class="fab fa-whatsapp"></i></a>
                <a href="https://www.tiktok.com/@betix_app?_r=1&_t=ZS-9BqRiz4qXfY" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="TikTok Betix"><i class="fab fa-tiktok"></i></a>
                <a href="https://www.youtube.com/@Betix-App" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="YouTube Betix"><i class="fab fa-youtube"></i></a>
            </div>
        </div>
    </div>
</div>
<div class="overlay" id="overlay"></div>

<!-- BOTTOM NAVIGATION -->
<nav class="bottom-nav" id="bottomNav">
    <button class="nav-item active" id="navHome" onclick="showPage('home')"><i class="fas fa-home"></i><span>Home</span></button>
    <button class="nav-item nav-create" id="navCreate" onclick="showPage('create')" aria-label="Publier"><span class="nav-create-circle"><i class="fas fa-plus"></i></span><span class="nav-create-label">Publier</span></button>
    <button class="nav-item" id="navMenu" onclick="openSidebar()"><i class="fas fa-bars"></i><span>Menu</span></button>
</nav>

<!-- FOLLOWED ORGANIZERS / UPCOMING EVENTS -->
<div id="followingPage" class="hidden-page">
    <div class="page-content">
        <h2 class="events-title"><i class="fas fa-user-check"></i> Following</h2>
        <p class="events-sub">Upcoming events from organizers you follow</p>
        <div id="followingEventsList" class="events-grid-centered"><p style="text-align:center;padding:24px;color:#64748b;">Connect Pi to see followed organizers.</p></div>
    </div>
</div>

<!-- TICKET SCANNER PAGE: rendered directly in the main document for Pi Browser compatibility -->
<div id="scanPage" class="hidden-page betix-scan-page">
<style>

        
#scanPage * { margin: 0; padding: 0; box-sizing: border-box; }


        
#scanPage {
            --betix-blue: #0B1F5C;
            --betix-blue-light: #1a2a4a;
            --betix-yellow: #F5B400;
            --betix-yellow-dark: #D89C00;
            --success: #10b981;
            --danger: #ef4444;
            --warning: #f59e0b;
            --gray: #6b7280;
            --gray-light: #e6e6e6;
            --dark: #1a1a2e;
            --white: #ffffff;
            --bg: #f5f7fa;
        }


        
#scanPage, #scanPage {
            font-family: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            background: #f5f7fa;
            color: #1f2937;
            min-height: 100vh;
            overflow-x: hidden;
            -webkit-tap-highlight-color: transparent;
        }

/* SPA/mobile visibility fix: keep the embedded scanner in normal document flow. */
#scanPage.betix-scan-page {
    position: relative;
    width: 100%;
    min-height: calc(100vh - 64px);
    height: auto;
    overflow: visible;
    isolation: isolate;
}
#scanPage .scan-main {
    width: 100%;
    padding-bottom: max(30px, env(safe-area-inset-bottom));
}
#scanPage #qr-reader {
    min-height: 260px;
}
@media (max-width: 600px) {
    #scanPage.betix-scan-page { min-height: calc(100dvh - 120px); }
    #scanPage .scan-main { padding-left: 12px; padding-right: 12px; }
    #scanPage .scan-stats { gap: 7px; }
    #scanPage .stat-mini { padding: 13px 5px; }
    #scanPage #qr-reader { min-height: 240px; }
}


        
/* ============================================================
           HEADER
           ============================================================ */

        
#scanPage .scan-header {
            position: fixed; top: 0; left: 0; right: 0;
            height: 60px;
            background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
            display: flex; align-items: center; justify-content: space-between;
            padding: 0 16px; z-index: 1000;
            box-shadow: 0 4px 20px rgba(11,31,92,0.3);
            border-bottom: 2px solid rgba(245,180,0,0.3);
        }

        
#scanPage .scan-header .back-btn {
            background: rgba(255,255,255,0.15);
            border: 1px solid rgba(255,255,255,0.1);
            color: white; width: 40px; height: 40px; border-radius: 50%;
            cursor: pointer; display: flex; align-items: center; justify-content: center;
            font-size: 1rem; transition: all 0.25s ease;
        }

        
#scanPage .scan-header .back-btn:hover { background: rgba(255,255,255,0.3); transform: scale(1.05); }

        
#scanPage .scan-header .title {
            color: white; font-size: 1.1rem; font-weight: 700;
            letter-spacing: 0.3px; display: flex; align-items: center; gap: 8px;
        }

        
#scanPage .scan-header .title i { color: var(--betix-yellow); }

        
#scanPage .scan-header .header-action {
            background: rgba(245,180,0,0.15);
            border: 1px solid rgba(245,180,0,0.4);
            color: var(--betix-yellow);
            width: 40px; height: 40px; border-radius: 50%;
            cursor: pointer; display: flex; align-items: center; justify-content: center;
            font-size: 1rem; transition: all 0.25s ease; position: relative;
        }

        
#scanPage .scan-header .header-action:hover { background: rgba(245,180,0,0.3); }

        
#scanPage .scan-header .header-action .badge {
            position: absolute; top: -4px; right: -4px;
            background: var(--danger); color: white; border-radius: 50%;
            min-width: 18px; height: 18px; font-size: 0.6rem;
            display: flex; align-items: center; justify-content: center;
            font-weight: 700; border: 2px solid #0B1F5C; padding: 0 3px;
        }


        
/* ============================================================
           MAIN
           ============================================================ */

        
#scanPage .scan-main {
            padding: 80px 16px 30px;
            max-width: 600px; margin: 0 auto; min-height: 100vh;
        }


        
/* STATS */

        
#scanPage .scan-stats {
            display: grid; grid-template-columns: repeat(3, 1fr);
            gap: 10px; margin-bottom: 20px;
        }

        
#scanPage .stat-mini {
            background: white;
            border-radius: 16px; padding: 16px 8px;
            text-align: center;
            border: 2px solid #e6e6e6;
            box-shadow: 0 2px 12px rgba(0,0,0,0.04);
            transition: all 0.3s ease;
        }

        
#scanPage .stat-mini:hover {
            border-color: var(--betix-yellow);
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(245,180,0,0.15);
        }

        
#scanPage .stat-mini .num {
            font-size: 1.7rem; font-weight: 800;
            color: var(--betix-blue); line-height: 1.2;
        }

        
#scanPage .stat-mini .label {
            font-size: 0.65rem; color: var(--gray);
            text-transform: uppercase; letter-spacing: 0.5px;
            margin-top: 4px; font-weight: 600;
        }


        
/* SCANNER */

        
#scanPage .scanner-card {
            background: white; border-radius: 24px;
            overflow: hidden;
            box-shadow: 0 8px 30px rgba(0,0,0,0.08);
            margin-bottom: 20px;
            border: 1px solid #e6e6e6;
        }

        
#scanPage .scanner-header {
            background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
            padding: 16px 20px;
            display: flex; align-items: center; justify-content: space-between;
            color: white;
        }

        
#scanPage .scanner-header .status {
            display: flex; align-items: center; gap: 8px;
            font-size: 0.8rem; font-weight: 500;
        }

        
#scanPage .scanner-header .status .dot {
            width: 10px; height: 10px; border-radius: 50%;
            background: var(--success); box-shadow: 0 0 10px var(--success);
            animation: pulse 1.5s infinite;
        }

        
#scanPage .scanner-header .status.offline .dot {
            background: var(--danger); box-shadow: 0 0 10px var(--danger);
            animation: none;
        }

        
@keyframes pulse {
            0%,100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.3); opacity: 0.6; }
        }

        
#scanPage .scanner-header h3 { font-size: 0.95rem; font-weight: 700; }


        
#scanPage #qr-reader {
            width: 100%; background: #0B1F5C;
            position: relative; aspect-ratio: 1 / 1;
        }

        
#scanPage #qr-reader video { border-radius: 0 !important; object-fit: cover !important; }

        
#scanPage #qr-reader__scan_region { background: transparent !important; }

        
#scanPage #qr-reader__scan_region img { display: none !important; }

        
#scanPage #qr-reader__dashboard { background: #0B1F5C !important; color: white !important; }

        
#scanPage #qr-reader__dashboard_section_csr button {
            background: var(--betix-yellow) !important; color: #0B1F5C !important;
            border: none !important; padding: 8px 16px !important;
            border-radius: 20px !important; font-weight: 600 !important; cursor: pointer !important;
        }


        
#scanPage .scanner-actions {
            display: flex; gap: 10px;
            padding: 16px; background: #f8fafc;
        }

        
#scanPage .scanner-actions button {
            flex: 1; padding: 14px 16px;
            border-radius: 40px; border: none;
            font-weight: 700; font-size: 0.85rem; cursor: pointer;
            transition: all 0.25s ease;
            display: flex; align-items: center; justify-content: center; gap: 8px;
            font-family: inherit;
        }

        
#scanPage .btn-camera {
            background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
            color: white; box-shadow: 0 4px 16px rgba(11,31,92,0.3);
        }

        
#scanPage .btn-camera:hover:not(:disabled) { transform: translateY(-2px); }

        
#scanPage .btn-camera:disabled { opacity: 0.6; cursor: wait; }

        
#scanPage .btn-camera.stop {
            background: linear-gradient(135deg, #7f1d1d, #991b1b);
        }

        
#scanPage .btn-manual {
            background: white; color: var(--betix-blue);
            border: 2px solid #e6e6e6;
        }

        
#scanPage .btn-manual:hover { border-color: var(--betix-yellow); background: #fffbf0; }


        
/* MANUAL INPUT */

        
#scanPage .manual-input-section {
            display: none; padding: 20px;
            background: #f8fafc; border-top: 1px solid #e6e6e6;
        }

        
#scanPage .manual-input-section.show { display: block; }

        
#scanPage .manual-input-section label {
            display: block; font-size: 0.8rem; font-weight: 600;
            color: var(--dark); margin-bottom: 8px;
        }

        
#scanPage .manual-input-group { display: flex; gap: 8px; }

        
#scanPage .manual-input-group input {
            flex: 1; padding: 12px 16px;
            border: 2px solid #e6e6e6; border-radius: 12px;
            font-size: 0.9rem; font-family: "Poppins", monospace;
            transition: all 0.25s; background: white;
        }

        
#scanPage .manual-input-group input:focus {
            outline: none; border-color: var(--betix-yellow);
            box-shadow: 0 0 0 4px rgba(245,180,0,0.15);
        }

        
#scanPage .manual-input-group button {
            padding: 12px 20px; border-radius: 12px; border: none;
            background: var(--betix-yellow); color: var(--betix-blue);
            font-weight: 700; cursor: pointer; transition: all 0.25s;
            font-family: inherit;
        }

        
#scanPage .manual-input-group button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(245,180,0,0.4);
        }


        
/* ============================================================
           RESULT CARD (caché par défaut)
           ============================================================ */

        
#scanPage .result-card {
            display: none;
            background: white;
            border-radius: 24px;
            overflow: hidden;
            box-shadow: 0 20px 60px rgba(0,0,0,0.15);
            margin-top: 20px;
            border: 1px solid #e6e6e6;
        }

        
#scanPage .result-card.show {
            display: block;
            animation: resultPop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        
@keyframes resultPop {
            0% { transform: scale(0.9) translateY(20px); opacity: 0; }
            100% { transform: scale(1) translateY(0); opacity: 1; }
        }

        
#scanPage .result-banner { padding: 28px 20px; text-align: center; color: white; position: relative; }

        
#scanPage .result-banner.valid { background: linear-gradient(135deg, #10b981, #059669); }

        
#scanPage .result-banner.invalid { background: linear-gradient(135deg, #ef4444, #b91c1c); }

        
#scanPage .result-banner.used { background: linear-gradient(135deg, #f59e0b, #d97706); }

        
#scanPage .result-banner.expired { background: linear-gradient(135deg, #6b7280, #4b5563); }

        
#scanPage .result-banner.refunded { background: linear-gradient(135deg, #8b5cf6, #6d28d9); }


        
#scanPage .result-banner .icon {
            width: 80px; height: 80px; border-radius: 50%;
            background: rgba(255,255,255,0.25);
            display: flex; align-items: center; justify-content: center;
            margin: 0 auto 14px; font-size: 2.5rem;
            animation: iconPop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            position: relative;
        }

        
#scanPage .result-banner.valid .icon::after {
            content: ""; position: absolute; inset: -10px;
            border-radius: 50%; border: 3px solid rgba(255,255,255,0.6);
            animation: haloRipple 1.5s ease-out infinite;
        }

        
@keyframes haloRipple {
            0% { transform: scale(0.8); opacity: 1; }
            100% { transform: scale(1.6); opacity: 0; }
        }

        
@keyframes iconPop {
            0% { transform: scale(0) rotate(-180deg); }
            60% { transform: scale(1.2) rotate(10deg); }
            100% { transform: scale(1) rotate(0deg); }
        }

        
#scanPage .result-banner.invalid .icon { animation: iconShake 0.6s ease; }

        
@keyframes iconShake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-8px); }
            20%, 40%, 60%, 80% { transform: translateX(8px); }
        }

        
#scanPage .result-banner h2 { font-size: 1.4rem; font-weight: 700; margin: 0 0 6px; }

        
#scanPage .result-banner p { font-size: 0.9rem; opacity: 0.95; margin: 0; }


        
/* ============================================================
           VÉRIFICATION DU TICKET — INDICATEUR EN TEMPS RÉEL
           ============================================================ */

        
#scanPage .ticket-verification-status {
            display: none;
            align-items: center;
            gap: 10px;
            margin: 0 0 12px;
            padding: 11px 14px;
            border-radius: 12px;
            background: rgba(11,31,92,0.055);
            border: 1px solid rgba(11,31,92,0.10);
            color: var(--betix-blue);
            font-size: 0.82rem;
            font-weight: 700;
        }

        
#scanPage .ticket-verification-status.show { display: flex; }

        
#scanPage .ticket-verification-status .verification-spinner {
            width: 17px;
            height: 17px;
            flex: 0 0 17px;
            border-radius: 50%;
            border: 2px solid rgba(11,31,92,0.15);
            border-top-color: var(--betix-yellow);
            animation: ticketVerificationSpin .7s linear infinite;
        }

        
#scanPage .ticket-verification-status .verification-check {
            color: #10b981;
            font-size: 1rem;
        }

        
#scanPage .ticket-verification-status .verification-error {
            color: #ef4444;
            font-size: 1rem;
        }

        
@keyframes ticketVerificationSpin {
            to { transform: rotate(360deg); }
        }

        
#scanPage .verification-buyer {
            margin-left: auto;
            max-width: 52%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            color: var(--dark);
        }


        
#scanPage .result-body { padding: 20px; }

        
#scanPage .result-info-grid {
            display: grid; grid-template-columns: 1fr; gap: 8px;
            background: #f8fafc; border-radius: 14px; padding: 14px 16px;
            border: 1px solid #e6e6e6;
        }

        
#scanPage .result-info-row {
            display: flex; justify-content: space-between;
            padding: 8px 0; border-bottom: 1px solid #e6e6e6;
            font-size: 0.85rem;
        }

        
#scanPage .result-info-row:last-child { border-bottom: none; }

        
#scanPage .result-info-row .label { color: var(--gray); font-weight: 500; }

        
#scanPage .result-info-row .value {
            color: var(--dark); font-weight: 600;
            text-align: right; max-width: 60%; word-break: break-word;
        }

        
#scanPage .result-actions {
            display: flex; gap: 10px;
            padding: 16px 20px 20px;
        }

        
#scanPage .result-actions button {
            flex: 1; padding: 14px;
            border-radius: 40px; border: none;
            font-weight: 700; font-size: 0.9rem; cursor: pointer;
            transition: all 0.25s;
            display: flex; align-items: center; justify-content: center; gap: 8px;
            font-family: inherit;
        }

        
#scanPage .btn-scan-again {
            background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
            color: white; box-shadow: 0 4px 16px rgba(11,31,92,0.3);
        }

        
#scanPage .btn-scan-again:hover { transform: translateY(-2px); }

        
#scanPage .btn-close-result {
            background: #f3f4f6; color: var(--dark);
        }

        
#scanPage .btn-close-result:hover { background: #e5e7eb; }


        
/* ============================================================
           LOADER (démarrage)
           ============================================================ */

        
#scanPage .scan-loader {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: white;
            display: flex; flex-direction: column;
            align-items: center; justify-content: center;
            z-index: 99999;
            transition: opacity 0.5s ease;
            gap: 24px;
        }

        
#scanPage .scan-loader.hidden { opacity: 0; pointer-events: none; }

        
#scanPage .scan-loader-spinner {
            width: 70px; height: 70px; border-radius: 50%;
            border: 4px solid rgba(11,31,92,0.1);
            border-top-color: var(--betix-blue);
            border-right-color: var(--betix-yellow);
            animation: spinnerRotate 1s linear infinite;
        }

        
@keyframes spinnerRotate { to { transform: rotate(360deg); } }

        
#scanPage .scan-loader-text {
            color: var(--betix-blue); font-size: 1rem; font-weight: 600;
            letter-spacing: 1px; animation: fadeText 1.5s ease-in-out infinite;
        }

        
@keyframes fadeText {
            0%,100% { opacity: 0.6; }
            50% { opacity: 1; }
        }

        
#scanPage .scan-loader-logo {
            font-family: "Poppins", sans-serif; font-size: 2rem;
            font-weight: 800; color: var(--betix-blue);
            letter-spacing: 2px;
            display: flex; align-items: baseline; gap: 4px;
        }

        
#scanPage .scan-loader-logo span { color: var(--betix-yellow); }


        
/* ============================================================
           OVERLAY D'ANALYSE
           ============================================================ */

        
#scanPage .scanning-overlay {
            position: fixed; inset: 0;
            background: rgba(255, 255, 255, 0.96);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            z-index: 99998;
            display: none;
            align-items: center; justify-content: center;
            flex-direction: column;
        }

        
#scanPage .scanning-overlay.show { display: flex; }


        
#scanPage .scanning-box {
            width: 260px; height: 260px;
            position: relative;
            border-radius: 24px;
            background: linear-gradient(135deg, #f8fafc, #eef2f7);
            border: 3px solid var(--betix-yellow);
            box-shadow: 0 0 60px rgba(245,180,0,0.25), inset 0 0 40px rgba(245,180,0,0.05);
            overflow: hidden;
            animation: boxPulse 2s ease-in-out infinite;
        }

        
@keyframes boxPulse {
            0%,100% { box-shadow: 0 0 60px rgba(245,180,0,0.25), inset 0 0 40px rgba(245,180,0,0.05); }
            50% { box-shadow: 0 0 100px rgba(245,180,0,0.45), inset 0 0 60px rgba(245,180,0,0.1); }
        }

        
#scanPage .scanning-box .corner {
            position: absolute; width: 40px; height: 40px;
            border: 4px solid var(--betix-blue); border-radius: 8px;
        }

        
#scanPage .scanning-box .corner.tl { top: 12px; left: 12px; border-right: none; border-bottom: none; }

        
#scanPage .scanning-box .corner.tr { top: 12px; right: 12px; border-left: none; border-bottom: none; }

        
#scanPage .scanning-box .corner.bl { bottom: 12px; left: 12px; border-right: none; border-top: none; }

        
#scanPage .scanning-box .corner.br { bottom: 12px; right: 12px; border-left: none; border-top: none; }

        
#scanPage .scanning-box .scan-line {
            position: absolute; left: 20px; right: 20px; height: 3px;
            background: linear-gradient(90deg, transparent, var(--betix-yellow), transparent);
            box-shadow: 0 0 20px var(--betix-yellow), 0 0 40px rgba(245,180,0,0.5);
            animation: scanMove 1.8s ease-in-out infinite;
        }

        
@keyframes scanMove {
            0% { top: 30px; opacity: 0.3; }
            50% { top: calc(100% - 30px); opacity: 1; }
            100% { top: 30px; opacity: 0.3; }
        }

        
#scanPage .scanning-box .qr-icon {
            position: absolute; top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            font-size: 3.5rem; color: rgba(11,31,92,0.25);
            animation: qrBlink 1.5s ease-in-out infinite;
        }

        
@keyframes qrBlink {
            0%,100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
            50% { opacity: 0.7; transform: translate(-50%, -50%) scale(1.08); }
        }

        
#scanPage .scanning-info { margin-top: 28px; text-align: center; max-width: 320px; }

        
#scanPage .scanning-info .analysis-text {
            color: var(--betix-blue); font-size: 1.05rem; font-weight: 600;
            letter-spacing: 0.5px; margin-bottom: 18px;
            min-height: 28px; display: flex;
            align-items: center; justify-content: center; gap: 8px;
        }

        
#scanPage .scanning-info .analysis-text i {
            color: var(--betix-yellow);
            animation: spin 1.2s linear infinite;
        }

        
@keyframes spin { to { transform: rotate(360deg); } }

        
#scanPage .scanning-progress {
            width: 260px; height: 6px;
            background: rgba(11,31,92,0.1);
            border-radius: 3px; overflow: hidden; margin: 0 auto;
        }

        
#scanPage .scanning-progress-bar {
            height: 100%;
            background: linear-gradient(90deg, var(--betix-blue), var(--betix-yellow));
            border-radius: 3px; width: 0%;
            transition: width 0.3s ease;
            box-shadow: 0 0 12px rgba(245,180,0,0.6);
        }

        
#scanPage .scanning-percent {
            color: var(--betix-blue); font-size: 0.85rem;
            font-weight: 700; margin-top: 8px; letter-spacing: 1px;
        }


        
/* ============================================================
           FLASH OVERLAY
           ============================================================ */

        
#scanPage .flash-overlay {
            position: fixed; inset: 0;
            pointer-events: none; z-index: 99997; opacity: 0;
            transition: opacity 0.2s ease;
        }

        
#scanPage .flash-overlay.green { background: radial-gradient(circle at center, rgba(16,185,129,0.5), rgba(16,185,129,0) 70%); }

        
#scanPage .flash-overlay.red { background: radial-gradient(circle at center, rgba(239,68,68,0.6), rgba(239,68,68,0) 70%); }

        
#scanPage .flash-overlay.flash { animation: flashAnim 0.7s ease-out; }

        
@keyframes flashAnim { 0% { opacity: 1; } 100% { opacity: 0; } }


        
/* ============================================================
           CONFETTIS
           ============================================================ */

        
#scanPage .confetti-container {
            position: fixed; inset: 0;
            pointer-events: none; z-index: 99996; overflow: hidden;
        }

        
#scanPage .confetti-piece {
            position: absolute; width: 10px; height: 10px;
            top: -20px;
            animation: confettiFall 3s linear forwards;
        }

        
@keyframes confettiFall {
            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
            100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }


        
/* ============================================================
           TOAST
           ============================================================ */

        
#scanPage .scan-toast {
            position: fixed; top: 80px; left: 50%;
            transform: translateX(-50%) translateY(-150%);
            background: white; border-radius: 16px; padding: 14px 20px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.15);
            z-index: 99999;
            min-width: 280px; max-width: calc(100% - 40px);
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275),
                        opacity 0.3s ease, visibility 0.3s ease;
            border-left: 5px solid var(--success);
            display: flex; align-items: center; gap: 12px;
            opacity: 0; visibility: hidden; pointer-events: none;
        }

        
#scanPage .scan-toast.show {
            transform: translateX(-50%) translateY(0);
            opacity: 1; visibility: visible; pointer-events: auto;
        }

        
#scanPage .scan-toast.error { border-left-color: var(--danger); }

        
#scanPage .scan-toast.warning { border-left-color: var(--warning); }

        
#scanPage .scan-toast.info { border-left-color: var(--betix-blue); }

        
#scanPage .scan-toast .toast-icon { font-size: 1.5rem; color: var(--success); flex-shrink: 0; }

        
#scanPage .scan-toast.error .toast-icon { color: var(--danger); }

        
#scanPage .scan-toast.warning .toast-icon { color: var(--warning); }

        
#scanPage .scan-toast.info .toast-icon { color: var(--betix-blue); }

        
#scanPage .scan-toast .toast-title { font-weight: 700; font-size: 0.9rem; color: var(--dark); margin-bottom: 2px; }

        
#scanPage .scan-toast .toast-message { font-size: 0.8rem; color: var(--gray); }


        
/* ============================================================
           MODAL HISTORIQUE (caché par défaut)
           ============================================================ */

        
#scanPage .history-modal {
            position: fixed; inset: 0;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            z-index: 100000;
            display: none;
            flex-direction: column;
        }

        
#scanPage .history-modal.show {
            display: flex;
            animation: fadeIn 0.25s ease;
        }

        
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }


        
#scanPage .history-header {
            background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
            padding: 16px 20px;
            display: flex; align-items: center; justify-content: space-between;
            border-bottom: 3px solid var(--betix-yellow);
            box-shadow: 0 4px 20px rgba(11,31,92,0.2);
            flex-shrink: 0;
        }

        
#scanPage .history-header h2 {
            color: white; font-size: 1.1rem; font-weight: 700;
            display: flex; align-items: center; gap: 10px;
        }

        
#scanPage .history-header h2 i { color: var(--betix-yellow); }

        
#scanPage .history-header .close-history {
            background: rgba(255,255,255,0.15);
            border: 1px solid rgba(255,255,255,0.1);
            color: white; width: 40px; height: 40px;
            border-radius: 50%; cursor: pointer;
            display: flex; align-items: center; justify-content: center;
            font-size: 1rem; transition: all 0.25s ease;
        }

        
#scanPage .history-header .close-history:hover {
            background: rgba(255,255,255,0.3);
            transform: rotate(90deg);
        }


        
#scanPage .history-filters {
            padding: 16px 20px 10px;
            display: flex; gap: 8px; flex-wrap: wrap;
            align-items: center; flex-shrink: 0;
            background: white;
        }

        
#scanPage .history-search { flex: 1; min-width: 200px; position: relative; }

        
#scanPage .history-search i {
            position: absolute; left: 14px; top: 50%;
            transform: translateY(-50%); color: var(--gray); font-size: 0.9rem;
        }

        
#scanPage .history-search input {
            width: 100%; padding: 10px 14px 10px 40px;
            border-radius: 12px;
            border: 2px solid #e6e6e6;
            background: #f8fafc; color: var(--dark);
            font-size: 0.85rem; font-family: inherit;
            transition: all 0.25s;
        }

        
#scanPage .history-search input:focus {
            outline: none; border-color: var(--betix-yellow);
            background: white;
            box-shadow: 0 0 0 4px rgba(245,180,0,0.15);
        }

        
#scanPage .history-search input::placeholder { color: #9ca3af; }


        
#scanPage .history-filter-btns { display: flex; gap: 6px; flex-wrap: wrap; }

        
#scanPage .history-filter-btns button {
            padding: 8px 14px; border-radius: 20px;
            border: 2px solid #e6e6e6;
            background: white; color: var(--gray);
            font-size: 0.75rem; font-weight: 600;
            cursor: pointer; transition: all 0.25s;
            font-family: inherit; white-space: nowrap;
        }

        
#scanPage .history-filter-btns button.active {
            background: var(--betix-yellow); color: var(--betix-blue);
            border-color: var(--betix-yellow);
        }

        
#scanPage .history-filter-btns button:hover:not(.active) {
            border-color: var(--betix-yellow);
            color: var(--betix-blue);
        }


        
#scanPage .history-actions {
            display: flex; gap: 8px; padding: 0 20px 16px;
            flex-wrap: wrap; flex-shrink: 0;
            background: white;
        }

        
#scanPage .history-actions button {
            padding: 8px 16px; border-radius: 20px;
            font-size: 0.75rem; font-weight: 700;
            cursor: pointer; transition: all 0.25s;
            font-family: inherit;
            display: inline-flex; align-items: center; gap: 6px;
            border: none;
        }

        
#scanPage .btn-export-history {
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
        }

        
#scanPage .btn-export-history:hover { transform: translateY(-2px); }

        
#scanPage .btn-clear-history {
            background: #fee2e2; color: var(--danger);
            border: 1px solid #fecaca !important;
        }

        
#scanPage .btn-clear-history:hover { background: var(--danger); color: white; }


        
#scanPage .history-content {
            flex: 1; overflow-y: auto;
            padding: 0 20px 20px;
            background: #f5f7fa;
        }

        
#scanPage .history-table-wrapper {
            background: white;
            border-radius: 16px; overflow: hidden;
            border: 1px solid #e6e6e6;
            box-shadow: 0 2px 12px rgba(0,0,0,0.04);
        }

        
#scanPage .history-table {
            width: 100%; border-collapse: collapse;
            font-size: 0.78rem; color: var(--dark);
        }

        
#scanPage .history-table thead {
            background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
            position: sticky; top: 0; z-index: 5;
        }

        
#scanPage .history-table th {
            padding: 12px 10px; text-align: left;
            font-weight: 700; font-size: 0.7rem;
            color: var(--betix-yellow); text-transform: uppercase;
            letter-spacing: 0.5px;
            white-space: nowrap;
        }

        
#scanPage .history-table td {
            padding: 12px 10px;
            border-bottom: 1px solid #f0f0f0;
            vertical-align: middle;
            color: #1f2937;
        }

        
#scanPage .history-table tbody tr {
            transition: background 0.2s;
            cursor: pointer;
        }

        
#scanPage .history-table tbody tr:hover {
            background: #fffbf0;
        }

        
#scanPage .history-table tbody tr:last-child td { border-bottom: none; }


        
#scanPage .status-badge {
            display: inline-flex; align-items: center; gap: 4px;
            padding: 4px 10px; border-radius: 20px;
            font-size: 0.65rem; font-weight: 700;
            text-transform: uppercase; letter-spacing: 0.3px;
            white-space: nowrap;
        }

        
#scanPage .status-badge.valid { background: #dcfce7; color: #166534; }

        
#scanPage .status-badge.used { background: #fef3c7; color: #92400e; }

        
#scanPage .status-badge.invalid { background: #fee2e2; color: #b91c1c; }

        
#scanPage .status-badge.expired { background: #f3f4f6; color: #6b7280; }

        
#scanPage .status-badge.refunded { background: #ede9fe; color: #6d28d9; }


        
#scanPage .history-empty {
            text-align: center; padding: 60px 20px;
            color: var(--gray);
            background: white; border-radius: 16px;
            border: 1px solid #e6e6e6;
        }

        
#scanPage .history-empty i {
            font-size: 3rem; opacity: 0.3;
            margin-bottom: 16px; display: block;
            color: var(--betix-yellow);
        }

        
#scanPage .history-empty h3 { color: var(--betix-blue); font-size: 1rem; margin-bottom: 6px; font-weight: 700; }

        
#scanPage .history-empty p { font-size: 0.8rem; }


        
/* ============================================================
           MODAL DÉTAIL (caché par défaut)
           ============================================================ */

        
#scanPage .detail-modal {
            position: fixed; inset: 0;
            background: rgba(11, 31, 92, 0.7);
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            z-index: 100001;
            display: none;
            align-items: center; justify-content: center;
            padding: 20px;
        }

        
#scanPage .detail-modal.show {
            display: flex;
            animation: fadeIn 0.25s ease;
        }

        
#scanPage .detail-content {
            background: white; border-radius: 20px;
            max-width: 480px; width: 100%;
            max-height: 85vh; overflow-y: auto;
            animation: detailPop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            border: 2px solid #e6e6e6;
        }

        
@keyframes detailPop {
            0% { transform: scale(0.9); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
        }

        
#scanPage .detail-header {
            background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
            padding: 18px 22px; color: white;
            display: flex; align-items: center; justify-content: space-between;
            border-bottom: 3px solid var(--betix-yellow);
        }

        
#scanPage .detail-header h3 {
            font-size: 1rem; font-weight: 700;
            display: flex; align-items: center; gap: 8px;
        }

        
#scanPage .detail-header h3 i { color: var(--betix-yellow); }

        
#scanPage .detail-close {
            background: rgba(255,255,255,0.15);
            border: none; color: white;
            width: 32px; height: 32px; border-radius: 50%;
            cursor: pointer; display: flex;
            align-items: center; justify-content: center;
            font-size: 0.9rem; transition: all 0.2s;
        }

        
#scanPage .detail-close:hover { background: rgba(255,255,255,0.3); }

        
#scanPage .detail-body { padding: 20px; }

        
#scanPage .detail-row {
            display: flex; justify-content: space-between;
            padding: 10px 0; border-bottom: 1px solid #f0f0f0;
            font-size: 0.85rem; gap: 12px;
        }

        
#scanPage .detail-row:last-child { border-bottom: none; }

        
#scanPage .detail-row .label {
            color: var(--gray); font-weight: 500;
            min-width: 110px; flex-shrink: 0;
        }

        
#scanPage .detail-row .value {
            color: var(--dark); font-weight: 600;
            text-align: right; word-break: break-word;
        }

        
#scanPage .detail-footer {
            padding: 16px 20px 20px;
            display: flex; gap: 10px;
        }

        
#scanPage .detail-footer button {
            flex: 1; padding: 12px;
            border-radius: 12px; border: none;
            font-weight: 700; font-size: 0.85rem;
            cursor: pointer; transition: all 0.25s;
            font-family: inherit;
            display: flex; align-items: center; justify-content: center; gap: 6px;
        }

        
#scanPage .btn-detail-close {
            background: #f3f4f6; color: var(--dark);
        }

        
#scanPage .btn-detail-close:hover { background: #e5e7eb; }

        
#scanPage .btn-delete-scan {
            background: #fee2e2;
            color: var(--danger);
            border: 1px solid #fecaca;
            flex: 0.8;
        }

        
#scanPage .btn-delete-scan:hover {
            background: var(--danger);
            color: white;
            border-color: var(--danger);
        }


        
/* RESPONSIVE */

        
@media  (max-width: 480px) {
            
#scanPage .scan-main { padding: 76px 12px 20px; }

            
#scanPage .stat-mini .num { font-size: 1.4rem; }

            
#scanPage .result-banner h2 { font-size: 1.2rem; }

            
#scanPage .history-table { font-size: 0.7rem; }

            
#scanPage .history-table th, #scanPage .history-table td { padding: 10px 6px; }

            
#scanPage .history-table th { font-size: 0.62rem; }

            
#scanPage .scanning-box { width: 220px; height: 220px; }

        }

    
</style>
<!-- LOADER DE DÉMARRAGE -->
<div id="scanLoader" class="scan-loader">
    <div class="scan-loader-logo">Betix<span>.</span></div>
    <div class="scan-loader-spinner"></div>
    <div class="scan-loader-text">Preparing scanner...</div>
</div>

<!-- OVERLAY D'ANALYSE -->
<div class="scanning-overlay" id="scanningOverlay">
    <div class="scanning-box">
        <div class="corner tl"></div>
        <div class="corner tr"></div>
        <div class="corner bl"></div>
        <div class="corner br"></div>
        <div class="scan-line"></div>
        <div class="qr-icon"><i class="fas fa-qrcode"></i></div>
    </div>
    <div class="scanning-info">
        <div class="analysis-text" id="analysisText">
            <i class="fas fa-circle-notch"></i>
            <span>Analyzing ticket...</span>
        </div>
        <div class="scanning-progress">
            <div class="scanning-progress-bar" id="scanProgressBar"></div>
        </div>
        <div class="scanning-percent" id="scanPercent">0%</div>
    </div>
</div>

<!-- FLASH OVERLAY -->
<div class="flash-overlay" id="flashOverlay"></div>

<!-- CONFETTIS -->
<div class="confetti-container" id="confettiContainer"></div>

<!-- HEADER -->
<header class="scan-header">
    <button class="back-btn" onclick="goBack()" title="Back">
        <i class="fas fa-arrow-left"></i>
    </button>
    <div class="title">
        <i class="fas fa-qrcode"></i>
        Scan Ticket
    </div>
    <button class="header-action" onclick="openHistoryModal()" title="Scan history">
        <i class="fas fa-history"></i>
        <span class="badge" id="historyBadge">0</span>
    </button>
</header>

<!-- MAIN -->
<main class="scan-main">

    <section class="betix-scan-event-select" id="betixScanEventPanel" style="display:block;position:relative;z-index:2;background:linear-gradient(145deg,#fff 0%,#fbfcff 100%);border:2px solid #F5B400;border-radius:22px;padding:clamp(16px,3vw,24px);margin:0 0 18px;box-shadow:0 12px 32px rgba(11,31,92,.10)">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;color:#0B1F5C;font-weight:800;font-size:1.05rem"><i class="fas fa-calendar-check" style="color:#D99B00"></i><span>1. Choisir l’événement à contrôler</span></div>
      <label for="betixSelectedScanEvent" style="display:block;font-weight:700;color:#0B1F5C;margin-bottom:8px">Sélectionnez d’abord votre propre événement</label>
      <select id="betixSelectedScanEvent" aria-describedby="betixScanEventHelp" onchange="handleScanEventChange(this.value)" style="display:block;width:100%;min-height:54px;border:2px solid #0B1F5C;border-radius:12px;padding:12px 14px;font:inherit;font-size:1rem;font-weight:600;background:#fff;color:#111827"><option value="">Chargement de vos événements Pi…</option></select>
      <p id="betixScanEventHelp" role="status" aria-live="polite" style="display:block;margin-top:8px;color:#52627a;font-size:.82rem">Seuls les événements publiés par votre compte Pi peuvent être autorisés à vérifier les tickets des participants.</p>
      <button type="button" id="betixRefreshOrganizerEvents" onclick="loadOrganizerEventsForScanner(true)" style="margin-top:10px;border:0;border-radius:10px;padding:10px 14px;background:#0B1F5C;color:#fff;font-weight:700;cursor:pointer"><i class="fas fa-sync-alt"></i> Actualiser mes événements</button>
      <div id="betixScanEventSafety" style="margin-top:14px;padding:14px 16px;border-radius:14px;background:#eef3fa;color:#26364f;font-size:.88rem;line-height:1.55;border:1px solid #e1e8f2"><i class="fas fa-shield-alt" style="color:#0B1F5C"></i> Seuls les événements publiés par votre compte Pi peuvent être autorisés à vérifier les tickets des participants.</div>
    </section>


    <div class="scan-stats">
        <div class="stat-mini">
            <div class="num" id="statToday">0</div>
            <div class="label">Today</div>
        </div>
        <div class="stat-mini">
            <div class="num" id="statTotal">0</div>
            <div class="label">Total scanned</div>
        </div>
        <div class="stat-mini">
            <div class="num" id="statValid">0</div>
            <div class="label">Valid</div>
        </div>
    </div>

    <div class="scanner-card">
        <div class="scanner-header">
            <h3><i class="fas fa-camera"></i> QR Code Scanner</h3>
            <div class="status" id="scannerStatus">
                <span class="dot"></span>
                <span>Ready</span>
            </div>
        </div>
        <div id="qr-reader"></div>
        <div class="scanner-actions">
            <button class="btn-camera" id="startBtn" onclick="toggleScanner()">
                <i class="fas fa-play"></i> Start camera
            </button>
            <button class="btn-manual" onclick="toggleManualInput()">
                <i class="fas fa-keyboard"></i> Enter code
            </button>
        </div>
        <div class="manual-input-section" id="manualInputSection">
            <label>Ticket code (QR Code ID)</label>
            <div class="manual-input-group">
                <input type="text" id="manualCodeInput" placeholder="Ex: 1698765432-1-a3b4" autocomplete="off">
                <button onclick="validateManualCode()">
                    <i class="fas fa-check"></i> Verify
                </button>
            </div>
        </div>
    </div>

    <div class="result-card" id="resultCard">
        <div class="result-banner" id="resultBanner">
            <div class="icon" id="resultIcon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2 id="resultTitle">Valid ticket</h2>
            <p id="resultSubtitle">Access granted</p>
        </div>
        <div class="result-body">
            <div id="ticketVerificationStatus" class="ticket-verification-status" aria-live="polite"></div>
            <div class="result-info-grid" id="resultInfoGrid"></div>
        </div>
        <div class="result-actions">
            <button class="btn-close-result" onclick="closeResult()">
                <i class="fas fa-times"></i> Fermer
            </button>
            <button class="btn-scan-again" onclick="scanAgain()">
                <i class="fas fa-qrcode"></i> Scanner à nouveau
            </button>
        </div>
    </div>

    <section class="betix-scan-history-panel" aria-labelledby="betixScanHistoryTitle">
        <div class="betix-scan-history-heading">
            <div>
                <h3 id="betixScanHistoryTitle"><i class="fas fa-history"></i> Scan History</h3>
                <p>Recently checked-in attendees</p>
            </div>
            <button type="button" class="betix-scan-history-refresh" onclick="renderOrganizerScanHistory()" aria-label="Refresh scan history">
                <i class="fas fa-sync-alt"></i> Refresh
            </button>
        </div>
        <div id="organizerScanHistoryList" class="betix-scan-history-list">
            <p class="betix-checkin-empty">Loading scan history…</p>
        </div>
    </section>
</main>

<!-- MODAL HISTORIQUE -->
<div class="history-modal" id="historyModal">
    <div class="history-header">
        <h2><i class="fas fa-history"></i> Scan history</h2>
        <button class="close-history" onclick="closeHistoryModal()">
            <i class="fas fa-times"></i>
        </button>
    </div>

    <div class="history-filters">
        <div class="history-search">
            <i class="fas fa-search"></i>
            <input type="text" id="historySearchInput" placeholder="Rechercher (code, événement, acheteur)..." oninput="renderHistoryTable()">
        </div>
        <div class="history-filter-btns">
            <button data-filter="all" class="active" onclick="setHistoryFilter('all')">Tout</button>
            <button data-filter="today" onclick="setHistoryFilter('today')">Today</button>
            <button data-filter="week" onclick="setHistoryFilter('week')">7 jours</button>
            <button data-filter="valid" onclick="setHistoryFilter('valid')">Valid</button>
            <button data-filter="invalid" onclick="setHistoryFilter('invalid')">Invalides</button>
        </div>
    </div>

    <div class="history-actions">
        <button class="btn-export-history" onclick="exportHistoryCSV()">
            <i class="fas fa-file-csv"></i> Exporter CSV
        </button>
        <button class="btn-clear-history" onclick="clearHistory()">
            <i class="fas fa-trash"></i> Vider l'historique
        </button>
    </div>

    <div class="history-content" id="historyContent"></div>
</div>

<!-- MODAL DÉTAIL -->
<div class="detail-modal" id="detailModal">
    <div class="detail-content">
        <div class="detail-header">
            <h3><i class="fas fa-ticket-alt"></i> Détail du scan</h3>
            <button class="detail-close" onclick="closeDetailModal()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="detail-body" id="detailBody"></div>
        <div class="detail-footer">
            <button class="btn-delete-scan" id="deleteScanBtn" onclick="deleteCurrentScan()">
                <i class="fas fa-trash"></i> Supprimer
            </button>
            <button class="btn-detail-close" onclick="closeDetailModal()">Fermer</button>
        </div>
    </div>
</div>

<!-- TOAST -->
<div class="scan-toast" id="scanToast" style="opacity:0;visibility:hidden;">
    <i class="fas fa-check-circle toast-icon" id="toastIcon"></i>
    <div>
        <div class="toast-title" id="toastTitle"></div>
        <div class="toast-message" id="toastMessage"></div>
    </div>
</div>
</div>
<script src="https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js"></script>
<script>
(function(){

// ============================================================
// CONFIGURATION SUPABASE
// ============================================================
const SUPABASE_URL = "https://tycebwzgsujiazgopkri.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR5Y2Vid3pnc3VqaWF6Z29wa3JpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIzODg2NTMsImV4cCI6MjA5Nzk2NDY1M30.7x1rouTbMJE2WcY008vRnqGuAWq3yM_eZCS4Q8_3TrQ";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    db: { schema: 'public' }
});

// ============================================================
// ÉTAT GLOBAL
// ============================================================
let qrScanner = null;
let isScanning = false;
let isProcessing = false;
let currentUser = { wallet: null, piUid: null, name: 'Guest' };
let lastScannedCode = null;
let lastScannedTime = 0;
const SCAN_COOLDOWN = 2000;
let scanStats = { today: 0, total: 0, valid: 0 };
let scanHistory = [];
let currentHistoryFilter = 'all';
let currentScanIdForDeletion = null;
let audioCtx = null;
let scannerPiAccessToken = null;
let verifiedScannerUsername = '';
let verifiedScannerPiUid = '';

// ============================================================
// INITIALISATION
// ============================================================
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🎫 Betix Scan - Initialisation');
    loadCurrentUser();
    loadScanStats();
    loadScanHistory();
    updateHistoryBadge();

    // This scanner is part of the Betix single-page app. Do not redirect to index.html
    // when its local profile cache is absent: Pi Browser may restore the session asynchronously.

    setTimeout(() => {
        document.getElementById('scanLoader').classList.add('hidden');
        setTimeout(() => {
            document.getElementById('scanLoader').style.display = 'none';
        }, 500);
    }, 1200);

    updateStatsUI();
    initQrScanner();

    // Charger l'historique depuis Supabase
    setTimeout(async () => {
        try {
            const remoteHistory = await loadScanHistoryFromSupabase();
            if (remoteHistory.length > 0) {
                const merged = [...remoteHistory];
                const localOnly = scanHistory.filter(local => {
                    return !remoteHistory.some(r =>
                        (r.code === local.code &&
                         Math.abs(new Date(r.timestamp) - new Date(local.timestamp)) < 60000)
                    );
                });
                scanHistory = [...localOnly, ...merged].sort((a, b) =>
                    new Date(b.timestamp) - new Date(a.timestamp)
                );
                if (scanHistory.length > 500) scanHistory = scanHistory.slice(0, 500);
                saveScanHistory();
                updateHistoryBadge();
                console.log('☁️ Historique synchronisé:', remoteHistory.length, 'entrées');
            }
        } catch (e) {
            console.warn('Sync history from Supabase failed:', e);
        }
    }, 1500);
});

function loadCurrentUser() {
    try {
        const savedUser = localStorage.getItem('betix_user');
        if (savedUser) {
            const userData = JSON.parse(savedUser);
            if (userData.wallet || userData.piUid) {
                currentUser = userData;
                console.log('✅ Utilisateur chargé:', currentUser.wallet || currentUser.piUid);
            }
        }
    } catch (e) { console.error('Erreur chargement utilisateur:', e); }
}

function loadScanStats() {
    try {
        const saved = localStorage.getItem('betix_scan_stats');
        if (saved) {
            const data = JSON.parse(saved);
            const today = new Date().toDateString();
            if (data.date === today) scanStats = data;
            else scanStats = { today: 0, total: data.total || 0, valid: 0, date: today };
        } else {
            scanStats = { today: 0, total: 0, valid: 0, date: new Date().toDateString() };
        }
    } catch (e) {
        scanStats = { today: 0, total: 0, valid: 0, date: new Date().toDateString() };
    }
}

function saveScanStats() {
    scanStats.date = new Date().toDateString();
    localStorage.setItem('betix_scan_stats', JSON.stringify(scanStats));
}

function updateStatsUI() {
    document.getElementById('statToday').textContent = scanStats.today || 0;
    document.getElementById('statTotal').textContent = scanStats.total || 0;
    document.getElementById('statValid').textContent = scanStats.valid || 0;
}

async function loadOrganizerEventsForScanner(manualRefresh = false) {
    const select = document.getElementById('betixSelectedScanEvent');
    const help = document.getElementById('betixScanEventHelp');
    const refreshButton = document.getElementById('betixRefreshOrganizerEvents');
    if (!select || !help) return;

    const previousValue = String(select.value || localStorage.getItem('betix_selected_scan_event') || '');
    select.disabled = true;
    if (refreshButton) { refreshButton.disabled = true; refreshButton.style.opacity = '.65'; }
    select.innerHTML = '<option value="">Chargement de vos événements…</option>';

    try {
        const auth = typeof window.getBetixPiAuthSession === 'function'
            ? window.getBetixPiAuthSession()
            : null;
        const accessToken = auth?.accessToken || '';
        if (!accessToken) {
            throw new Error('Connectez-vous une seule fois depuis l’écran d’accueil Betix, puis revenez au scan.');
        }

        scannerPiAccessToken = accessToken;
        let signedIdentity = null;
        try { signedIdentity = JSON.parse(sessionStorage.getItem('betix_pi_signin_identity') || 'null'); } catch (_) {}
        verifiedScannerUsername = String(auth?.user?.username || signedIdentity?.username || window.piSignInIdentity?.username || currentUser?.wallet || '').trim();
        verifiedScannerPiUid = String(auth?.user?.uid || auth?.user?.user_id || signedIdentity?.uid || window.piSignInIdentity?.uid || currentUser?.oauthPiUid || '').trim() || null;

        const safety = document.getElementById('betixScanEventSafety');
        if (safety) safety.textContent = `Seuls les événements publiés par ${verifiedScannerUsername ? '@' + verifiedScannerUsername : 'votre compte Pi'} peuvent être autorisés à vérifier les tickets des participants.`;
        help.textContent = '';

        const controller = new AbortController();
        const requestTimer = setTimeout(() => controller.abort(), 18000);
        let result = {};
        try {
            const response = await fetch('https://api.betix-app.com/api/organizer/events', {
                method: 'GET', cache: 'no-store', signal: controller.signal,
                headers: { Authorization: 'Bearer ' + accessToken, Accept: 'application/json' }
            });
            result = await response.json().catch(() => ({}));
            if (!response.ok || !result.success) {
                throw new Error(result.message || `Chargement API impossible (HTTP ${response.status}).`);
            }
        } finally {
            clearTimeout(requestTimer);
        }

        const events = Array.isArray(result.events) ? result.events : [];
        if (result.username) {
            verifiedScannerUsername = String(result.username).trim();
            if (safety) safety.textContent = `Seuls les événements publiés par @${verifiedScannerUsername} peuvent être autorisés à vérifier les tickets des participants.`;
        }

        if (events.length) {
            select.innerHTML = '<option value="">— Sélectionnez votre événement —</option>' + events.map(ev => {
                const eventId = String(ev.id ?? '');
                const title = String(ev.title || ('Événement ' + eventId));
                return '<option value="' + escapeHtml(eventId) + '">' + escapeHtml(title) + '</option>';
            }).join('');
            if (previousValue && events.some(ev => String(ev.id) === previousValue)) {
                select.value = previousValue;
            } else {
                select.value = '';
                localStorage.removeItem('betix_selected_scan_event');
            }
        } else {
            select.innerHTML = '<option value="">Aucun événement publié trouvé pour ce compte Pi</option>';
            select.value = '';
            localStorage.removeItem('betix_selected_scan_event');
        }
        help.textContent = events.length
            ? events.length + ' événement(s) disponible(s). Choisissez celui dont vous souhaitez contrôler les tickets.'
            : 'Aucun événement publié n’est associé au compte Pi actuellement connecté.';
        updateScanEventSelectionUI();
        if (manualRefresh) showToast('Liste actualisée', `${events.length} événement(s) trouvé(s).`, 'success');
    } catch (err) {
        select.innerHTML = '<option value="">— Impossible de charger les événements —</option>';
        help.textContent = err?.message || 'Impossible de charger vos événements.';
        console.warn('Organizer events load:', err);
        if (manualRefresh) showToast('Événements indisponibles', help.textContent, 'error');
    } finally {
        select.disabled = false;
        if (refreshButton) { refreshButton.disabled = false; refreshButton.style.opacity = '1'; }
    }
}

function handleScanEventChange(eventId) {
  const id = String(eventId || '').trim();
  if (id) localStorage.setItem('betix_selected_scan_event', id); else localStorage.removeItem('betix_selected_scan_event');
  updateScanEventSelectionUI();
}
function updateScanEventSelectionUI() {
  const select = document.getElementById('betixSelectedScanEvent');
  const help = document.getElementById('betixScanEventHelp');
  const panel = document.getElementById('betixScanEventPanel');
  const selected = !!(select && String(select.value || '').trim());
  if (panel) panel.style.borderColor = selected ? '#10b981' : '#F5B400';
  if (help) help.textContent = '';
}
function requireSelectedScanEvent() {
  const select = document.getElementById('betixSelectedScanEvent');
  const id = String(select?.value || '').trim();
  if (id) return id;
  const help = document.getElementById('betixScanEventHelp');
  const panel = document.getElementById('betixScanEventPanel');
  if (help) help.textContent = '';
  if (panel) { panel.scrollIntoView({behavior:'smooth',block:'center'}); panel.style.borderColor='#dc2626'; setTimeout(()=>{panel.style.borderColor='#F5B400';},1800); }
  if (select) select.focus({preventScroll:true});
  showToast('Événement obligatoire','Sélectionnez votre événement avant de scanner.','error');
  return null;
}

// ============================================================
// HISTORIQUE LOCAL + SUPABASE
// ============================================================
function loadScanHistory() {
    try {
        const saved = localStorage.getItem('betix_scan_history');
        scanHistory = saved ? JSON.parse(saved) : [];
        if (!Array.isArray(scanHistory)) scanHistory = [];
    } catch (e) {
        console.error('Erreur chargement historique:', e);
        scanHistory = [];
    }
}

function saveScanHistory() {
    try {
        if (scanHistory.length > 500) scanHistory = scanHistory.slice(0, 500);
        localStorage.setItem('betix_scan_history', JSON.stringify(scanHistory));
    } catch (e) { console.error('Erreur sauvegarde historique:', e); }
}

async function saveScanToSupabase(entry) {
    try {
        const userId = currentUser.piUid || currentUser.wallet;
        if (!userId) return null;

        const dbEntry = {
            ticket_id: entry.code || '',
            ticket_code: entry.code || '',
            event_id: entry.eventId || '',
            event_title: entry.eventTitle || 'N/A',
            buyer_name: entry.buyerName || 'N/A',
            buyer_email: entry.buyerEmail || '',
            buyer_phone: entry.buyerPhone || '',
            ticket_type: entry.ticketType || 'standard',
            price: parseFloat(entry.price) || 0,
            status: entry.status || 'valid',
            message: entry.message || '',
            scanned_by_pi_uid: userId,
            scanned_by_name: currentUser.name || currentUser.first_name || 'Organisateur',
            scanned_at: entry.timestamp || new Date().toISOString()
        };

        const { data, error } = await supabaseClient
            .from('scan_history')
            .insert(dbEntry)
            .select()
            .single();

        if (error) {
            console.error('❌ Erreur save scan Supabase:', error);
            return null;
        }
        console.log('✅ Scan sauvegardé dans Supabase:', data.id);
        return data;
    } catch (err) {
        console.error('saveScanToSupabase exception:', err);
        return null;
    }
}

async function loadScanHistoryFromSupabase() {
    try {
        const userId = currentUser.piUid || currentUser.wallet;
        if (!userId) return [];

        const { data, error } = await supabaseClient
            .from('scan_history')
            .select('*')
            .eq('scanned_by_pi_uid', userId)
            .order('scanned_at', { ascending: false })
            .limit(500);

        if (error) {
            console.error('❌ Erreur load scan Supabase:', error);
            return [];
        }

        return (data || []).map(row => ({
            id: row.id,
            timestamp: row.scanned_at,
            code: row.ticket_code || row.ticket_id || '',
            eventId: row.event_id || '',
            eventTitle: row.event_title || 'N/A',
            buyerName: row.buyer_name || 'N/A',
            buyerEmail: row.buyer_email || '',
            buyerPhone: row.buyer_phone || '',
            ticketType: row.ticket_type || 'standard',
            price: row.price || 0,
            status: row.status || 'valid',
            message: row.message || '',
            scannedBy: row.scanned_by_name || row.scanned_by_pi_uid || 'Anonyme'
        }));
    } catch (err) {
        console.error('loadScanHistoryFromSupabase exception:', err);
        return [];
    }
}

async function deleteScanFromSupabase(scanId) {
    try {
        const { error } = await supabaseClient
            .from('scan_history')
            .delete()
            .eq('id', scanId);
        if (error) throw error;
        return true;
    } catch (err) {
        console.error('deleteScanFromSupabase error:', err);
        return false;
    }
}

async function clearAllScansFromSupabase() {
    try {
        const userId = currentUser.piUid || currentUser.wallet;
        if (!userId) return false;
        const { error } = await supabaseClient
            .from('scan_history')
            .delete()
            .eq('scanned_by_pi_uid', userId);
        if (error) throw error;
        return true;
    } catch (err) {
        console.error('clearAllScansFromSupabase error:', err);
        return false;
    }
}

async function addScanToHistory(entry) {
    const localEntry = {
        id: 'scan_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
        timestamp: new Date().toISOString(),
        code: entry.code || '',
        eventId: entry.eventId || '',
        eventTitle: entry.eventTitle || 'N/A',
        buyerName: entry.buyerName || 'N/A',
        buyerEmail: entry.buyerEmail || '',
        buyerPhone: entry.buyerPhone || '',
        ticketType: entry.ticketType || 'standard',
        price: entry.price || 0,
        status: entry.status || 'valid',
        scannedBy: currentUser.wallet || currentUser.piUid || 'Anonyme',
        message: entry.message || ''
    };

    scanHistory.unshift(localEntry);
    saveScanHistory();
    updateHistoryBadge();

    try {
        const saved = await saveScanToSupabase(localEntry);
        if (saved && saved.id) {
            const idx = scanHistory.findIndex(h => h.id === localEntry.id);
            if (idx !== -1) {
                scanHistory[idx].id = saved.id;
                saveScanHistory();
            }
        }
    } catch (e) {
        console.warn('Sync scan to Supabase failed:', e);
    }
}

function updateHistoryBadge() {
    const badge = document.getElementById('historyBadge');
    if (badge) {
        const today = new Date().toDateString();
        const todayCount = scanHistory.filter(h => new Date(h.timestamp).toDateString() === today).length;
        badge.textContent = todayCount > 99 ? '99+' : todayCount;
        badge.style.display = todayCount > 0 ? 'flex' : 'none';
    }
}

// ============================================================
// MODAL HISTORIQUE
// ============================================================
function openHistoryModal() {
    document.getElementById('historyModal').classList.add('show');
    document.body.style.overflow = 'hidden';
    renderHistoryTable();
}
function closeHistoryModal() {
    document.getElementById('historyModal').classList.remove('show');
    document.body.style.overflow = '';
}
function setHistoryFilter(filter) {
    currentHistoryFilter = filter;
    document.querySelectorAll('.history-filter-btns button').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === filter);
    });
    renderHistoryTable();
}

function getFilteredHistory() {
    const search = (document.getElementById('historySearchInput')?.value || '').toLowerCase().trim();
    const now = Date.now();
    const oneDayAgo = now - (24 * 60 * 60 * 1000);
    const oneWeekAgo = now - (7 * 24 * 60 * 60 * 1000);

    return scanHistory.filter(h => {
        const ts = new Date(h.timestamp).getTime();
        if (currentHistoryFilter === 'today' && ts < oneDayAgo) return false;
        if (currentHistoryFilter === 'week' && ts < oneWeekAgo) return false;
        if (currentHistoryFilter === 'valid' && h.status !== 'valid') return false;
        if (currentHistoryFilter === 'invalid' && h.status === 'valid') return false;

        if (search) {
            const haystack = [h.code, h.eventTitle, h.buyerName, h.buyerEmail, h.scannedBy].join(' ').toLowerCase();
            if (!haystack.includes(search)) return false;
        }
        return true;
    });
}

function renderHistoryTable() {
    const container = document.getElementById('historyContent');
    if (!container) return;

    const filtered = getFilteredHistory();

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="history-empty">
                <i class="fas fa-inbox"></i>
                <h3>Aucun scan trouvé</h3>
                <p>Scannez un ticket pour le voir apparaître ici.</p>
            </div>`;
        return;
    }

    const statusLabels = {
        valid: { label: 'Valide', class: 'valid', icon: 'fa-check-circle' },
        used: { label: 'Utilisé', class: 'used', icon: 'fa-exclamation-circle' },
        invalid: { label: 'Invalide', class: 'invalid', icon: 'fa-times-circle' },
        expired: { label: 'Expiré', class: 'expired', icon: 'fa-clock' },
        refunded: { label: 'Remboursé', class: 'refunded', icon: 'fa-undo' }
    };

    let rows = filtered.map(h => {
        const date = new Date(h.timestamp);
        const dateStr = date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit' });
        const timeStr = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        const st = statusLabels[h.status] || statusLabels.valid;
        const codeShort = h.code.length > 20 ? h.code.substring(0, 18) + '…' : h.code;
        const buyer = h.buyerName.length > 18 ? h.buyerName.substring(0, 16) + '…' : h.buyerName;
        const event = h.eventTitle.length > 20 ? h.eventTitle.substring(0, 18) + '…' : h.eventTitle;

        return `
            <tr onclick="showDetailModal('${h.id}')">
                <td>
                    <div style="font-weight:600;color:#0B1F5C;">${dateStr}</div>
                    <div style="font-size:0.68rem;color:#8892b0;">${timeStr}</div>
                </td>
                <td style="font-family:monospace;font-size:0.7rem;color:#6b7280;">${escapeHtml(codeShort)}</td>
                <td style="color:#1a1a2e;font-weight:500;">${escapeHtml(event)}</td>
                <td>${escapeHtml(buyer)}</td>
                <td style="text-transform:uppercase;font-size:0.65rem;color:#6b7280;font-weight:600;">${escapeHtml(h.ticketType)}</td>
                <td>
                    <span class="status-badge ${st.class}">
                        <i class="fas ${st.icon}"></i> ${st.label}
                    </span>
                </td>
                <td style="font-size:0.7rem;color:#8892b0;">${escapeHtml(h.scannedBy)}</td>
            </tr>`;
    }).join('');

    container.innerHTML = `
        <div class="history-table-wrapper">
            <table class="history-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Code</th>
                        <th>Événement</th>
                        <th>Acheteur</th>
                        <th>Type</th>
                        <th>Statut</th>
                        <th>Scanné par</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>`;
}

function showDetailModal(scanId) {
    currentScanIdForDeletion = scanId;
    const entry = scanHistory.find(h => h.id === scanId);
    if (!entry) return;

    const date = new Date(entry.timestamp);
    const statusLabels = {
        valid: 'Valide', used: 'Déjà utilisé',
        invalid: 'Invalide', expired: 'Expiré', refunded: 'Remboursé'
    };

    document.getElementById('detailBody').innerHTML = `
        <div class="detail-row"><span class="label">Date & heure</span><span class="value">${date.toLocaleString('fr-FR')}</span></div>
        <div class="detail-row"><span class="label">Code ticket</span><span class="value" style="font-family:monospace;font-size:0.78rem;">${escapeHtml(entry.code)}</span></div>
        <div class="detail-row"><span class="label">Événement</span><span class="value">${escapeHtml(entry.eventTitle)}</span></div>
        <div class="detail-row"><span class="label">Acheteur</span><span class="value">${escapeHtml(entry.buyerName)}</span></div>
        <div class="detail-row"><span class="label">Email</span><span class="value">${escapeHtml(entry.buyerEmail || 'N/A')}</span></div>
        <div class="detail-row"><span class="label">Type</span><span class="value" style="text-transform:uppercase;">${escapeHtml(entry.ticketType)}</span></div>
        <div class="detail-row"><span class="label">Prix</span><span class="value">${Number(entry.price).toFixed(6)} Pi</span></div>
        <div class="detail-row"><span class="label">Statut</span><span class="value">${statusLabels[entry.status] || entry.status}</span></div>
        <div class="detail-row"><span class="label">Scanné par</span><span class="value">${escapeHtml(entry.scannedBy)}</span></div>
        ${entry.message ? `<div class="detail-row"><span class="label">Message</span><span class="value">${escapeHtml(entry.message)}</span></div>` : ''}
    `;
    document.getElementById('detailModal').classList.add('show');
}

function closeDetailModal() {
    document.getElementById('detailModal').classList.remove('show');
    currentScanIdForDeletion = null;
}

async function deleteCurrentScan() {
    if (!currentScanIdForDeletion) return;
    if (!confirm('Supprimer définitivement ce scan ?')) return;

    const idToDelete = currentScanIdForDeletion;
    scanHistory = scanHistory.filter(h => h.id !== idToDelete);
    saveScanHistory();
    updateHistoryBadge();
    renderHistoryTable();
    closeDetailModal();

    if (idToDelete.length > 20) {
        await deleteScanFromSupabase(idToDelete);
    }
    showToast('Supprimé', 'Le scan a été supprimé.', 'success');
}

function exportHistoryCSV() {
    const filtered = getFilteredHistory();
    if (filtered.length === 0) {
        showToast('Export', 'Aucun scan à exporter.', 'info');
        return;
    }
    const rows = [['Date', 'Heure', 'Code', 'Événement', 'Acheteur', 'Email', 'Type', 'Prix (Pi)', 'Statut', 'Scanné par']];
    filtered.forEach(h => {
        const d = new Date(h.timestamp);
        rows.push([
            d.toLocaleDateString('fr-FR'), d.toLocaleTimeString('fr-FR'),
            h.code, h.eventTitle, h.buyerName, h.buyerEmail,
            h.ticketType, Number(h.price).toFixed(6), h.status, h.scannedBy
        ]);
    });
    const csv = rows.map(r => r.map(c => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'betix_scan_history_' + Date.now() + '.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 0);
    showToast('Export réussi', filtered.length + ' scan(s) exporté(s).', 'success');
}

async function clearHistory() {
    if (!confirm('Voulez-vous vraiment vider tout l\'historique des scans ? Cette action supprimera aussi le cloud.')) return;

    scanHistory = [];
    saveScanHistory();
    updateHistoryBadge();
    renderHistoryTable();

    const success = await clearAllScansFromSupabase();
    if (success) {
        showToast('History cleared', 'All scans have been deleted (local + cloud).', 'success');
    } else {
        showToast('Partiel', 'Local history cleared, but cloud update failed.', 'warning');
    }
}

// ============================================================
// SCANNER QR
// ============================================================
function initQrScanner() {
    if (typeof Html5Qrcode === 'undefined') return;
    qrScanner = new Html5Qrcode("qr-reader", {
        verbose: false,
        formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE]
    });
    document.addEventListener('click', () => getAudioCtx(), { once: true });
    document.addEventListener('touchstart', () => getAudioCtx(), { once: true });
}

async function toggleScanner() {
    const btn = document.getElementById('startBtn');
    if (isScanning) { await stopScanner(); return; }
    if (!requireSelectedScanEvent()) return;
    if (!qrScanner) { showToast('Erreur', 'Scanner non disponible', 'error'); return; }

    const config = {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0,
        disableFlip: false
    };

    try {
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Démarrage...';
        btn.disabled = true;
        await qrScanner.start(
            { facingMode: "environment" },
            config,
            onScanSuccess,
            onScanError
        );
        isScanning = true;
        btn.innerHTML = '<i class="fas fa-stop"></i> Stop camera';
        btn.classList.add('stop');
        btn.disabled = false;
        updateScannerStatus(true);
    } catch (err) {
        console.error('❌ Erreur démarrage caméra:', err);
        btn.innerHTML = '<i class="fas fa-play"></i> Start camera';
        btn.classList.remove('stop');
        btn.disabled = false;
        showToast('Camera unavailable', 'Use manual entry', 'error');
    }
}

async function stopScanner() {
    if (!qrScanner || !isScanning) return;
    try {
        await qrScanner.stop();
        isScanning = false;
        const btn = document.getElementById('startBtn');
        btn.innerHTML = '<i class="fas fa-play"></i> Start camera';
        btn.classList.remove('stop');
        updateScannerStatus(false);
    } catch (err) { console.error('Erreur arrêt scanner:', err); }
}

function updateScannerStatus(online) {
    const status = document.getElementById('scannerStatus');
    const text = status.querySelector('span:last-child');
    if (online) { status.classList.remove('offline'); text.textContent = 'Scan actif'; }
    else { status.classList.add('offline'); text.textContent = 'Prêt'; }
}

function onScanSuccess(decodedText) {
    if (isProcessing) return;
    const now = Date.now();
    if (decodedText === lastScannedCode && (now - lastScannedTime) < SCAN_COOLDOWN) return;
    lastScannedCode = decodedText;
    lastScannedTime = now;
    vibrate([50, 30, 50]);
    playScanBeep();
    processTicketCode(decodedText);
}

function onScanError() { /* silencieux */ }

function toggleManualInput() {
    const section = document.getElementById('manualInputSection');
    section.classList.toggle('show');
    if (section.classList.contains('show')) {
        setTimeout(() => document.getElementById('manualCodeInput').focus(), 100);
    }
}

function validateManualCode() {
    const input = document.getElementById('manualCodeInput');
    const code = input.value.trim();
    if (!code) { showToast('Erreur', 'Veuillez saisir un code', 'warning'); return; }
    input.value = '';
    processTicketCode(code);
}

// ============================================================
// OVERLAY D'ANALYSE
// ============================================================
const ANALYSIS_STEPS = [
    { text: 'Analyzing ticket...', icon: 'fa-circle-notch', progress: 20 },
    { text: 'Lecture des données...', icon: 'fa-database', progress: 45 },
    { text: 'Vérification du statut...', icon: 'fa-shield-alt', progress: 70 },
    { text: 'Validation finale...', icon: 'fa-check-double', progress: 95 }
];

let analysisInterval = null;
let currentStepIndex = 0;

function showScanningOverlay() {
    isProcessing = true;
    currentStepIndex = 0;
    const overlay = document.getElementById('scanningOverlay');
    const progressBar = document.getElementById('scanProgressBar');
    const percentEl = document.getElementById('scanPercent');
    const textEl = document.getElementById('analysisText');

    overlay.classList.add('show');
    progressBar.style.width = '0%';
    percentEl.textContent = '0%';

    const updateStep = () => {
        const step = ANALYSIS_STEPS[currentStepIndex];
        textEl.innerHTML = `<i class="fas ${step.icon}"></i><span>${step.text}</span>`;
        progressBar.style.width = step.progress + '%';
        percentEl.textContent = step.progress + '%';
    };
    updateStep();

    analysisInterval = setInterval(() => {
        currentStepIndex++;
        if (currentStepIndex < ANALYSIS_STEPS.length) updateStep();
    }, 500);

    return new Promise(resolve => setTimeout(resolve, 2200));
}

function hideScanningOverlay() {
    if (analysisInterval) { clearInterval(analysisInterval); analysisInterval = null; }
    const overlay = document.getElementById('scanningOverlay');
    const progressBar = document.getElementById('scanProgressBar');
    const percentEl = document.getElementById('scanPercent');
    progressBar.style.width = '100%';
    percentEl.textContent = '100%';
    setTimeout(() => {
        overlay.classList.remove('show');
        isProcessing = false;
    }, 300);
}

// ============================================================
// SONS
// ============================================================
function getAudioCtx() {
    if (!audioCtx) {
        try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

function playTone(freq, duration, delay = 0, volume = 0.15, type = 'sine') {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = type;
        osc.frequency.value = freq;
        const startTime = ctx.currentTime + delay;
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(volume, startTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.05);
    } catch(e) {}
}

function playScanBeep() { playTone(1400, 0.08, 0, 0.06, 'sine'); }
function playSuccessSound() {
    playTone(523.25, 0.15, 0, 0.18, 'sine');
    playTone(659.25, 0.15, 0.12, 0.18, 'sine');
    playTone(783.99, 0.18, 0.24, 0.20, 'sine');
    playTone(1046.50, 0.30, 0.40, 0.22, 'sine');
}
function playErrorSound() {
    playTone(180, 0.18, 0, 0.22, 'square');
    playTone(140, 0.30, 0.22, 0.22, 'square');
}
function playWarningSound() {
    playTone(440, 0.15, 0, 0.15, 'triangle');
    playTone(440, 0.15, 0.20, 0.15, 'triangle');
}
function playExpiredSound() {
    playTone(300, 0.20, 0, 0.15, 'sawtooth');
    playTone(200, 0.35, 0.25, 0.15, 'sawtooth');
}
function playRefundedSound() {
    playTone(660, 0.15, 0, 0.12, 'sine');
    playTone(550, 0.20, 0.18, 0.12, 'sine');
}

// ============================================================
// FLASH + CONFETTIS
// ============================================================
function triggerFlash(color) {
    const overlay = document.getElementById('flashOverlay');
    overlay.classList.remove('green', 'red', 'flash');
    void overlay.offsetWidth;
    overlay.classList.add(color, 'flash');
}

function launchConfetti() {
    const container = document.getElementById('confettiContainer');
    container.innerHTML = '';
    const colors = ['#F5B400', '#10b981', '#0B1F5C', '#D89C00', '#34d399', '#fbbf24'];
    for (let i = 0; i < 40; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = Math.random() * 0.5 + 's';
        piece.style.animationDuration = (2 + Math.random() * 1.5) + 's';
        piece.style.width = (6 + Math.random() * 8) + 'px';
        piece.style.height = (6 + Math.random() * 8) + 'px';
        if (Math.random() > 0.5) piece.style.borderRadius = '50%';
        container.appendChild(piece);
    }
    setTimeout(() => { container.innerHTML = ''; }, 4000);
}

// ============================================================
// TRAITEMENT DU TICKET
// ============================================================
async function processTicketCode(code) {
    if (isProcessing) return;
    const selectedEventId = requireSelectedScanEvent();
    if (!selectedEventId) return;
    const overlayPromise = showScanningOverlay();
    try {
        if (!window.Pi || typeof Pi.authenticate !== 'function') {
            throw new Error('Open the scanner in Pi Browser and sign in to Pi Network.');
        }
        const auth = await Pi.authenticate(['username'], () => {});
        if (!auth || !auth.accessToken || !auth.user) {
            throw new Error('Pi sign-in is required to verify this ticket.');
        }
        const response = await fetch('https://api.betix-app.com/api/tickets/validate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + auth.accessToken },
            body: JSON.stringify({ ticketId: code, qrCode: code, eventId: selectedEventId })
        });
        const result = await response.json().catch(() => ({}));
        await overlayPromise;
        hideScanningOverlay();
        if (response.ok && result.success && result.ticket) {
            const ticket = result.ticket;
            scanStats.total++; scanStats.valid++; saveScanStats(); updateStatsUI();
            await addScanToHistory({ code: ticket.id || code, eventId: ticket.event_id, eventTitle: ticket.event_title || 'N/A', buyerName: ticket.buyer_name || 'N/A', status: 'valid', message: 'Access granted' });
            playSuccessSound(); vibrate([50, 30, 50, 30, 100]); triggerFlash('green'); launchConfetti();
            showResult('valid', '✅ Valid ticket', 'Access granted — Bonne expérience !', {
                'Événement': ticket.event_title || 'N/A', 'Acheteur': ticket.buyer_name || 'N/A', 'N° Ticket': ticket.id || code,
                'Scanné le': new Date().toLocaleString('fr-FR')
            });
            return;
        }
        scanStats.total++; saveScanStats(); updateStatsUI();
        const message = result.code === 'TICKET_ALREADY_USED' ? 'Ticket already used' : (result.message || result.error || 'Ticket validation failed.');
        await addScanToHistory({ code, eventTitle: result.ticket?.event_title || 'N/A', buyerName: result.ticket?.buyer_name || 'N/A', status: response.status === 409 ? 'used' : 'invalid', message });
        playErrorSound(); vibrate([200, 100, 200]); triggerFlash('red');
        showResult(response.status === 409 ? 'used' : 'invalid', response.status === 409 ? 'Ticket already used' : 'Ticket validation failed', message, { 'Code scanné': code });
    } catch (err) {
        console.error('Erreur traitement:', err);
        await overlayPromise; hideScanningOverlay();
        scanStats.total++; saveScanStats(); updateStatsUI();
        await addScanToHistory({ code, eventTitle: 'N/A', buyerName: 'N/A', status: 'invalid', message: err.message || 'Connection error' });
        playErrorSound(); vibrate([200, 100, 200]); triggerFlash('red');
        showResult('invalid', '❌ Connection error', err.message || 'Impossible de vérifier le ticket', { 'Code scanné': code });
    }
}

function showTicketVerification(ticket) {
    const card = document.getElementById('resultCard');
    const banner = document.getElementById('resultBanner');
    const icon = document.getElementById('resultIcon');
    const title = document.getElementById('resultTitle');
    const subtitle = document.getElementById('resultSubtitle');
    const statusEl = document.getElementById('ticketVerificationStatus');
    const grid = document.getElementById('resultInfoGrid');

    if (!card || !statusEl) return;

    banner.className = 'result-banner';
    icon.innerHTML = '<i class="fas fa-qrcode"></i>';
    title.textContent = 'Ticket détecté';
    subtitle.textContent = 'Vérification en cours…';

    statusEl.className = 'ticket-verification-status show';
    statusEl.innerHTML =
        '<span class="verification-spinner"></span>' +
        '<span>Vérification du ticket…</span>' +
        '<span class="verification-buyer">' +
        escapeHtml(ticket.buyer_name || 'Acheteur') +
        '</span>';

    grid.innerHTML =
        '<div class="result-info-row"><span class="label">Acheteur</span><span class="value">' + escapeHtml(ticket.buyer_name || 'N/A') + '</span></div>' +
        '<div class="result-info-row"><span class="label">Événement</span><span class="value">' + escapeHtml(ticket.event_title || 'N/A') + '</span></div>';

    card.classList.add('show');
}

function finishTicketVerification(success, message) {
    const statusEl = document.getElementById('ticketVerificationStatus');
    if (!statusEl) return;

    statusEl.className = 'ticket-verification-status show';
    statusEl.innerHTML = success
        ? '<i class="fas fa-check-circle verification-check"></i><span>' + escapeHtml(message || 'Ticket vérifié') + '</span>'
        : '<i class="fas fa-times-circle verification-error"></i><span>' + escapeHtml(message || 'Vérification échouée') + '</span>';
}

async function handleTicketData(ticket) {
    scanStats.total++;
    saveScanStats();
    const status = (ticket.status || 'Valid').toLowerCase();
    showTicketVerification(ticket);

    if (status === 'used') {
        updateStatsUI();
        await addScanToHistory({
            code: ticket.id, eventId: ticket.event_id,
            eventTitle: ticket.event_title || 'N/A',
            buyerName: ticket.buyer_name || 'N/A',
            buyerEmail: ticket.buyer_email || '',
            buyerPhone: ticket.buyer_phone || '',
            ticketType: ticket.ticket_type || 'standard',
            price: ticket.price || 0,
            status: 'used', message: 'Déjà utilisé'
        });
        playWarningSound();
        vibrate([100, 50, 100, 50, 100]);
        triggerFlash('red');
        showResult('used', '⚠️ Ticket already used', 'Ce ticket a déjà été scanné', {
            'Événement': ticket.event_title || 'N/A',
            'Acheteur': ticket.buyer_name || 'N/A',
            'Type': (ticket.ticket_type || 'standard').toUpperCase(),
            'Utilisé le': ticket.used_at ? new Date(ticket.used_at).toLocaleString('fr-FR') : 'Inconnu'
        });
        return;
    }

    if (status === 'expired') {
        updateStatsUI();
        await addScanToHistory({
            code: ticket.id, eventId: ticket.event_id,
            eventTitle: ticket.event_title || 'N/A',
            buyerName: ticket.buyer_name || 'N/A',
            ticketType: ticket.ticket_type || 'standard',
            price: ticket.price || 0,
            status: 'expired', message: 'Ticket expiré'
        });
        playExpiredSound();
        vibrate([150, 80, 150]);
        triggerFlash('red');
        showResult('expired', '⏰ Ticket expiré', 'Ce ticket a dépassé sa date de validité', {
            'Événement': ticket.event_title || 'N/A',
            'Acheteur': ticket.buyer_name || 'N/A',
            'Date expiration': ticket.expiration_date ? new Date(ticket.expiration_date).toLocaleString('fr-FR') : 'N/A'
        });
        return;
    }

    if (status === 'refunded' || ticket.refunded) {
        updateStatsUI();
        await addScanToHistory({
            code: ticket.id, eventId: ticket.event_id,
            eventTitle: ticket.event_title || 'N/A',
            buyerName: ticket.buyer_name || 'N/A',
            ticketType: ticket.ticket_type || 'standard',
            price: ticket.price || 0,
            status: 'refunded', message: 'Ticket remboursé'
        });
        playRefundedSound();
        vibrate([100, 50, 100]);
        triggerFlash('red');
        showResult('refunded', '↩️ Ticket remboursé', 'Ce ticket a été remboursé', {
            'Événement': ticket.event_title || 'N/A',
            'Acheteur': ticket.buyer_name || 'N/A',
            'Montant': (parseFloat(ticket.price) || 0).toFixed(6) + ' Pi'
        });
        return;
    }

    // Ticket access and status are now decided by the backend, not by browser storage.

    const eventDate = ticket.event_date || ticket.purchase_date;
    if (eventDate) {
        const eventEnd = new Date(eventDate);
        const duration = parseFloat(ticket.duration_value) || 3;
        switch (ticket.duration_unit) {
            case 'hours': eventEnd.setHours(eventEnd.getHours() + duration); break;
            case 'days': eventEnd.setDate(eventEnd.getDate() + duration); break;
            case 'weeks': eventEnd.setDate(eventEnd.getDate() + duration * 7); break;
            default: eventEnd.setHours(eventEnd.getHours() + 3);
        }
        if (Date.now() > eventEnd.getTime() + (24 * 60 * 60 * 1000)) {
            updateStatsUI();
            await addScanToHistory({
                code: ticket.id, eventId: ticket.event_id,
                eventTitle: ticket.event_title || 'N/A',
                buyerName: ticket.buyer_name || 'N/A',
                ticketType: ticket.ticket_type || 'standard',
                price: ticket.price || 0,
                status: 'expired', message: 'Événement terminé'
            });
            playExpiredSound();
            vibrate([150, 80, 150]);
            triggerFlash('red');
            showResult('expired', '⏰ Événement terminé', 'La date est dépassée', {
                'Événement': ticket.event_title || 'N/A',
                'Date': new Date(eventDate).toLocaleString('fr-FR')
            });
            return;
        }
    }

    await markTicketAsUsed(ticket);
}

async function markTicketAsUsed(ticket) {
    throw new Error('La validation doit passer par /api/tickets/validate côté serveur.');
}

// ============================================================
// AFFICHAGE RÉSULTAT
// ============================================================
function showResult(type, title, subtitle, info) {
    finishTicketVerification(type === 'valid', type === 'valid' ? 'Ticket vérifié' : 'Vérification terminée');
    const card = document.getElementById('resultCard');
    const banner = document.getElementById('resultBanner');
    const icon = document.getElementById('resultIcon');

    banner.className = 'result-banner ' + type;
    const icons = {
        valid: 'fa-check-circle',
        invalid: 'fa-times-circle',
        used: 'fa-exclamation-circle',
        expired: 'fa-clock',
        refunded: 'fa-undo'
    };
    icon.innerHTML = '<i class="fas ' + (icons[type] || 'fa-info-circle') + '"></i>';

    document.getElementById('resultTitle').textContent = title;
    document.getElementById('resultSubtitle').textContent = subtitle;

    const grid = document.getElementById('resultInfoGrid');
    grid.innerHTML = '';
    Object.keys(info).forEach(key => {
        grid.innerHTML += '<div class="result-info-row">' +
            '<span class="label">' + escapeHtml(key) + '</span>' +
            '<span class="value">' + escapeHtml(String(info[key])) + '</span>' +
        '</div>';
    });

    card.classList.add('show');
    setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
}

function closeResult() {
    document.getElementById('resultCard').classList.remove('show');
}

async function scanAgain() {
    closeResult();
    if (!isScanning) await toggleScanner();
}

async function goBack() {
    if (isScanning) await stopScanner();
    // Return to the Betix home page in the same application.
    if (typeof window.showPage === 'function') {
        window.showPage('home');
        return;
    }
    window.location.href = '/';
}

// ============================================================
// UTILITAIRES
// ============================================================
function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, m => {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        if (m === '"') return '&quot;';
        if (m === "'") return '&#39;';
        return m;
    });
}

function vibrate(pattern) {
    if (navigator.vibrate) {
        try { navigator.vibrate(pattern); } catch (e) {}
    }
}

let toastTimeout = null;
function showToast(title, message, type = 'success', duration = 3000) {
    const toast = document.getElementById('scanToast');
    const icon = document.getElementById('toastIcon');
    if (!toast) return;

    toast.className = 'scan-toast ' + type;
    toast.style.opacity = '';
    toast.style.visibility = '';

    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    if (icon) icon.className = 'fas ' + (icons[type] || 'fa-info-circle') + ' toast-icon';
    const titleEl = document.getElementById('toastTitle');
    const msgEl = document.getElementById('toastMessage');
    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;

    toast.classList.add('show');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (!toast.classList.contains('show')) {
                toast.style.opacity = '0';
                toast.style.visibility = 'hidden';
            }
        }, 400);
    }, duration);
}

window.addEventListener('beforeunload', async () => {
    if (isScanning && qrScanner) {
        try { await qrScanner.stop(); } catch (e) {}
    }
});

window.clearHistory = clearHistory;
window.closeDetailModal = closeDetailModal;
window.closeHistoryModal = closeHistoryModal;
window.closeResult = closeResult;
window.deleteCurrentScan = deleteCurrentScan;
window.exportHistoryCSV = exportHistoryCSV;
window.goBack = goBack;
window.openHistoryModal = openHistoryModal;
window.scanAgain = scanAgain;
window.setHistoryFilter = setHistoryFilter;
window.showDetailModal = showDetailModal;
window.toggleManualInput = toggleManualInput;
window.toggleScanner = toggleScanner;
window.validateManualCode = validateManualCode;
// These two functions are referenced by inline handlers in the scanner markup.
// They must be exposed because the scanner implementation is wrapped in an IIFE.
window.loadOrganizerEventsForScanner = loadOrganizerEventsForScanner;
window.handleScanEventChange = handleScanEventChange;
window.initBetixEmbeddedScanner = function () {
    const loader = document.getElementById('scanLoader');
    if (loader) {
        loader.classList.add('hidden');
        loader.style.display = 'none';
    }
    if (!qrScanner) initQrScanner();
    updateStatsUI();
    // The page is a SPA view and may be opened after Pi authentication has changed.
    // Refresh the organizer-owned event list on each visit instead of relying on
    // the one-time DOMContentLoaded timer.
    loadOrganizerEventsForScanner(false);
};
})();
</script>

<!-- NOTIFICATIONS PAGE -->
<div id="notificationsPage" class="hidden-page">
    <div class="page-content">
        <h2 style="display:flex; align-items:center; gap:10px;"><i class="fas fa-bell" style="color:#f5a623;"></i> Notifications</h2>
        <p class="events-sub">All your notifications</p>
        <div id="notificationsList" style="margin-top:20px;"></div>
        <button class="btn-back" onclick="showPage('home')">Back</button>
    </div>
</div>

<!-- CHAT -->
<button type="button" class="chat-float-btn" id="chatFloatBtn" aria-label="Betix Support" title="Betix Support"><i class="fas fa-comment-dots" aria-hidden="true"></i><span class="chat-float-label">Chat</span></button>
<div id="chatWidget" class="chat-widget">
    <div class="chat-header"><div><span class="chat-logo">Betix Support</span><span class="chat-status">Online</span></div><button class="chat-close" id="chatCloseBtn"><i class="fas fa-times"></i></button></div>
    <div class="chat-messages" id="chatMessages"></div>
    <div class="chat-input-area"><input type="text" id="chatInput" placeholder="Type your message..." maxlength="500"><button id="chatSendBtn">Send</button></div>
</div>

<!-- HOME PAGE -->
<div id="homePage">

    <section class="hero">
        <div class="hero-slider-container">
            <div class="hero-slider">
                <div class="hero-slides" id="heroSlides"></div>
                <button class="hero-slider-btn prev" id="heroPrev">‹</button>
                <button class="hero-slider-btn next" id="heroNext">›</button>
                <div class="hero-dots" id="heroDots"></div>
            </div>
        </div>
        <div class="hero-divider"></div>
        <div class="hero-content-bottom">
            <div class="hero-text"><h1>The first ticketing platform powered by Pi Network</h1></div>
        </div>
    </section>
    <div class="search-bar"><input type="text" id="searchInput" placeholder="Search event..." /></div>
    <div class="filter-country-wrapper">
        <div class="filter-country-select">
            <label for="countrySelect"><i class="fas fa-globe-africa"></i> Choose Country :</label>
            <select id="countrySelect" onchange="filterByCountry(this.value)"></select>
        </div>
    </div>
    <div class="filters-wrapper"><div class="filters-horizontal" id="filtersContainer"></div></div>
    <div class="events-container">
        <h2 class="events-title" data-betix-i18n="upcomingEvents">Upcoming Events</h2>
        <p class="events-sub" data-betix-i18n="joinCommunity">Join the community and live unique experiences</p>
        <div id="eventsByCategory"></div>
    </div>
</div>

<!-- MY EVENTS PAGE -->
<div id="myeventsPage" class="hidden-page">
    <div class="events-container my-events-container">
        <h2 class="events-title">My Events</h2>
        <p class="events-sub">Events you have created</p>
        <div id="myEventsList" class="my-events-grid"></div>
        <button class="btn-back" onclick="showPage('home')">Back</button>
    </div>
</div>

<!-- CREATE EVENT PAGE -->
<div id="createPage" class="hidden-page">
    <div class="events-container" style="max-width:700px">
        <h2 class="events-title">Create Event</h2>
        <form id="eventForm" class="create-form">
            <div class="form-group">
                <label>Title <span style="font-size:0.7rem; color:#6b7280;">(max 25 characters)</span></label>
                <input type="text" id="eventTitle" placeholder="Ex: Jazz Concert" required maxlength="25">
                <span id="titleCharCounter" class="char-counter">25 characters remaining</span>
            </div>
            <div class="form-group"><label>Category</label>
                <select id="eventCategory">
                    <option>Concert</option><option>Sport</option><option>Conference</option>
                    <option>Training</option><option>Cinema</option><option>Festival</option>
                    <option>Theatre</option><option>Dance</option><option>Exhibition</option>
                    <option>Gala</option><option>Seminar</option><option>Formation</option>
                </select>
            </div>
            <div class="form-group"><label>Country</label><select id="eventCountry"></select></div>
            <div class="form-group"><label>Date & Time</label><input type="datetime-local" id="eventDate" required></div>
            <div class="form-group">
                <label>Duration</label>
                <div class="duration-row-modern">
                    <div class="duration-input-group">
                        <input type="number" id="eventDurationValue" placeholder="1" min="0" step="0.5" value="1" class="duration-number-input">
                    </div>
                    <div class="duration-select-group">
                        <select id="eventDurationUnit" class="duration-unit-select">
                            <option value="hours">Hour</option><option value="days" selected>Day</option>
                            <option value="weeks">Week</option><option value="months">Month</option><option value="years">Year</option>
                        </select>
                    </div>
                </div>
                <p class="duration-help-text"><i class="fas fa-info-circle"></i> Estimated event duration</p>
            </div>
            <div class="form-group">
                <label>Location <span style="font-size:0.7rem; color:#6b7280;">(max 30 characters)</span></label>
                <input type="text" id="eventLocation" placeholder="Ex: Paris, Olympia" required maxlength="30">
                <span id="locationCharCounter" class="char-counter">30 characters remaining</span>
            </div>
            <div class="form-group">
                <label>Description <span style="font-size:0.7rem; color:#6b7280;">(max 150 characters)</span></label>
                <textarea id="eventDescription" rows="6" placeholder="Describe your event..." maxlength="150"></textarea>
                <span id="descCharCounter" class="char-counter">150 characters remaining</span>
            </div>
            <div class="form-group">
                <label>Conditions <span style="font-size:0.7rem; color:#6b7280;">(max 40 characters)</span></label>
                <textarea id="eventConditions" rows="2" placeholder="Ex: Must have active Pi Network wallet..." maxlength="40"></textarea>
                <span id="condCharCounter" class="char-counter">40 characters remaining</span>
            </div>
            <div class="form-group">
                <label>Number of tickets</label>
                <input type="number" id="eventSeats" placeholder="Ex: 100" min="1" value="100" required>
                <p class="ticket-seats-help"><i class="fas fa-info-circle"></i> Total number of tickets available for this event</p>
            </div>
            <div class="form-group">
                <label>Price (Pi)</label>
                <input type="number" id="eventPrice" placeholder="0.0000314 Pi" min="0" step="0.0000001" required>
            </div>
            <div class="form-group">
                <label>Photos (1 image minimum, up to 3)</label>
                <div id="imageUploadContainer" class="image-upload-container">
                    <div class="upload-box-modern" id="uploadBox1">
                        <div class="upload-box-inner" id="uploadInner1">
                            <div class="upload-icon-modern"><i class="fas fa-cloud-upload-alt"></i></div>
                            <p class="upload-text">Drop your image here<br><span>or click to browse</span></p>
                            <div class="upload-progress" id="progress1" style="display:none;">
                                <div class="progress-bar"><div class="progress-fill" id="progressFill1" style="width:0%"></div></div>
                                <span class="progress-text" id="progressText1">0%</span>
                            </div>
                        </div>
                        <input type="file" class="image-input-modern" accept="image/*" data-index="0" id="imageInput0">
                        <div class="preview-modern" id="previewContainer0" style="display:none;">
                            <img id="previewImage0" src="#" alt="Preview">
                            <button type="button" class="remove-image-modern" id="remove0" onclick="removeImageModern(0)"><i class="fas fa-times"></i></button>
                            <div class="preview-badge"><i class="fas fa-check-circle"></i> Compressed</div>
                        </div>
                    </div>
                    <div class="upload-box-modern" id="uploadBox2">
                        <div class="upload-box-inner" id="uploadInner2">
                            <div class="upload-icon-modern"><i class="fas fa-cloud-upload-alt"></i></div>
                            <p class="upload-text">Drop your image here<br><span>or click to browse</span></p>
                            <div class="upload-progress" id="progress2" style="display:none;">
                                <div class="progress-bar"><div class="progress-fill" id="progressFill2" style="width:0%"></div></div>
                                <span class="progress-text" id="progressText2">0%</span>
                            </div>
                        </div>
                        <input type="file" class="image-input-modern" accept="image/*" data-index="1" id="imageInput1">
                        <div class="preview-modern" id="previewContainer1" style="display:none;">
                            <img id="previewImage1" src="#" alt="Preview">
                            <button type="button" class="remove-image-modern" id="remove1" onclick="removeImageModern(1)"><i class="fas fa-times"></i></button>
                            <div class="preview-badge"><i class="fas fa-check-circle"></i> Compressed</div>
                        </div>
                    </div>
                    <div class="upload-box-modern" id="uploadBox3">
                        <div class="upload-box-inner" id="uploadInner3">
                            <div class="upload-icon-modern"><i class="fas fa-cloud-upload-alt"></i></div>
                            <p class="upload-text">Drop your image here<br><span>or click to browse</span></p>
                            <div class="upload-progress" id="progress3" style="display:none;">
                                <div class="progress-bar"><div class="progress-fill" id="progressFill3" style="width:0%"></div></div>
                                <span class="progress-text" id="progressText3">0%</span>
                            </div>
                        </div>
                        <input type="file" class="image-input-modern" accept="image/*" data-index="2" id="imageInput2">
                        <div class="preview-modern" id="previewContainer2" style="display:none;">
                            <img id="previewImage2" src="#" alt="Preview">
                            <button type="button" class="remove-image-modern" id="remove2" onclick="removeImageModern(2)"><i class="fas fa-times"></i></button>
                            <div class="preview-badge"><i class="fas fa-check-circle"></i> Compressed</div>
                        </div>
                    </div>
                </div>
                <p class="upload-help"><i class="fas fa-info-circle"></i> Images automatically compressed to WebP format</p>
            </div>
            <div class="btn-publish-wrapper">
                <button type="submit" class="btn-primary" id="publishEventBtn">
                    <span class="btn-icon"><i class="fas fa-rocket"></i></span>
                    <span class="btn-text">Publish Event</span>
                </button>
            </div>
        </form>
        <button class="btn-back" onclick="showPage('home')">Back</button>
    </div>
</div>

<!-- PUBLISH CONFIRM -->
<div id="publishConfirmPopup" class="publish-confirm">
    <div class="publish-confirm-content publish-confirm-professional">
        <div class="publish-confirm-header">
            <div class="publish-confirm-icon"><i class="fas fa-check-circle"></i></div>
            <h2>Confirm Publication</h2>
            <p class="publish-confirm-sub">Please review all information before publishing your event</p>
            <button class="publish-confirm-close" onclick="closePublishConfirmPopup()"><i class="fas fa-times"></i></button>
        </div>
        <div class="publish-confirm-body">
            <div class="publish-summary">
                <div class="publish-summary-grid">
                    <div class="publish-summary-item"><span class="publish-label">Title</span><span class="publish-value" id="confirmTitle">-</span></div>
                    <div class="publish-summary-item"><span class="publish-label">Category</span><span class="publish-value" id="confirmCategory">-</span></div>
                    <div class="publish-summary-item"><span class="publish-label">Country</span><span class="publish-value" id="confirmCountry">-</span></div>
                    <div class="publish-summary-item"><span class="publish-label">Date & Time</span><span class="publish-value" id="confirmDate">-</span></div>
                    <div class="publish-summary-item"><span class="publish-label">Duration</span><span class="publish-value" id="confirmDuration">-</span></div>
                    <div class="publish-summary-item"><span class="publish-label">Location</span><span class="publish-value" id="confirmLocation">-</span></div>
                    <div class="publish-summary-item"><span class="publish-label">Ticket Types</span><span class="publish-value" id="confirmTicketTypes">-</span></div>
                    <div class="publish-summary-item"><span class="publish-label">Price</span><span class="publish-value" id="confirmPrice">-</span></div>
                    <div class="publish-summary-item"><span class="publish-label">Seats</span><span class="publish-value" id="confirmSeats">-</span></div>
                    <div class="publish-summary-item"><span class="publish-label">Organizer</span><span class="publish-value" id="confirmOrganizer">-</span></div>
                </div>
                <div class="publish-summary-full">
                    <div class="publish-summary-item full"><span class="publish-label">Description</span><span class="publish-value" id="confirmDescription">-</span></div>
                </div>
                <div class="publish-summary-full">
                    <div class="publish-summary-item full"><span class="publish-label">Conditions</span><span class="publish-value" id="confirmConditions">-</span></div>
                </div>
                <div class="publish-summary-full">
                    <div class="publish-summary-item full"><span class="publish-label">Images</span><div class="publish-images-preview" id="confirmImages"></div></div>
                </div>
            </div>
        </div>
        <div class="publish-confirm-footer">
            <button class="publish-btn cancel" onclick="closePublishConfirmPopup()">Cancel</button>
            <button class="publish-btn confirm" id="confirmPublishBtn">Publish Event</button>
        </div>
    </div>
</div>

<!-- TICKETS PAGE -->
<div id="ticketsPage" class="hidden-page">
    <div class="events-container">
        <h2 class="events-title">My Active Tickets</h2>
        <p class="events-sub">Your valid tickets</p>
        <div id="ticketsList"></div>
        <button class="btn-back" onclick="showPage('home')">Back</button>
    </div>
</div>

<!-- HISTORY PAGE -->
<div id="historyPage" class="hidden-page">
    <div class="events-container">
        <h2 class="events-title">Ticket History</h2>
        <p class="events-sub">All your purchased tickets</p>
        <div id="historyList"></div>
        <button class="btn-back" onclick="showPage('home')">Back</button>
    </div>
</div>

<!-- RATINGS PAGE -->
<div id="ratingsPage" class="hidden-page">
    <div class="events-container">
        <h2 class="events-title">My Ratings</h2>
        <p class="events-sub">Events you rated</p>
        <div id="myRatingsList"></div>
        <button class="btn-back" onclick="showPage('home')">Back</button>
    </div>
</div>

<!-- PROFILE PAGE -->
<div id="profilePage" class="hidden-page">
    <div class="page-content profile-page-content">
        <div class="profile-header-card betix-profile-card betix-digital-profile-card">
            <div class="betix-profile-cover-band" aria-hidden="true"></div>
            <div class="profile-identity-row betix-profile-identity-row">
                <div class="profile-header-avatar">
                    <div id="profilePageAvatarPlaceholder" class="profile-avatar-placeholder-large">
                        <span style="font-size: 2.8rem; font-weight: 600;">G</span>
                    </div>
                </div>
                <div class="profile-header-info">
                    <h2 id="profileNameDisplay">Guest</h2>
                    <p class="profile-member-line"><i class="fas fa-calendar-alt"></i> <span data-betix-i18n="memberSince">Member since</span> <span id="memberSince">2026</span></p>
                    <div class="betix-profile-contact-grid">
                        <div id="betixProfileCountryRow" class="betix-profile-contact-item"><i class="fas fa-map-marker-alt"></i><span id="betixProfileCountry">—</span></div>
                    </div>
                    <div class="profile-badges">
                        <span class="profile-badge"><i class="fas fa-star"></i> <span id="profileRatingDisplay">0</span> ratings</span>
                        <span class="profile-badge"><i class="fas fa-trophy"></i> <span id="profileLoyaltyDisplay">0</span> points</span>
                    </div>
                </div>
            </div>
            <div class="betix-bio-editor betix-profile-bio-panel">
                <label for="betixOwnBio" id="betixOwnBioLabel">Bio</label>
                <textarea id="betixOwnBio" maxlength="280" placeholder="Tell people about yourself..."></textarea>
                <div class="betix-bio-editor-footer"><small>280 characters max</small><button type="button" onclick="saveBetixOwnBio()" id="betixSaveBioBtn">Save bio</button></div>
            </div>
            <div class="betix-own-social-stats betix-profile-social-row">
                <button type="button" onclick="showOwnFollowList('followers')"><strong id="ownFollowerCount">0</strong><span data-betix-i18n="followers">Followers</span></button>
                <button type="button" onclick="showOwnFollowList('following')"><strong id="ownFollowingCount">0</strong><span data-betix-i18n="following">Following</span></button>
            </div>
        </div>
        <div class="profile-stats-grid">
            <div class="stat-card clickable" onclick="goToMyEvents()">
                <span class="stat-number" id="myEventsCount">0</span>
                <span class="stat-label"><i class="fas fa-calendar-plus"></i> My Events</span>
                <span class="stat-link">View all →</span>
            </div>
            <div class="stat-card clickable" onclick="goToTickets()">
                <span class="stat-number" id="ticketCount">0</span>
                <span class="stat-label"><i class="fas fa-ticket-alt"></i> My Tickets</span>
                <span class="stat-link">View all →</span>
            </div>
            <div class="stat-card clickable" onclick="goToHistory()">
                <span class="stat-number" id="historyCount">0</span>
                <span class="stat-label"><i class="fas fa-history"></i> History</span>
                <span class="stat-link">View all →</span>
            </div>
            <div class="stat-card clickable" onclick="goToRatings()">
                <span class="stat-number" id="ratedCount">0</span>
                <span class="stat-label"><i class="fas fa-star"></i> Rated</span>
                <span class="stat-link">View all →</span>
            </div>
        </div>
        <section class="betix-own-posts-section">
            <div class="betix-own-posts-heading"><div><h3><i class="fas fa-calendar-star"></i> My publications</h3><p>Events you have published on Betix</p></div></div>
            <div id="profilePublishedEventsList" class="betix-own-posts-grid"><p>Your published events will appear here.</p></div>
        </section>
        <div class="profile-form-section">
            <h3><i class="fas fa-user-edit"></i> Edit Profile</h3>
            <form id="profileForm" class="profile-form">
                <div class="form-row">
                    <div class="form-group">
                        <label>First Name <span style="color:red;">*</span></label>
                        <input type="text" id="profileFirstName" placeholder="John" maxlength="50">
                    </div>
                    <div class="form-group">
                        <label>Last Name <span style="color:red;">*</span></label>
                        <input type="text" id="profileLastName" placeholder="Doe" maxlength="50">
                    </div>
                </div>
                <div class="form-group">
                    <label>Country</label>
                    <select id="profileCountry"><option value="">Select your country</option></select>
                </div>
                <div class="form-group">
                    <label>Address <span style="color:red;">*</span></label>
                    <input type="text" id="profileAddress" placeholder="123 Main St, City" maxlength="100">
                </div>
                <div class="form-group">
                    <label>Email <span style="color:red;">*</span></label>
                    <div class="input-with-verify">
                        <input type="email" id="profileEmail" placeholder="you@example.com" maxlength="100">
                        <button type="button" class="verify-btn" id="verifyEmailBtn"><i class="fas fa-check-circle"></i> Verify</button>
                    </div>
                    <div id="emailVerificationStatus" class="verification-status"></div>
                </div>
                <div class="form-group">
                    <label>Phone Number <span style="color:red;">*</span></label>
                    <div class="input-with-verify">
                        <input type="tel" id="profilePhone" placeholder="+1234567890" maxlength="20">
                        <button type="button" class="verify-btn" id="verifyPhoneBtn"><i class="fas fa-check-circle"></i> Verify</button>
                    </div>
                    <div id="phoneVerificationStatus" class="verification-status"></div>
                </div>
                <div class="profile-form-actions">
                    <button type="button" class="btn-primary" id="saveProfileBtn"><i class="fas fa-save"></i> Save Profile</button>
                    <button type="button" class="btn-secondary" id="editProfileBtn" style="display:none;"><i class="fas fa-pen"></i> Edit</button>
                </div>
                <div id="profileSaveMessage" style="margin-top:12px; font-size:0.9rem;"></div>
            </form>
        </div>
        <div class="profile-actions">
            <button class="btn-primary" id="profileConnectBtnPage"><i class="fas fa-plug"></i> Connect Pi</button>
            <button class="btn-secondary" onclick="showPage('settings')"><i class="fas fa-cog"></i> Settings</button>
        </div>
    </div>
</div>

<!-- PROFILE REVIEW MODAL -->
<div id="profileReviewModal" class="modal">
    <div class="modal-content" style="max-width:500px;">
        <span class="modal-close" id="profileReviewClose">&times;</span>
        <h2 style="margin-bottom:8px;">Review Your Information</h2>
        <p style="color:var(--gray); font-size:0.9rem; margin-bottom:16px;">Please confirm that all details are correct before saving.</p>
        <div id="profileReviewContent" style="background:#f9fafb; border-radius:12px; padding:16px; margin-bottom:16px;"></div>
        <div style="display:flex; gap:12px;">
            <button class="btn-secondary" id="profileReviewEditBtn" style="flex:1;">Edit</button>
            <button class="btn-primary" id="profileReviewConfirmBtn" style="flex:2;"><i class="fas fa-check"></i> Confirm & Save</button>
        </div>
        <div id="profileReviewLoading" style="display:none; text-align:center; margin-top:12px;">
            <i class="fas fa-spinner fa-spin" style="font-size:1.5rem; color:#f5a623;"></i>
            <p style="margin-top:8px;">Saving your information...</p>
        </div>
    </div>
</div>

<!-- SETTINGS PAGE -->
<div id="settingsPage" class="hidden-page">
    <div class="page-content">
        <h2>Settings</h2>
        <div class="settings-group">
            <p><strong>Language</strong></p>
            <select id="settingsLangSelect" class="settings-lang-select" onchange="changeLanguage(this.value)">
                <option value="en">English</option><option value="fr">Français</option><option value="es">Español</option>
                <option value="pt">Português</option><option value="zh">中文</option><option value="id">Indonesian</option>
                <option value="ar">العربية</option><option value="hi">हिन्दी</option><option value="ru">Русский</option>
                <option value="ja">日本語</option><option value="ko">한국어</option><option value="de">Deutsch</option><option value="it">Italiano</option>
            </select>
        </div>
        <div class="settings-group">
            <p><strong>Theme</strong></p>
            <label><input type="checkbox" id="darkModeToggle"> Dark mode</label>
        </div>
        <div class="settings-group">
            <p><strong>Data</strong></p>
            <button id="clearDataBtn" class="btn-danger">Clear my data</button>
        </div>
    </div>
</div>

<!-- ADMIN PAGE -->
<div id="adminPage" class="hidden-page">
    <div class="page-content admin-content">
        <h2>Administration</h2>
        <p class="admin-subtitle">Manage your Betix platform</p>
        <div class="admin-session-timer">
            <span>Session active</span>
            <span id="rtIndicator" class="rt-indicator"><span class="pulse-dot"></span>Real-time active</span>
            <span id="adminSessionTimer">30:00</span>
            <button class="admin-logout-btn" onclick="adminLogout()">Logout</button>
        </div>
        <div class="admin-stats">
            <div class="stat-card"><h3>Events</h3><p id="adminEventCount">0</p></div>
            <div class="stat-card"><h3>Tickets</h3><p id="adminTicketCount">0</p></div>
            <div class="stat-card"><h3>Users</h3><p id="adminUserCount">0</p></div>
        </div>
        <div class="sync-indicator-wrapper">
            <div id="syncStatusIndicator" class="sync-indicator">
                <i class="sync-icon fas fa-cloud"></i>
                <span class="sync-text">Ready</span>
                <span class="sync-dot"></span>
            </div>
            <button class="admin-refresh-btn" id="refreshDataBtn" onclick="forceRefreshData()">
                <i class="fas fa-sync"></i> Refresh Data
            </button>
        </div>
        <div class="admin-tabs">
            <button class="admin-tab active" data-tab="events">Events</button>
            <button class="admin-tab" data-tab="slides">Carousel</button>
            <button class="admin-tab" data-tab="users">Users</button>
            <button class="admin-tab" data-tab="refunds">Refunds</button>
            <button class="admin-tab" data-tab="logs">Logs</button>
            <button class="admin-tab" data-tab="settings">Settings</button>
        </div>
        <div id="adminTabEvents" class="admin-tab-content active">
            <div class="admin-dashboard">
                <h3 style="margin-bottom:12px;color:#1a1a2e;">📊 Overview</h3>
                <div class="admin-kpi-grid">
                    <div class="kpi-card"><div class="kpi-icon" style="background:#10b981;"><i class="fas fa-coins"></i></div><div class="kpi-info"><span class="kpi-value" id="kpiRevenue">0 Pi</span><span class="kpi-label">Total Revenue</span></div></div>
                    <div class="kpi-card"><div class="kpi-icon" style="background:#3b82f6;"><i class="fas fa-ticket-alt"></i></div><div class="kpi-info"><span class="kpi-value" id="kpiTicketsSold">0</span><span class="kpi-label">Tickets Sold</span></div></div>
                    <div class="kpi-card"><div class="kpi-icon" style="background:#f59e0b;"><i class="fas fa-users"></i></div><div class="kpi-info"><span class="kpi-value" id="kpiUniqueBuyers">0</span><span class="kpi-label">Unique Buyers</span></div></div>
                    <div class="kpi-card"><div class="kpi-icon" style="background:#8b5cf6;"><i class="fas fa-calendar-check"></i></div><div class="kpi-info"><span class="kpi-value" id="kpiActiveEvents">0</span><span class="kpi-label">Active Events</span></div></div>
                </div>
                <div class="admin-charts-grid"><div class="chart-card"><h4>Revenue (last 7 days)</h4><canvas id="revenueChart"></canvas></div><div class="chart-card"><h4>Tickets by category</h4><canvas id="categoryChart"></canvas></div></div>
            </div>
            <div class="admin-events-header"><h3 style="margin:0;">📋 Manage Events</h3><div class="admin-events-filters"><input type="text" id="adminEventSearch" placeholder="🔍 Search event..."><select id="adminEventSort"><option value="date_desc">Newest</option><option value="date_asc">Oldest</option><option value="sales_desc">Most sold</option><option value="revenue_desc">Highest revenue</option></select><button class="btn-export" onclick="exportEventsCSV()"><i class="fas fa-file-csv"></i> Export CSV</button></div></div>
            <div class="admin-actions" style="margin-top:10px;"><button class="btn-secondary" onclick="adminDeleteAllEvents()" style="background:#ef4444;color:white;">Delete all</button></div>
            <div id="adminEventsList"></div><div id="adminEventsPagination" class="admin-pagination"></div>
        </div>
        <div id="adminTabSlides" class="admin-tab-content">
            <div class="admin-actions">
                <button class="btn-primary" id="adminAddSlideBtn" style="width:auto; padding:8px 20px;">Add image</button>
            </div>
            <div id="adminSlideFormContainer" style="display:none; margin-top: 16px; padding: 20px; background: #f9fafb; border-radius: 16px;">
                <h3 id="adminSlideFormTitle">Add carousel image</h3>
                <div class="form-group">
                    <label>Image</label>
                    <div class="admin-upload-box" id="adminUploadBox">
                        <span class="upload-icon"><i class="fas fa-image"></i></span>
                        <p>Click to choose image</p>
                        <input type="file" id="adminSlideImageInput" accept="image/*">
                        <img class="preview-image" id="adminSlidePreview" style="display:none;">
                    </div>
                </div>
                <div style="display:flex; gap:12px; margin-top:12px;">
                    <button class="btn-primary" id="adminSaveSlideBtn" style="flex:1;">Save</button>
                    <button class="btn-secondary" id="adminCancelSlideBtn" style="flex:1;">Cancel</button>
                </div>
                <input type="hidden" id="adminEditSlideIndex" value="-1">
            </div>
            <div id="adminSlidesList"></div>
        </div>
        <div id="adminTabUsers" class="admin-tab-content">
            <div class="admin-users-filters" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;"><input type="text" id="adminUserSearch" placeholder="🔍 Search user..." style="flex:1;min-width:200px;padding:8px 12px;border:2px solid #e6e6e6;border-radius:8px;font-size:.85rem;"><button class="btn-export" onclick="exportTicketsCSV()"><i class="fas fa-file-csv"></i> Export Tickets</button><button class="btn-export" onclick="exportUsersCSV()"><i class="fas fa-users"></i> Export Users</button></div>
            <div id="adminUsersList"></div>
        </div>
        <div id="adminTabLogs" class="admin-tab-content">
            <div class="admin-actions" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;"><input type="text" id="adminLogSearch" placeholder="🔍 Search logs..." style="flex:1;min-width:200px;padding:8px 12px;border:2px solid #e6e6e6;border-radius:8px;font-size:.85rem;"><select id="adminLogType" style="padding:8px 12px;border:2px solid #e6e6e6;border-radius:8px;font-size:.85rem;"><option value="all">All types</option><option value="login">Login</option><option value="event">Event</option><option value="ticket">Ticket</option><option value="refund">Refund</option><option value="password">Password</option></select><input type="date" id="adminLogDate" style="padding:8px 12px;border:2px solid #e6e6e6;border-radius:8px;font-size:.85rem;"><button class="btn-secondary" onclick="adminClearLogs()" style="background:#ef4444;color:white;">Clear logs</button></div>
            <div id="adminLogsList"></div>
        </div>
        <div id="adminTabRefunds" class="admin-tab-content">
            <div class="admin-actions" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;"><input type="text" id="adminRefundSearch" placeholder="🔍 Search refunds..." style="flex:1;min-width:200px;padding:8px 12px;border:2px solid #e6e6e6;border-radius:8px;font-size:.85rem;"><select id="adminRefundFilter" style="padding:8px 12px;border:2px solid #e6e6e6;border-radius:8px;font-size:.85rem;"><option value="all">All</option><option value="pending">Pending</option><option value="processed">Processed</option></select><button class="btn-export" onclick="exportRefundsCSV()"><i class="fas fa-file-csv"></i> Export CSV</button></div><div id="adminRefundsList"></div>
        </div>
        <div id="adminTabSettings" class="admin-tab-content">
            <div class="admin-settings">
                <h3>Change Password</h3>
                <div class="form-group">
                    <label>New password</label>
                    <input type="password" id="adminNewPassword" placeholder="Enter new password...">
                </div>
                <div class="form-group">
                    <label>Confirm</label>
                    <input type="password" id="adminConfirmPassword" placeholder="Confirm...">
                </div>
                <button class="btn-primary" onclick="adminChangePassword()" style="width:auto; padding:10px 30px;">Change</button>
                <p id="adminPasswordMessage" style="margin-top:10px; font-size:0.9rem;"></p>
                <hr style="margin: 30px 0; border-color: #e5e7eb;">
                <h3>Information</h3>
                <p><strong>Current password :</strong> <span id="adminCurrentPasswordDisplay">••••••••</span></p>
                <p><strong>Last login :</strong> <span id="adminLastLogin">Never</span></p>
                <p><strong>Login count :</strong> <span id="adminLoginCount">0</span></p>
            </div>
        </div>
        <button class="btn-back" onclick="showPage('home')">Back</button>
    </div>
</div>

<!-- GLOBAL LOADER -->
<div id="globalLoader" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); z-index:99999; justify-content:center; align-items:center; backdrop-filter:blur(4px);">
    <div style="background:white; padding:30px; border-radius:16px; text-align:center; max-width:300px; box-shadow:0 10px 40px rgba(0,0,0,0.2);">
        <i class="fas fa-spinner fa-spin" style="font-size:2.5rem; color:#08143F;"></i>
        <p id="loaderText" style="margin-top:12px; font-weight:500; color:#1f2937; font-size:1rem;">Loading...</p>
    </div>
</div>

<!-- FOOTER -->
<footer class="betix-footer">
    <div class="footer-container">
        <div class="footer-col">
            <div class="footer-logo">Betix</div>
            <p class="footer-slogan">The first decentralized ticketing platform on Pi Network</p>
            <p class="footer-desc">Secure platform to buy and sell event tickets with Pi payment.</p>
        </div>
        <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>
                <li><a href="faq.html">FAQ</a></li>
                <li><a href="whitepaper.html">Whitepaper</a></li>
                <li><a href="privacy.html">Privacy Policy</a></li>
                <li><a href="terms.html">Terms of Service</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h4>Contact</h4>
            <ul>
                <li><a href="mailto:betixservices@gmail.com">betixservices@gmail.com</a></li>
            </ul>
        </div>
    </div>
    <div class="footer-bottom">
        <span>© 2026 Betix. All rights reserved.</span>
        <div class="footer-social">
            <a href="https://x.com/betix_app" target="_blank"><i class="fab fa-twitter"></i></a>
            <a href="https://discord.gg/MqhdmPCH" target="_blank"><i class="fab fa-discord"></i></a>
            <a href="https://whatsapp.com/channel/0029VbDr7DRJ93wNX9Pccb1S" target="_blank"><i class="fab fa-whatsapp"></i></a>
            <a href="https://www.tiktok.com/@betix_app?_r=1&_t=ZS-9BqRiz4qXfY" target="_blank" rel="noopener noreferrer" aria-label="TikTok Betix"><i class="fab fa-tiktok"></i></a>
            <a href="https://www.youtube.com/@Betix-App" target="_blank" rel="noopener noreferrer" aria-label="YouTube Betix"><i class="fab fa-youtube"></i></a>
        </div>
    </div>
</footer>

<!-- MODALS -->
<div id="legalModal" class="modal">
    <div class="modal-content">
        <span class="modal-close" id="legalModalClose"><i class="fas fa-times"></i></span>
        <div id="modalContent"></div>
    </div>
</div>
<div id="eventDetailModal" class="modal event-detail-modal" aria-modal="true" role="dialog" aria-label="Event details">
    <div class="modal-content event-detail-container">
        <div id="eventDetailContent"></div>
    </div>
</div>
<div id="editEventModal" class="modal modal-edit-event">
    <div class="modal-content">
        <span class="modal-close" onclick="closeEditEventModal()"><i class="fas fa-times"></i></span>
        <h2 style="margin-bottom: 8px; color: var(--dark);">Edit Event</h2>
        <p style="color: var(--gray); font-size: 0.9rem; margin-bottom: 16px;">Modify the fields below to update your event</p>
        <div class="form-group">
            <label>Description</label>
            <textarea id="editEventDescription" rows="3" placeholder="Describe your event..."></textarea>
        </div>
        <div class="form-group">
            <label>Location</label>
            <input type="text" id="editEventLocation" placeholder="Ex: Paris, Olympia">
        </div>
        <div class="form-group">
            <label>Conditions</label>
            <textarea id="editEventConditions" rows="3" placeholder="Participation conditions..."></textarea>
        </div>
        <div class="form-group">
            <label>Duration</label>
            <div class="duration-row-modern">
                <div class="duration-input-group">
                    <input type="number" id="editEventDurationValue" placeholder="1" min="0" step="0.5" class="duration-number-input">
                </div>
                <div class="duration-select-group">
                    <select id="editEventDurationUnit" class="duration-unit-select">
                        <option value="hours">Hour</option><option value="days">Day</option>
                        <option value="weeks">Week</option><option value="months">Month</option><option value="years">Year</option>
                    </select>
                </div>
            </div>
        </div>
        <div class="form-group">
            <label>Number of tickets</label>
            <input type="number" id="editEventSeats" placeholder="Ex: 100" min="1">
        </div>
        <div class="modal-actions">
            <button class="btn-secondary-modal" onclick="closeEditEventModal()">Cancel</button>
            <button class="btn-primary" onclick="saveEventEdits()">Save Changes</button>
        </div>
        <button class="btn-back" onclick="closeEditEventModal(); showPage('myevents')" style="margin-top: 12px;">Back to My Events</button>
    </div>
</div>

<!-- QUANTITY POPUP -->
<div id="quantityPopup" class="quantity-popup">
    <div class="quantity-popup-content quantity-popup-professional">
        <div class="quantity-popup-header">
            <span class="quantity-popup-icon"><i class="fas fa-ticket-alt"></i></span>
            <h3>Choose quantity</h3>
            <button type="button" class="quantity-popup-close" onclick="closeQuantityPopup()" aria-label="Close"><i class="fas fa-times"></i></button>
        </div>
        <div class="quantity-popup-body">
            <p class="quantity-event-title" id="quantityEventTitle">Event name</p>
            <div class="quantity-selector-wrapper">
                <button class="qty-btn" onclick="updateQuantity(-1)">−</button>
                <input type="number" id="ticketQuantity" value="1" min="1" max="10">
                <button class="qty-btn" onclick="updateQuantity(1)">+</button>
            </div>
            <div class="quantity-receipt">
                <div class="receipt-row"><span>Subtotal</span><span id="subtotalDisplay">0 Pi</span></div>
                <div class="receipt-row"><span>Service fee (2%)</span><span id="serviceFeeDisplay">0 Pi</span></div>
                <div class="receipt-row total"><span>Total</span><span id="totalPriceDisplay">0 Pi</span></div>
            </div>
            <p class="quantity-max-info" id="maxQuantityInfo">Maximum : 10 ticket(s) available</p>
            <p class="purchase-feedback" id="purchaseFeedback" role="status" aria-live="polite"></p>
        </div>
        <div class="quantity-popup-footer">
            <button type="button" class="btn-secondary-modal" onclick="closeQuantityPopup()">Cancel</button>
            <button type="button" class="btn-primary" id="confirmBuyBtn"><i class="fas fa-lock"></i> Confirm purchase</button>
        </div>
    </div>
</div>

<!-- CONFIRM PURCHASE POPUP -->
<div id="confirmPurchasePopup" class="confirm-purchase-popup" style="display:none;">
    <div class="confirm-purchase-popup-content">
        <div class="confirm-purchase-header">
            <span class="confirm-purchase-icon"><i class="fas fa-shopping-cart"></i></span>
            <h3>Confirm Purchase</h3>
            <button class="confirm-purchase-close" onclick="closeConfirmPurchasePopup()"><i class="fas fa-times"></i></button>
        </div>
        <div class="confirm-purchase-body">
            <p class="confirm-purchase-title" id="confirmPurchaseTitle">Confirm purchase of 1 ticket(s) for "Event"</p>
            <div class="confirm-purchase-receipt">
                <div class="receipt-row"><span>Subtotal</span><span id="confirmSubtotal">0.000300 Pi</span></div>
                <div class="receipt-row"><span>Service Fee (2%)</span><span id="confirmServiceFee">0.000006 Pi</span></div>
                <div class="receipt-row total"><span>Total</span><span id="confirmTotal">0.000306 Pi</span></div>
            </div>
        </div>
        <div class="confirm-purchase-footer">
            <button class="btn-secondary-modal" onclick="closeConfirmPurchasePopup()">Cancel</button>
            <button class="btn-primary" id="confirmPurchaseFinalBtn">Confirm</button>
        </div>
    </div>
</div>

<!-- TRANSACTION PROCESSED POPUP (modifié avec 2 boutons) -->
<div id="transactionProcessedPopup" class="transaction-processed-popup" style="display:none;">
    <div class="transaction-processed-popup-content">
        <div class="transaction-processed-header">
            <span class="transaction-processed-icon"><i class="fas fa-check-circle"></i></span>
            <h3>Transaction processed</h3>
            <button class="transaction-processed-close" onclick="closeTransactionProcessedPopup()"><i class="fas fa-times"></i></button>
        </div>
        <div class="transaction-processed-body">
            <p>This transaction has already been processed.<br>Your tickets are available in "My Tickets".</p>
            <p class="transaction-processed-timer" id="transactionProcessedTimer">Your account will be debited in <span id="timerSeconds">5</span> second(s).</p>
        </div>
        <div class="transaction-processed-footer">
            <button class="btn-secondary-modal" id="transactionProcessedHomeBtn">
                <i class="fas fa-home"></i> Back to Home
            </button>
            <button class="btn-primary" id="transactionProcessedViewTicketsBtn">
                <i class="fas fa-ticket-alt"></i> View My Tickets
            </button>
        </div>
    </div>
</div>

<!-- PAST EVENT POPUP -->
<div id="pastEventPopup" class="past-event-popup" style="display:none;">
    <div class="past-event-popup-content">
        <div class="past-event-header">
            <span class="past-event-icon"><i class="fas fa-calendar-times"></i></span>
            <h3>Event ended</h3>
            <button class="past-event-close" onclick="closePastEventPopup()"><i class="fas fa-times"></i></button>
        </div>
        <div class="past-event-body">
            <p>This event has already taken place and is no longer available for booking.</p>
            <p style="margin-top: 8px; color: #4A5568;">Discover our upcoming events.</p>
        </div>
        <div class="past-event-footer">
            <button class="btn-secondary-modal" onclick="closePastEventPopup()">Close</button>
            <button class="btn-primary" id="viewUpcomingEventsBtn">View upcoming events</button>
        </div>
    </div>
</div>

<!-- SUCCESS POPUP (sans émoji) -->
<div id="successPopup" class="success-popup">
    <div class="success-popup-content">
        <div class="success-popup-header">
            <h3 id="successTitle">Purchase confirmed!</h3>
            <button class="success-popup-close" id="closeSuccessXBtn"><i class="fas fa-times"></i></button>
        </div>
        <div class="success-icon success-icon-blue"><i class="fas fa-check-circle"></i></div>
        <p id="successMessage" class="success-message">Congratulations! Your purchase was successful.</p>
        <p class="success-submessage">Your ticket is available in your personal space. You will also receive a confirmation email.</p>
        <div id="successTicketInfo" class="success-ticket-info success-ticket-blue"></div>
        <div class="success-buttons">
            <button class="btn-secondary success-home-btn" id="successHomeBtn">
                <i class="fas fa-home"></i> Back to Home
            </button>
            <button class="btn-primary success-btn-blue" id="viewTicketBtn">
                <i class="fas fa-eye"></i> View My Ticket
            </button>
        </div>
    </div>
</div>


<!-- CANCEL EVENT MODAL -->
<div id="cancelEventModal" class="modal">
    <div class="modal-content" style="max-width:520px;"><span class="modal-close" onclick="closeCancelEventModal()"><i class="fas fa-times"></i></span><div style="text-align:center;margin-bottom:12px;"><div style="width:60px;height:60px;border-radius:50%;background:#fee2e2;color:#dc2626;display:flex;align-items:center;justify-content:center;margin:0 auto 8px;font-size:1.6rem;"><i class="fas fa-exclamation-triangle"></i></div><h2 style="color:#1a1a2e;font-size:1.2rem;margin:0;">Cancel event</h2><p style="color:#6b7280;font-size:.85rem;margin-top:4px;">This action is <strong>irreversible</strong>. Buyers will be notified and refunds will be recorded.</p></div><div class="form-group"><label>Cancellation reason <span style="color:red;">*</span></label><textarea id="cancelEventReason" rows="3" placeholder="E.g. Technical issue, event postponed..." maxlength="200" style="width:100%;padding:10px;border:2px solid #e6e6e6;border-radius:10px;font-family:inherit;"></textarea><span id="cancelReasonCounter" class="char-counter">200 characters remaining</span></div><div style="background:#fef3c7;border-radius:10px;padding:12px;margin-bottom:14px;font-size:.8rem;color:#92400e;"><i class="fas fa-info-circle"></i> <strong id="cancelEventTicketCount">0</strong> ticket(s) will be refunded, for a total of <strong id="cancelEventRefundAmount">0 Pi</strong>.</div><div class="modal-actions" style="display:flex;gap:10px;"><button class="btn-secondary-modal" style="flex:1;padding:12px;border-radius:40px;border:2px solid #e6e6e6;background:transparent;font-weight:600;cursor:pointer;" onclick="closeCancelEventModal()">Cancel</button><button id="confirmCancelEventBtn" style="flex:2;padding:12px;border-radius:40px;border:none;background:#dc2626;color:white;font-weight:700;cursor:pointer;" onclick="confirmCancelEvent()"><i class="fas fa-ban"></i> Confirm cancellation</button></div></div>
</div>

<!-- PURCHASE CONFIRMATION TOAST -->
<div id="purchaseConfirmation" class="purchase-confirmation">
    <div class="pc-content">
        <div class="pc-icon">
            <i class="fas fa-check"></i>
        </div>
        <div class="pc-body">
            <h3 class="pc-title" id="pcTitle">Ticket acheté !</h3>
            <p class="pc-message" id="pcMessage">Your ticket for the event is confirmed.</p>
            <div class="pc-buttons">
                <button class="pc-btn pc-btn-primary" onclick="pcGoToTickets()">
                    <i class="fas fa-ticket-alt"></i> Voir mon ticket
                </button>
                <button class="pc-btn pc-btn-secondary" onclick="pcGoToHome()">
                    <i class="fas fa-home"></i> Accueil
                </button>
            </div>
        </div>
        <button class="pc-close" onclick="closePurchaseConfirmation()" aria-label="Fermer">
            <i class="fas fa-times"></i>
        </button>
    </div>
    <div class="pc-progress" id="pcProgress"></div>
</div>

<div id="paymentPendingModal" style="display: none;"></div>

<!-- 📢 MODAL DE PARTAGE DE PUBLICATION -->
<div id="sharePostModal" class="modal">
    <div class="modal-content" style="max-width:560px;">
        <span class="modal-close" onclick="closeSharePostModal()"><i class="fas fa-times"></i></span>
        <h2 style="margin-bottom:8px;">Share a post</h2>
        <p style="color:var(--gray); font-size:0.9rem; margin-bottom:16px;">Share an event with your audience and let them buy directly.</p>

        <div class="form-group">
            <label>Choose an event</label>
            <select id="sharePostEventSelect">
                <option value="">-- Select an event --</option>
            </select>
        </div>

        <div class="form-group">
            <label>Custom message (optional)</label>
            <textarea id="sharePostMessage" rows="3" maxlength="200" placeholder="E.g. Join us at my concert, limited seats!"></textarea>
            <span id="sharePostCharCounter" class="char-counter">200 characters remaining</span>
        </div>

        <div id="sharePostPreview" style="display:none; margin-top:12px; padding:12px; background:#f8fafc; border-radius:12px;"></div>

        <div class="modal-actions" style="display:flex; gap:10px; margin-top:16px;">
            <button class="btn-secondary-modal" onclick="closeSharePostModal()" style="flex:1; padding:12px; border-radius:40px; border:2px solid #e6e6e6; background:transparent; font-weight:600; cursor:pointer;">Cancel</button>
            <button class="btn-primary" id="publishShareBtn" onclick="publishSharePost()" style="flex:2;">
                <i class="fas fa-share-alt"></i> Publish
            </button>
        </div>
    </div>
</div>

</div>

<script>
    window.BETIX_CONFIG = { backendURL: "https://api.betix-app.com" };
</script>
<script src="script.js?v=betix-auth-repair-20270101-2252"></script>
</body>
</html>
