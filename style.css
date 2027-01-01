/* ============================================================
   STYLES COMPLETS POUR BETIX (AVEC SECTIONS PAR CATÉGORIE)
   ============================================================ */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    max-width: 100%;
}

html {
    overflow-x: hidden;
    max-width: 100%;
    scroll-behavior: smooth;
    scroll-padding-top: 70px;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    background-color: #f5f7fa;
    color: #1e1e1e;
    line-height: 1.5;
    transition: background-color 0.3s, color 0.3s;
    overflow-x: hidden;
    max-width: 100vw;
    padding-bottom: 80px;
    padding-top: 65px;
}

:root {
    --primary: #0B1F5C;
    --primary-light: #1a2a4a;
    --accent: #F5B400;
    --success: #10b981;
    --warning: #f59e0b;
    --danger: #ef4444;
    --dark: #1e1e1e;
    --light: #f9fafb;
    --gray: #6b7280;
    --gray-light: #e6e6e6;
    --card-shadow: 0 4px 20px rgba(0,0,0,0.06);
    --card-hover-shadow: 0 12px 40px -8px rgba(0,0,0,0.12);
    --radius-lg: 20px;
    --radius-md: 14px;
    --radius-sm: 10px;
    --notif-purchase: #3b82f6;
    --notif-event: #f59e0b;
    --notif-info: #10b981;
    --notif-warning: #ef4444;
    --notif-success: #10b981;
}

/* ============================================================
   HEADER FIXE
   ============================================================ */
.header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    padding: 0.4rem 4%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 4px 20px rgba(11,31,92,0.3);
    z-index: 99999;
    border-bottom: 2px solid rgba(255,255,255,0.15);
    gap: 8px;
    flex-wrap: wrap;
    height: 60px;
    min-height: 60px;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
}
.header-left {
    display: flex;
    align-items: center;
    gap: 10px;
}
.logo {
    font-size: 1.6rem;
    font-weight: bold;
    cursor: pointer;
    color: white;
    padding: 2px 0;
    display: flex;
    align-items: center;
    gap: 8px;
    text-shadow: 0 2px 10px rgba(0,0,0,0.2);
}
.logo .logo-img {
    height: 40px;
    width: auto;
    border-radius: 8px;
    filter: brightness(0) invert(1);
}
.logo .logo-text {
    font-size: 1.6rem;
}
@media (max-width: 480px) {
    .logo { font-size: 1.2rem; gap: 6px; }
    .logo .logo-img { height: 32px; }
    .logo .logo-text { font-size: 1.2rem; }
}
.back-btn {
    background: rgba(255,255,255,0.15);
    border: none;
    cursor: pointer;
    color: white;
    padding: 4px 12px;
    border-radius: 30px;
    transition: all 0.25s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    z-index: 99999;
    position: relative;
    pointer-events: auto !important;
    min-width: 60px;
    height: 36px;
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,0.1);
    font-weight: 500;
}
.back-btn:hover {
    background: rgba(255,255,255,0.3);
    transform: scale(1.05);
    box-shadow: 0 4px 20px rgba(0,0,0,0.25);
}
.back-btn:active { transform: scale(0.95); }
.back-btn svg {
    width: 16px;
    height: 16px;
    stroke: white;
    flex-shrink: 0;
}
.back-btn .back-btn-label {
    font-size: 0.7rem;
    font-weight: 600;
    color: white;
    white-space: nowrap;
    letter-spacing: 0.3px;
}
.back-btn.hidden { display: none !important; }
.back-btn:not(.hidden) { display: flex !important; }

/* ============================================================
   LOADER PREMIUM — Cercle rotatif + dots animés
   ============================================================ */
.loader-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at 50% 40%, #f8fafc 0%, #eef2f7 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 999999;
    transition: opacity 0.6s ease;
}
body.dark-mode .loader-container {
    background: radial-gradient(circle at 50% 40%, #1a2a4a 0%, #0a0f1e 100%);
}
.loader-container.hidden {
    opacity: 0;
    pointer-events: none;
}
.loader-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 32px;
}
.betix-spinner {
    position: relative;
    width: 90px;
    height: 90px;
}
.betix-spinner-svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
    animation: spinnerRotate 1.8s linear infinite;
}
.betix-spinner-svg .spinner-track {
    fill: none;
    stroke: rgba(11, 31, 92, 0.08);
    stroke-width: 5;
}
body.dark-mode .betix-spinner-svg .spinner-track {
    stroke: rgba(255, 255, 255, 0.08);
}
.betix-spinner-svg .spinner-arc {
    fill: none;
    stroke: url(#betix-gradient);
    stroke-width: 5;
    stroke-linecap: round;
    stroke-dasharray: 60 220;
    stroke-dashoffset: 0;
    animation: spinnerDash 1.6s ease-in-out infinite;
}
.betix-spinner-dot {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #F5B400;
    box-shadow: 0 0 20px rgba(245, 180, 0, 0.6);
    animation: dotPulse 1.4s ease-in-out infinite;
}
.loader-brand {
    display: flex;
    align-items: baseline;
    gap: 4px;
    font-size: 1.4rem;
    font-weight: 700;
    letter-spacing: 1px;
    color: #0B1F5C;
    font-family: 'Poppins', sans-serif;
}
body.dark-mode .loader-brand {
    color: #ffffff;
}
.loader-brand-text {
    animation: brandFade 1.8s ease-in-out infinite;
}
.loader-brand-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #F5B400;
    display: inline-block;
    animation: dotBounce 1.4s ease-in-out infinite;
}
.loader-brand-dot:nth-child(2) { animation-delay: 0s; }
.loader-brand-dot:nth-child(3) { animation-delay: 0.2s; }
.loader-brand-dot:nth-child(4) { animation-delay: 0.4s; }
@keyframes spinnerRotate {
    to { transform: rotate(270deg); }
}
@keyframes spinnerDash {
    0%   { stroke-dasharray: 20 240; stroke-dashoffset: 0; }
    50%  { stroke-dasharray: 180 80; stroke-dashoffset: -40; }
    100% { stroke-dasharray: 20 240; stroke-dashoffset: -260; }
}
@keyframes dotPulse {
    0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    50%      { transform: translate(-50%, -50%) scale(1.35); opacity: 0.65; }
}
@keyframes brandFade {
    0%, 100% { opacity: 1; }
    50%      { opacity: 0.6; }
}
@keyframes dotBounce {
    0%, 100% { transform: translateY(0); opacity: 0.5; }
    50%      { transform: translateY(-4px); opacity: 1; }
}

/* ============================================================
   COMPTEURS DE CARACTÈRES
   ============================================================ */
.char-counter {
    font-size: 0.7rem;
    color: #6b7280;
    display: block;
    margin-top: 2px;
    text-align: right;
    transition: color 0.3s ease;
}
.char-counter.warning { color: #6b7280; }
.char-counter.good { color: #6b7280; }

/* ============================================================
   SIDEBAR
   ============================================================ */
.sidebar-header {
    padding: 1.5rem;
    text-align: center;
    border-bottom: 1px solid #e6e6e6;
    flex-shrink: 0;
    position: relative;
}
.settings-lang-select {
    width: 100%;
    padding: 10px 14px;
    border: 2px solid #e6e6e6;
    border-radius: 10px;
    font-size: 0.9rem;
    background: white;
    color: var(--dark);
    cursor: pointer;
    transition: border-color 0.2s, box-shadow 0.2s;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    padding-right: 36px;
}
.settings-lang-select:focus {
    outline: none;
    border-color: #F5B400;
    box-shadow: 0 0 0 4px rgba(245,180,0,0.1);
}
.settings-group {
    margin-bottom: 20px;
    padding: 16px;
    background: #f8fafc;
    border-radius: 12px;
    border: 1px solid #e6e6e6;
}
.settings-group p { font-weight: 600; margin-bottom: 8px; color: var(--dark); }
.settings-group label {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.9rem;
    color: var(--dark);
    cursor: pointer;
}
.settings-group input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: #0B1F5C;
    cursor: pointer;
}

/* ============================================================
   BOTTOM NAVIGATION
   ============================================================ */
.bottom-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: #ffffff;
    border-top: 1px solid rgba(0,0,0,0.06);
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 8px 0 env(safe-area-inset-bottom,8px) 0;
    z-index: 9999;
    box-shadow: 0 -4px 20px rgba(0,0,0,0.06);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    background: rgba(255,255,255,0.95);
}
.bottom-nav .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px 16px;
    border-radius: 12px;
    transition: all 0.3s ease;
    min-width: 60px;
    position: relative;
    color: #8892b0;
}
.bottom-nav .nav-item i { font-size: 1.5rem; transition: all 0.3s ease; display: block !important; }
.bottom-nav .nav-item span { font-size: 0.6rem; font-weight: 500; margin-top: 2px; transition: all 0.3s ease; }
.bottom-nav .nav-item.active { color: #0B1F5C; }
.bottom-nav .nav-item.active i { transform: translateY(-2px); color: #0B1F5C; }
.bottom-nav .nav-item.active span { color: #0B1F5C; font-weight: 600; }
.bottom-nav .nav-item:hover { color: #0B1F5C; }
.bottom-nav .nav-item:hover i { transform: translateY(-2px) scale(1.05); }

/* ============================================================
   SIDEBAR (suite)
   ============================================================ */
.sidebar {
    position: fixed;
    top: 0;
    right: -320px;
    width: 300px;
    height: 100%;
    background: white;
    box-shadow: -2px 0 10px rgba(0,0,0,0.1);
    z-index: 99999;
    transition: right 0.3s ease;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
}
.sidebar.open { right: 0; }
.overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.5);
    z-index: 99998;
    display: none;
}
.overlay.active { display: block; }

.close-sidebar {
    position: absolute;
    top: 1rem;
    left: 1rem;
    background: none;
    border: none;
    font-size: 1.3rem;
    cursor: pointer;
    color: var(--gray);
    transition: color 0.2s;
}
.close-sidebar:hover { color: var(--dark); }

.sidebar-notif-icon-top {
    position: absolute;
    top: 12px;
    right: 16px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(11,31,92,0.1);
    border: 2px solid #e6e6e6;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    color: var(--dark);
    transition: all 0.3s ease;
    z-index: 5;
}
.sidebar-notif-icon-top:hover {
    background: rgba(11,31,92,0.15);
    border-color: #F5B400;
    transform: scale(1.05);
}
.sidebar-notif-icon-top .sidebar-notif-badge {
    position: absolute;
    top: -4px;
    right: -4px;
    background: #ef4444;
    color: white;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    font-size: 0.55rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    border: 2px solid white;
    box-shadow: 0 2px 8px rgba(239,68,68,0.3);
}
.sidebar-notif-icon-top .sidebar-notif-badge.hidden { display: none; }

.sidebar-avatar-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 0.5rem;
}
.sidebar-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: white;
    font-weight: bold;
    font-size: 2rem;
    box-shadow: 0 4px 15px rgba(11,31,92,0.3);
    overflow: hidden;
    position: relative;
    flex-shrink: 0;
}
.sidebar-header h3 { font-size: 1.1rem; color: var(--dark); margin-top: 4px; }
.sidebar-header p { font-size: 0.8rem; color: var(--gray); margin-bottom: 8px; }

.wallet-sidebar-btn {
    background: linear-gradient(135deg, #F5B400, #D89C00);
    color: #1a1a2e;
    border: none;
    padding: 8px 20px;
    border-radius: 25px;
    cursor: pointer;
    font-weight: 600;
    transition: opacity 0.2s;
    font-size: 0.85rem;
    margin-top: 4px;
    position: relative;
}
.wallet-sidebar-btn:hover { opacity: 0.85; }
.wallet-sidebar-btn.disconnect {
    background: #dc2626 !important;
    color: white !important;
}
.wallet-sidebar-btn.disconnect:hover {
    background: #b91c1c !important;
}

.sidebar-nav {
    display: flex;
    flex-direction: column;
    padding: 0.5rem 1rem 0.5rem 1rem;
    flex: 1;
    overflow-y: auto;
}
.sidebar-item {
    background: none;
    border: none;
    padding: 0.8rem 1rem;
    text-align: left;
    font-size: 0.95rem;
    cursor: pointer;
    border-radius: 10px;
    margin-bottom: 0.15rem;
    transition: all 0.2s ease;
    font-weight: 500;
    color: #1f2937;
    display: flex;
    align-items: center;
    gap: 12px;
}
.sidebar-item i {
    font-size: 1.1rem;
    width: 22px;
    text-align: center;
    color: #0B1F5C;
    transition: color 0.2s;
}
.sidebar-item#adminMenuItem i { color: #ffffff !important; }
.sidebar-notif-icon-top i { color: #0B1F5C; }
.close-sidebar i { color: #0B1F5C; }
.sidebar-item:hover {
    background: #0B1F5C;
    color: white;
    transform: translateX(4px);
}
.sidebar-item:hover i { color: white; }
.sidebar-item#scanMenuItem {
    background: #0B1F5C !important;
    color: white !important;
    border-radius: 8px !important;
}
.sidebar-item#scanMenuItem i { color: white !important; }
.sidebar-item#scanMenuItem:hover { background: #0a1a4f !important; transform: translateX(4px) !important; }

.sidebar-social {
    padding: 1rem 1.5rem 1.5rem 1.5rem;
    border-top: 1px solid #e6e6e6;
    margin-top: auto;
    flex-shrink: 0;
    background: #f9fafb;
}
.sidebar-social-title {
    font-size: 0.7rem;
    color: var(--gray);
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin-bottom: 0.8rem;
    text-align: center;
    font-weight: 600;
}
.sidebar-social-icons {
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
}
.social-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: white;
    color: var(--gray);
    transition: all 0.3s ease;
    border: 1px solid #e6e6e6;
    text-decoration: none;
    font-size: 1rem;
}
.social-link:hover {
    background: #0B1F5C;
    color: white;
    border-color: transparent;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(11,31,92,0.3);
}

/* ============================================================
   HERO – SLIDER RÉDUIT
   ============================================================ */
.hero {
    width: 100%;
    background: #ffffff;
    color: #1f2937;
    overflow: hidden;
}
.hero-slider-container {
    width: 100%;
    height: 160px;
    overflow: hidden;
    position: relative;
    background: #0F172A;
}
.hero-slider-container::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: rgba(255,255,255,0.25);
    z-index: 3;
}
.hero-slider {
    position: relative;
    width: 100%;
    height: 100%;
}
.hero-slides {
    display: flex;
    width: 100%;
    height: 100%;
    transition: transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94);
}
.hero-slide {
    flex: 0 0 100%;
    height: 100%;
    position: relative;
    overflow: hidden;
}
.hero-slide-bg {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    transform: scale(1.05);
    transition: transform 8s ease;
}
.hero-slide.active .hero-slide-bg { transform: scale(1); }
.hero-slide-bg::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(15,23,42,0.6) 0%, rgba(11,31,92,0.5) 50%, rgba(26,115,232,0.3) 100%);
}
.hero-slide-content { display: none !important; }
.hero-slider-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(255,255,255,0.15);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,0.2);
    color: white;
    font-size: 1rem;
    cursor: pointer;
    z-index: 5;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 300;
}
.hero-slider-btn:hover {
    background: rgba(255,255,255,0.3);
    transform: translateY(-50%) scale(1.05);
}
.hero-slider-btn.prev { left: 10px; }
.hero-slider-btn.next { right: 10px; }

.hero-dots {
    position: absolute;
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 6px;
    z-index: 5;
}
.hero-dots .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: rgba(255,255,255,0.35);
    cursor: pointer;
    transition: all 0.3s ease;
    border: none;
    padding: 0;
}
.hero-dots .dot.active {
    background: #F5B400;
    width: 18px;
    border-radius: 4px;
}
.hero-dots .dot:hover { background: rgba(255,255,255,0.7); }

.hero-divider {
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, #0B1F5C, #F5B400, #1a2a4a);
    box-shadow: 0 0 20px rgba(245,180,0,0.3);
    position: relative;
    z-index: 2;
}
.hero-divider::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
    animation: shimmer 3s infinite;
}
@keyframes shimmer {
    0% { left: -100%; }
    100% { left: 100%; }
}
.hero-content-bottom {
    padding: 0.8rem 2rem 0.4rem 2rem;
    text-align: center;
    background: #ffffff;
}
.hero-text h1 {
    font-size: 1.2rem;
    font-weight: 700;
    margin-bottom: 0.2rem;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
    color: #1f2937;
}
.hero-text p { display: none; }

/* ============================================================
   SEARCH & FILTERS – marges réduites
   ============================================================ */
.search-bar { padding: 0.4rem 5% 0.2rem; }
.search-bar input {
    width: 100%;
    padding: 0.6rem 1.2rem;
    border: 2px solid #e6e6e6;
    border-radius: 40px;
    background: white;
    font-size: 0.9rem;
    transition: border-color 0.2s;
}
.search-bar input:focus { outline: none; border-color: #F5B400; }

.filter-country-wrapper { padding: 0.2rem 5% 0.2rem; }
.filter-country-select {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    background: #f8fafc;
    padding: 4px 12px;
    border-radius: 12px;
    border: 1px solid #e6e6e6;
}
.filter-country-select label {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--dark);
    display: flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
}
.filter-country-select label i { color: #F5B400; }
.filter-country-select select {
    flex: 1;
    min-width: 140px;
    padding: 4px 10px;
    border: 2px solid #e6e6e6;
    border-radius: 10px;
    font-size: 0.75rem;
    background: white;
    color: var(--dark);
    cursor: pointer;
    transition: border 0.2s;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    padding-right: 36px;
}
.filter-country-select select:focus {
    outline: none;
    border-color: #F5B400;
    box-shadow: 0 0 0 4px rgba(245,180,0,0.1);
}

/* ============================================================
   FILTRES CATÉGORIES – Texte bleu, fond blanc, bordure bleue
   Actif : fond jaune
   ============================================================ */
.filters-wrapper { padding: 0.2rem 5% 0.4rem; }
.filters-horizontal {
    display: flex;
    gap: 0.6rem;
    overflow-x: auto;
    padding-bottom: 0.3rem;
    scrollbar-width: none;
}
.filters-horizontal::-webkit-scrollbar { display: none; }
.filter-chip {
    flex: 0 0 auto;
    background: #ffffff !important;
    color: #0B1F5C !important;
    border: 2px solid #0B1F5C !important;
    padding: 0.4rem 1rem !important;
    border-radius: 40px !important;
    font-size: 0.8rem !important;
    font-weight: 600 !important;
    cursor: pointer;
    transition: all 0.2s ease !important;
}
.filter-chip:hover {
    background: #f0f4ff !important;
    transform: translateY(-2px);
}
.filter-chip.active {
    background: #F5B400 !important;
    color: #0B1F5C !important;
    border-color: #F5B400 !important;
    box-shadow: 0 2px 8px rgba(245,180,0,0.3);
}

/* ============================================================
   EVENTS GRID
   ============================================================ */
.events-container {
    padding: 0.4rem 5% 2rem;
    overflow: hidden;
}
.events-title {
    font-size: 1.4rem;
    margin-bottom: 0.3rem;
    background: linear-gradient(135deg, #0B1F5C, #F5B400);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}
.events-sub {
    color: var(--gray);
    margin-bottom: 1rem;
    font-size: 0.85rem;
}
.category-section { margin-bottom: 1.5rem; overflow: hidden; }
.category-header {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.4rem;
    padding-bottom: 0.3rem;
    border-bottom: 3px solid #F5B400;
    display: inline-block;
}
.events-grid-centered {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.2rem;
    max-width: 1400px;
    margin: 0 auto;
    overflow: hidden;
}
@media (min-width: 1200px) { .events-grid-centered { grid-template-columns: repeat(3,1fr); gap: 1.5rem; } }
@media (min-width: 768px) and (max-width: 1199px) { .events-grid-centered { grid-template-columns: repeat(2,1fr); gap: 1.2rem; } }
@media (max-width: 767px) { .events-grid-centered { grid-template-columns: 1fr; gap: 1rem; } }

/* ============================================================
   CARTE ÉVÉNEMENT – STYLE PROFESSIONNEL AVEC CARROUSEL
   ============================================================ */
.event-card-classic {
    background: #ffffff;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 4px 16px rgba(0,0,0,0.06);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border: 1px solid rgba(0,0,0,0.04);
    cursor: pointer;
    display: flex;
    flex-direction: column;
    padding: 0;
    position: relative;
    max-width: 100%;
}
.event-card-classic:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0,0,0,0.10);
}
.event-card-classic .poster-wrapper-classic {
    position: relative;
    width: 100%;
    overflow: hidden;
    background: #f3f4f6;
    aspect-ratio: 16 / 9;
    min-height: 0;
    max-height: none;
}
.event-card-classic .category-badge-classic {
    position: absolute;
    top: 10px;
    left: 10px;
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: #fff;
    padding: 2px 10px;
    border-radius: 20px;
    font-size: 0.5rem;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    z-index: 10;
    box-shadow: 0 2px 12px rgba(0,0,0,0.2);
    backdrop-filter: blur(4px);
}
.event-card-classic .card-content-classic {
    padding: 10px 12px 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 1;
}
.event-title-large {
    font-size: 1.1rem !important;
    font-weight: 700;
    color: #1a1a2e;
    line-height: 1.3;
    margin-bottom: 2px;
}
.event-description-full {
    font-size: 0.85rem;
    color: #4b5563;
    line-height: 1.5;
    margin: 2px 0;
    display: -webkit-box;
    -webkit-line-clamp: 5;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 3.5rem;
}
.event-info-box {
    background: #f3f4f6;
    border-radius: 8px;
    padding: 6px 10px;
    margin: 2px 0 4px;
    border: 1px solid #e6e6e6;
    display: flex;
    flex-direction: column;
    gap: 2px;
}
.event-location-line,
.event-datetime-line {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.7rem;
    color: #1f2937;
    flex-wrap: wrap;
    justify-content: flex-start;
}
.event-location-line i,
.event-datetime-line i {
    color: #F5B400 !important;
    width: 14px;
    text-align: center;
    font-size: 0.65rem;
}
.event-meta-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 4px;
    margin: 2px 0;
    flex-wrap: wrap;
}
.event-rating-classic {
    font-size: 0.65rem;
    color: #6b7280;
    display: flex;
    align-items: center;
    gap: 4px;
}
.event-rating-classic .stars { color: #F5B400; letter-spacing: 0.5px; }
.event-tickets-price-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 4px 0 6px;
    flex-wrap: wrap;
    gap: 4px;
}
.event-tickets-label {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 0.8rem !important;
    color: #1f2937;
    font-weight: 500;
}
.event-tickets-label .tickets-label-badge {
    background: #ef4444 !important;
    color: #ffffff !important;
    padding: 2px 10px !important;
    border-radius: 12px;
    font-weight: 700;
    font-size: 0.7rem !important;
    letter-spacing: 0.3px;
    box-shadow: 0 2px 8px rgba(239,68,68,0.2);
}
.event-price-right {
    display: inline-flex;
    align-items: baseline;
    gap: 3px;
    flex-wrap: wrap;
}
.price-label-badge {
    background: #0B1F5C;
    color: #ffffff;
    padding: 2px 10px !important;
    border-radius: 12px;
    font-weight: 700;
    font-size: 0.7rem !important;
    letter-spacing: 0.3px;
    display: inline-block;
    box-shadow: 0 2px 8px rgba(11,31,92,0.2);
}
.price-amount-green {
    color: #10b981;
    font-weight: 800;
    font-size: 1.1rem !important;
    line-height: 1.2;
}
.price-currency-gray {
    color: #6b7280;
    font-weight: 700;
    font-size: 1.1rem !important;
}
.buy-btn-classic {
    width: 100%;
    padding: 8px 12px;
    border: none;
    border-radius: 8px;
    font-weight: 700;
    font-size: 0.8rem;
    cursor: pointer;
    transition: all 0.3s ease;
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: #fff;
    margin-top: 4px;
    text-align: center;
    letter-spacing: 0.3px;
    box-shadow: 0 4px 16px rgba(11,31,92,0.15);
}
.buy-btn-classic:hover {
    opacity: 0.95;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(11,31,92,0.25);
}
.buy-btn-classic:active { transform: scale(0.97); }
.event-organizer-classic {
    text-align: left;
    font-size: 0.65rem;
    color: #1a1a2e;
    margin-top: 4px;
    padding-top: 4px;
    border-top: 1px solid #f0f0f0;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 4px;
}
.event-organizer-classic .org-icon { font-size: 0.7rem; color: #1a1a2e !important; }
.event-publish-date {
    font-size: 0.55rem;
    color: #9ca3af;
    margin-top: 2px;
    padding-top: 4px;
    border-top: 1px solid #f0f0f0;
    display: flex;
    align-items: center;
    gap: 4px;
}

/* ============================================================
   IMAGE COUNT BADGE
   ============================================================ */
.image-count-badge {
    position: absolute;
    bottom: 10px;
    right: 10px;
    background: rgba(0,0,0,0.75);
    color: white;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.7rem;
    font-weight: 500;
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    gap: 6px;
    z-index: 10;
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}
.image-count-badge i {
    font-size: 0.65rem;
}

/* ============================================================
   CARROUSEL HORIZONTAL (STYLE X) – NOUVEAU DESIGN AVEC BOUTONS
   ============================================================ */
.event-carousel-wrapper {
    position: relative;
    width: 100%;
    overflow: hidden;
    background: #1a1a2e;
    height: 100%;
    min-height: 0;
    max-height: none;
    display: flex;
    align-items: center;
}

.event-carousel {
    width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
    display: flex;
    align-items: center;
    cursor: grab;
    padding: 0;
    scrollbar-width: none;
    -ms-overflow-style: none;
}
.event-carousel::-webkit-scrollbar {
    display: none;
}

.carousel-track {
    display: flex;
    flex-wrap: nowrap;
    height: 100%;
    gap: 0;
    flex-shrink: 0;
}

.carousel-slide {
    flex: 0 0 100%;
    height: 100%;
    scroll-snap-align: start;
    overflow: hidden;
    background: #1a1a2e;
    display: flex;
    align-items: center;
    justify-content: center;
}

.carousel-slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    background: #1a1a2e;
    pointer-events: none;
    user-select: none;
}

/* Boutons de navigation */
.carousel-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(0,0,0,0.5);
    color: white;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;
}
.carousel-btn:hover {
    background: rgba(0,0,0,0.8);
}
.carousel-btn.prev {
    left: 8px;
}
.carousel-btn.next {
    right: 8px;
}

/* Dots indicateurs */
.carousel-dots {
    position: absolute;
    bottom: 12px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 8px;
    z-index: 10;
    background: rgba(0,0,0,0.3);
    padding: 4px 12px;
    border-radius: 20px;
    backdrop-filter: blur(4px);
}
.carousel-dots .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(255,255,255,0.4);
    cursor: pointer;
    transition: background 0.3s ease;
}
.carousel-dots .dot.active {
    background: #F5B400;
    width: 18px;
    border-radius: 4px;
}

/* ============================================================
   TICKET – POSITIONNEMENT INDÉPENDANT (CHAQUE ÉLÉMENT MODIFIABLE)
   ============================================================ */
.ticket-overlay-container {
    position: relative;
    max-width: 780px;
    margin: 0 auto;
    aspect-ratio: 21 / 10;
    background: #0a1628;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 8px 30px rgba(0,0,0,0.15);
    font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
}

.ticket-overlay-bg {
    position: absolute;
    inset: 0;
}

.ticket-overlay-bg img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: fill;
}

/* --- Colonnes --- */
.ticket-left,
.ticket-right {
    position: absolute;
    pointer-events: none;
    text-align: left;
}

.ticket-left { left: 16.5%; width: 23%; }
.ticket-right { left: 54.5%; width: 17%; }

/* --- Positionnement vertical : chaque ligne a son propre top --- */
/* Lignes 1 à 4 (inchangées) */
.ticket-left.line-1, .ticket-right.line-1 { top: 29.5%; }
.ticket-left.line-2, .ticket-right.line-2 { top: 37.4%; }
.ticket-left.line-3, .ticket-right.line-3 { top: 44.5%; }
.ticket-left.line-4, .ticket-right.line-4 { top: 52.0%; }

/* --- Ligne 5 (LOCATION) – indépendante --- */
.ticket-left.line-5, .ticket-right.line-5 { top: 56.4%; }

/* --- Ligne 6 (PRICE et TICKET NUMBER) – valeurs par défaut (séparées) --- */
.ticket-left.line-6 { top: 69.2%; }  /* Price (colonne gauche) */
.ticket-right.line-6 { top: 69.2%; } /* Ticket Number (colonne droite) */

/* --- Style commun des textes (taille normale) --- */
.ticket-value {
    font-size: clamp(6px, 1.02vw, 11px);
    font-weight: 700;
    color: #1a202c;
    line-height: 1.2;
    display: block;
    width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transform: translateY(-85%);
}

/* --- Gestion spéciale pour la localisation (line-5) : retour à la ligne et alignement haut --- */
.ticket-left.line-5 .ticket-value,
.ticket-right.line-5 .ticket-value {
    white-space: normal;
    overflow: visible;
    text-overflow: clip;
    word-wrap: break-word;
    overflow-wrap: break-word;
    line-height: 1.3;
    transform: none;
}

/* ============================================================
   QR CODE – GLOBAL (modifiable ici pour toutes les catégories)
   ============================================================ */
.ticket-qr {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    background: white;
    padding: 3px;
    border-radius: 6px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    top: 8%;
    right: 6%;
    width: 17%;
    aspect-ratio: 1/1;
    box-sizing: border-box;
}

.ticket-qr img, .ticket-qr svg {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

/* ============================================================
   ÉLÉMENTS JAUNES (valeurs par défaut – utilisées si non redéfinies)
   ============================================================ */
.ticket-qr-id {
    position: absolute;
    right: 4.8%;
    width: 17%;
    text-align: center;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 700;
    font-size: clamp(6px, 1vw, 10px);
    color: #1a202c;
    top: 51%;
}

.ticket-qr-date {
    position: absolute;
    right: 1%;
    width: 17%;
    text-align: center;
    font-family: 'Inter', sans-serif;
    font-weight: 600;
    font-size: clamp(5px, 0.9vw, 9px);
    color: #1a202c;
    top: 62%;
}

/* ============================================================
   SECTIONS PAR CATÉGORIE – TOUTES ALIGNÉES SUR LE MODÈLE CONCERT
   ============================================================ */

/* --- CONCERT (vos valeurs personnalisées) --- */
.ticket-category-concert .ticket-left.line-1,
.ticket-category-concert .ticket-right.line-1 { top: 29%; }
.ticket-category-concert .ticket-left.line-2,
.ticket-category-concert .ticket-right.line-2 { top: 35.5%; }
.ticket-category-concert .ticket-left.line-3,
.ticket-category-concert .ticket-right.line-3 { top: 42.5%; }
.ticket-category-concert .ticket-left.line-4,
.ticket-category-concert .ticket-right.line-4 { top: 50.2%; }
.ticket-category-concert .ticket-left.line-5,
.ticket-category-concert .ticket-right.line-5 { top: 53.5%; }

/* --- LIGNE 6 : Price (gauche) et Ticket Number (droite) séparés --- */
.ticket-category-concert .ticket-left.line-6 { top: 66.2%; } /* Price */
.ticket-category-concert .ticket-right.line-6 { top: 64.2%; } /* Ticket Number */

/* --- ÉLÉMENTS JAUNES pour CONCERT --- */
.ticket-category-concert .ticket-qr-id { top: 49%; }
.ticket-category-concert .ticket-qr-date { top: 59.2%; }

/* --- SPORT --- */
.ticket-category-sport .ticket-left.line-1,
.ticket-category-sport .ticket-right.line-1 { top: 29.3%; }
.ticket-category-sport .ticket-left.line-2,
.ticket-category-sport .ticket-right.line-2 { top: 36.2%; }
.ticket-category-sport .ticket-left.line-3,
.ticket-category-sport .ticket-right.line-3 { top: 42.5%; }
.ticket-category-sport .ticket-left.line-4,
.ticket-category-sport .ticket-right.line-4 { top: 50.2%; }
.ticket-category-sport .ticket-left.line-5,
.ticket-category-sport .ticket-right.line-5 { top: 53.8%; }
.ticket-category-sport .ticket-left.line-6 { top: 66.5%; } /* Price */
.ticket-category-sport .ticket-right.line-6 { top: 64.2%; } /* Ticket Number */
.ticket-category-sport .ticket-qr-id { top: 49%; }
.ticket-category-sport .ticket-qr-date { top: 59.6%; }

/* --- CONFERENCE --- */
.ticket-category-conference .ticket-left.line-1,
.ticket-category-conference .ticket-right.line-1 { top: 29%; }
.ticket-category-conference .ticket-left.line-2,
.ticket-category-conference .ticket-right.line-2 { top: 35.5%; }
.ticket-category-conference .ticket-left.line-3,
.ticket-category-conference .ticket-right.line-3 { top: 42.5%; }
.ticket-category-conference .ticket-left.line-4,
.ticket-category-conference .ticket-right.line-4 { top: 50.2%; }
.ticket-category-conference .ticket-left.line-5,
.ticket-category-conference .ticket-right.line-5 { top: 53.5%; }
.ticket-category-conference .ticket-left.line-6 { top: 66.2%; } /* Price */
.ticket-category-conference .ticket-right.line-6 { top: 63.8%; } /* Ticket Number */
.ticket-category-conference .ticket-qr-id { top: 48.4%; }
.ticket-category-conference .ticket-qr-date { top: 58.5%; }

/* --- TRAINING --- */
.ticket-category-training .ticket-left.line-1,
.ticket-category-training .ticket-right.line-1 { top: 29.5%; }
.ticket-category-training .ticket-left.line-2,
.ticket-category-training .ticket-right.line-2 { top: 36.4%; }
.ticket-category-training .ticket-left.line-3,
.ticket-category-training .ticket-right.line-3 { top: 43.8%; }
.ticket-category-training .ticket-left.line-4,
.ticket-category-training .ticket-right.line-4 { top: 51.2%; }
.ticket-category-training .ticket-left.line-5,
.ticket-category-training .ticket-right.line-5 { top: 55.5%; }
.ticket-category-training .ticket-left.line-6 { top: 68.9%; } /* Price */
.ticket-category-training .ticket-right.line-6 { top: 66.5%; } /* Ticket Number */
.ticket-category-training .ticket-qr-id { top: 49%; }
.ticket-category-training .ticket-qr-date { top: 59.8%; }

/* --- CINEMA --- */
.ticket-category-cinema .ticket-left.line-1,
.ticket-category-cinema .ticket-right.line-1 { top: 29.5%; }
.ticket-category-cinema .ticket-left.line-2,
.ticket-category-cinema .ticket-right.line-2 { top: 36.5%; }
.ticket-category-cinema .ticket-left.line-3,
.ticket-category-cinema .ticket-right.line-3 { top: 43.8%; }
.ticket-category-cinema .ticket-left.line-4,
.ticket-category-cinema .ticket-right.line-4 { top: 50.8%; }
.ticket-category-cinema .ticket-left.line-5,
.ticket-category-cinema .ticket-right.line-5 { top: 55.1%; }
.ticket-category-cinema .ticket-left.line-6 { top: 68%; } /* Price */
.ticket-category-cinema .ticket-right.line-6 { top: 65.9%; } /* Ticket Number */
.ticket-category-cinema .ticket-qr-id { top: 49.2%; }
.ticket-category-cinema .ticket-qr-date { top: 60.2%; }

/* --- FESTIVAL --- */
.ticket-category-festival .ticket-left.line-1,
.ticket-category-festival .ticket-right.line-1 { top: 29%; }
.ticket-category-festival .ticket-left.line-2,
.ticket-category-festival .ticket-right.line-2 { top: 35.8%; }
.ticket-category-festival .ticket-left.line-3,
.ticket-category-festival .ticket-right.line-3 { top: 43%; }
.ticket-category-festival .ticket-left.line-4,
.ticket-category-festival .ticket-right.line-4 { top: 50.6%; }
.ticket-category-festival .ticket-left.line-5,
.ticket-category-festival .ticket-right.line-5 { top: 55.4%; }
.ticket-category-festival .ticket-left.line-6 { top: 67.9%; } /* Price */
.ticket-category-festival .ticket-right.line-6 { top: 65.7%; } /* Ticket Number */
.ticket-category-festival .ticket-qr-id { top: 49%; }
.ticket-category-festival .ticket-qr-date { top: 60.2%; }

/* --- THEATRE --- */
.ticket-category-theatre .ticket-left.line-1,
.ticket-category-theatre .ticket-right.line-1 { top: 29%; }
.ticket-category-theatre .ticket-left.line-2,
.ticket-category-theatre .ticket-right.line-2 { top: 36.1%; }
.ticket-category-theatre .ticket-left.line-3,
.ticket-category-theatre .ticket-right.line-3 { top: 43%; }
.ticket-category-theatre .ticket-left.line-4,
.ticket-category-theatre .ticket-right.line-4 { top: 50.3%; }
.ticket-category-theatre .ticket-left.line-5,
.ticket-category-theatre .ticket-right.line-5 { top: 54.5%; }
.ticket-category-theatre .ticket-left.line-6 { top: 66.9%; } /* Price */
.ticket-category-theatre .ticket-right.line-6 { top: 64.9%; } /* Ticket Number */
.ticket-category-theatre .ticket-qr-id { top: 48.6%; }
.ticket-category-theatre .ticket-qr-date { top: 59.2%; }

/* --- DANCE --- */
.ticket-category-dance .ticket-left.line-1,
.ticket-category-dance .ticket-right.line-1 { top: 29.8%; }
.ticket-category-dance .ticket-left.line-2,
.ticket-category-dance .ticket-right.line-2 { top: 36.9%; }
.ticket-category-dance .ticket-left.line-3,
.ticket-category-dance .ticket-right.line-3 { top: 43.8%; }
.ticket-category-dance .ticket-left.line-4,
.ticket-category-dance .ticket-right.line-4 { top: 51.2%; }
.ticket-category-dance .ticket-left.line-5,
.ticket-category-dance .ticket-right.line-5 { top: 55.5%; }
.ticket-category-dance .ticket-left.line-6 { top: 68.6%; } /* Price */
.ticket-category-dance .ticket-right.line-6 { top: 66.2%; } /* Ticket Number */
.ticket-category-dance .ticket-qr-id { top: 49.7%; }
.ticket-category-dance .ticket-qr-date { top: 60.7%; }

/* --- EXHIBITION --- */
.ticket-category-exhibition .ticket-left.line-1,
.ticket-category-exhibition .ticket-right.line-1 { top: 29.2%; }
.ticket-category-exhibition .ticket-left.line-2,
.ticket-category-exhibition .ticket-right.line-2 { top: 36%; }
.ticket-category-exhibition .ticket-left.line-3,
.ticket-category-exhibition .ticket-right.line-3 { top: 43%; }
.ticket-category-exhibition .ticket-left.line-4,
.ticket-category-exhibition .ticket-right.line-4 { top: 50.2%; }
.ticket-category-exhibition .ticket-left.line-5,
.ticket-category-exhibition .ticket-right.line-5 { top: 54.7%; }
.ticket-category-exhibition .ticket-left.line-6 { top: 67.1%; } /* Price */
.ticket-category-exhibition .ticket-right.line-6 { top: 65%; } /* Ticket Number */
.ticket-category-exhibition .ticket-qr-id { top: 48.7%; }
.ticket-category-exhibition .ticket-qr-date { top: 59.2%; }

/* --- GALA --- */
.ticket-category-gala .ticket-left.line-1,
.ticket-category-gala .ticket-right.line-1 { top: 29.3%; }
.ticket-category-gala .ticket-left.line-2,
.ticket-category-gala .ticket-right.line-2 { top: 36.2%; }
.ticket-category-gala .ticket-left.line-3,
.ticket-category-gala .ticket-right.line-3 { top: 43.5%; }
.ticket-category-gala .ticket-left.line-4,
.ticket-category-gala .ticket-right.line-4 { top: 50.4%; }
.ticket-category-gala .ticket-left.line-5,
.ticket-category-gala .ticket-right.line-5 { top: 54.8%; }
.ticket-category-gala .ticket-left.line-6 { top: 67.2%; } /* Price */
.ticket-category-gala .ticket-right.line-6 { top: 65.7%; } /* Ticket Number */
.ticket-category-gala .ticket-qr-id { top: 48.5%; }
.ticket-category-gala .ticket-qr-date { top: 59.2%; }

/* --- SEMINAR --- */
.ticket-category-seminar .ticket-left.line-1,
.ticket-category-seminar .ticket-right.line-1 { top: 29.2%; }
.ticket-category-seminar .ticket-left.line-2,
.ticket-category-seminar .ticket-right.line-2 { top: 36%; }
.ticket-category-seminar .ticket-left.line-3,
.ticket-category-seminar .ticket-right.line-3 { top: 43.4%; }
.ticket-category-seminar .ticket-left.line-4,
.ticket-category-seminar .ticket-right.line-4 { top: 50.9%; }
.ticket-category-seminar .ticket-left.line-5,
.ticket-category-seminar .ticket-right.line-5 { top: 54.9%; }
.ticket-category-seminar .ticket-left.line-6 { top: 67.2%; } /* Price */
.ticket-category-seminar .ticket-right.line-6 { top: 65.4%; } /* Ticket Number */
.ticket-category-seminar .ticket-qr-id { top: 48.5%; }
.ticket-category-seminar .ticket-qr-date { top: 59.2%; }

/* --- FORMATION --- */
.ticket-category-formation .ticket-left.line-1,
.ticket-category-formation .ticket-right.line-1 { top: 29.1%; }
.ticket-category-formation .ticket-left.line-2,
.ticket-category-formation .ticket-right.line-2 { top: 36%; }
.ticket-category-formation .ticket-left.line-3,
.ticket-category-formation .ticket-right.line-3 { top: 43.2%; }
.ticket-category-formation .ticket-left.line-4,
.ticket-category-formation .ticket-right.line-4 { top: 50.4%; }
.ticket-category-formation .ticket-left.line-5,
.ticket-category-formation .ticket-right.line-5 { top: 54.7%; }
.ticket-category-formation .ticket-left.line-6 { top: 67.2%; } /* Price */
.ticket-category-formation .ticket-right.line-6 { top: 65.4%; } /* Ticket Number */
.ticket-category-formation .ticket-qr-id { top: 48.6%; }
.ticket-category-formation .ticket-qr-date { top: 59.2%; }

/* ============================================================
   FIN DES SECTIONS PAR CATÉGORIE
   ============================================================ */

/* ============================================================
   FOOTER – textes réduits, logos centrés
   ============================================================ */
.betix-footer {
    background: linear-gradient(145deg, #0b1120 0%, #0f1a2e 50%, #1a1a3e 100%);
    color: #c8d4e6;
    padding: 30px 5% 16px;
    border-top: 1px solid rgba(245,180,0,0.15);
    margin-top: 0;
    width: 100%;
}
.footer-container {
    max-width: 1400px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px 16px;
    width: 100%;
}
.footer-col h4 {
    color: #ffffff;
    font-size: 18px;
    font-weight: 600;
    text-transform: none;
    letter-spacing: 0.3px;
    margin-bottom: 12px;
    position: relative;
    padding-bottom: 6px;
}
.footer-col h4::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 24px;
    height: 2px;
    background: linear-gradient(90deg, #F5B400, #D89C00);
    border-radius: 2px;
}
.footer-col ul li a {
    color: #a0b4cc;
    text-decoration: none;
    font-size: 14px;
    transition: color 0.2s, transform 0.2s;
    cursor: pointer;
    display: inline-block;
    padding: 3px 0;
}
.footer-col ul li a:hover {
    color: #ffffff;
    transform: translateX(3px);
}
.footer-col ul li {
    margin-bottom: 4px;
    list-style: none;
}
.footer-logo {
    font-size: 24px;
    font-weight: 800;
    color: #fff;
    margin-bottom: 4px;
}
.footer-slogan {
    font-size: 14px;
    color: #F5B400;
    font-weight: 500;
    margin-bottom: 6px;
}
.footer-desc {
    font-size: 13px;
    line-height: 1.5;
    color: #a0b4cc;
    margin-bottom: 10px;
    max-width: 220px;
}
.footer-social {
    display: flex;
    justify-content: center;
    gap: 10px;
    flex-wrap: wrap;
    margin-top: 6px;
}
.footer-social a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.08);
    font-size: 14px;
    transition: all 0.3s ease;
    text-decoration: none;
    color: #1DA1F2;
}
.footer-social a[href*="t.me"] { color: #0088cc; }
.footer-social a[href*="twitter"] { color: #1DA1F2; }
.footer-social a[href*="discord"] { color: #5865F2; }
.footer-social a[href*="facebook"] { color: #1877F2; }
.footer-social a[href*="whatsapp"] { color: #25D366; }
.footer-social a:hover {
    background: rgba(255,255,255,0.15);
    color: #ffffff !important;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}
.footer-bottom {
    max-width: 1400px;
    margin: 16px auto 0;
    padding-top: 12px;
    border-top: 1px solid rgba(255,255,255,0.06);
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px 16px;
    font-size: 12px;
    color: #6a7f9a;
}
.footer-bottom .footer-social {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin: 0;
}

/* ============================================================
   CHAT – position fixe en bas à droite
   ============================================================ */
.chat-float-btn {
    position: fixed;
    bottom: 80px;
    right: 16px;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    border: none;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    color: white;
    font-size: 1.3rem;
    transition: transform 0.2s;
    z-index: 9998;
}
.chat-float-btn:hover { transform: scale(1.05); }

.scroll-top-btn {
    display: none !important;
}

/* ============================================================
   CONFIRM PURCHASE POPUP – CENTRÉE ET AU-DESSUS DE TOUT
   ============================================================ */
.confirm-purchase-popup {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(4px);
    z-index: 99999 !important;
    justify-content: center;
    align-items: center;
    padding: 20px;
    box-sizing: border-box;
}
.confirm-purchase-popup.show {
    display: flex !important;
}
.confirm-purchase-popup-content {
    background: white;
    border-radius: 24px;
    padding: 30px 28px 24px;
    max-width: 420px;
    width: 100%;
    text-align: center;
    animation: popIn 0.3s ease;
    box-shadow: 0 25px 60px rgba(0,0,0,0.3);
    position: relative;
    margin: auto;
}
.confirm-purchase-popup-content .confirm-purchase-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #e6e6e6;
    padding-bottom: 12px;
    margin-bottom: 16px;
}
.confirm-purchase-popup-content .confirm-purchase-header h3 {
    font-size: 1.2rem;
    font-weight: 700;
    color: #1a1a2e;
    margin: 0;
}
.confirm-purchase-popup-content .confirm-purchase-close {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #6b7280;
    padding: 0 6px;
}
.confirm-purchase-popup-content .confirm-purchase-close:hover {
    color: #1a1a2e;
}
.confirm-purchase-popup-content .confirm-purchase-body {
    margin-bottom: 16px;
}
.confirm-purchase-popup-content .confirm-purchase-title {
    font-weight: 600;
    color: #1a1a2e;
    margin-bottom: 12px;
    font-size: 1rem;
}
.confirm-purchase-popup-content .confirm-purchase-receipt {
    background: #f8fafc;
    border-radius: 12px;
    padding: 14px 16px;
    text-align: left;
}
.confirm-purchase-popup-content .confirm-purchase-receipt .receipt-row {
    display: flex;
    justify-content: space-between;
    padding: 4px 0;
    font-size: 0.9rem;
    color: #1f2937;
}
.confirm-purchase-popup-content .confirm-purchase-receipt .receipt-row.total {
    border-top: 1px solid #e6e6e6;
    margin-top: 6px;
    padding-top: 10px;
    font-weight: 700;
    font-size: 1rem;
}
.confirm-purchase-popup-content .confirm-purchase-footer {
    display: flex;
    gap: 12px;
    margin-top: 16px;
    justify-content: flex-end;
}
.confirm-purchase-popup-content .confirm-purchase-footer .btn-secondary-modal {
    background: #e6e6e6;
    border: none;
    padding: 10px 24px;
    border-radius: 40px;
    font-weight: 600;
    color: #1f2937;
    cursor: pointer;
    transition: background 0.2s;
    flex: 1;
}
.confirm-purchase-popup-content .confirm-purchase-footer .btn-secondary-modal:hover {
    background: #d1d5db;
}
.confirm-purchase-popup-content .confirm-purchase-footer .btn-primary {
    background: #0B1F5C;
    border: none;
    padding: 10px 28px;
    border-radius: 40px;
    font-weight: 700;
    color: white;
    cursor: pointer;
    transition: background 0.2s;
    flex: 2;
}
.confirm-purchase-popup-content .confirm-purchase-footer .btn-primary:hover {
    background: #1a2a4a;
}

/* ============================================================
   QUANTITY POPUP – CORRECTION DU BOUTON
   ============================================================ */
.quantity-popup {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(4px);
    z-index: 3000;
    justify-content: center;
    align-items: center;
}
.quantity-popup.show {
    display: flex !important;
}
.quantity-popup-content {
    background: white;
    border-radius: 24px;
    padding: 30px 25px 25px;
    max-width: 400px;
    width: 90%;
    text-align: center;
    animation: popIn 0.3s ease;
    box-shadow: 0 25px 60px rgba(0,0,0,0.3);
    position: relative;
}
.quantity-popup-content .quantity-popup-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #e6e6e6;
    padding-bottom: 12px;
    margin-bottom: 16px;
}
.quantity-popup-content .quantity-popup-header h3 {
    font-size: 1.2rem;
    font-weight: 700;
    color: #1a1a2e;
    margin: 0;
}
.quantity-popup-content .quantity-popup-close {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #6b7280;
}
.quantity-popup-content .quantity-popup-close:hover {
    color: #1a1a2e;
}
.quantity-popup-content .quantity-event-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: #1a1a2e;
    margin: 0 0 16px 0;
}
.quantity-popup-content .quantity-selector-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-bottom: 16px;
}
.quantity-popup-content .quantity-selector-wrapper .qty-btn {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid #d1d5db;
    background: #f3f4f6;
    font-size: 1.2rem;
    font-weight: 700;
    color: #1a1a2e;
    cursor: pointer;
    transition: all 0.2s;
}
.quantity-popup-content .quantity-selector-wrapper .qty-btn:hover {
    background: #0B1F5C;
    color: white;
    border-color: #0B1F5C;
}
.quantity-popup-content .quantity-selector-wrapper #ticketQuantity {
    width: 60px;
    height: 40px;
    text-align: center;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-size: 1.1rem;
    font-weight: 600;
}
.quantity-popup-content .quantity-receipt {
    background: #f8fafc;
    border-radius: 12px;
    padding: 14px 16px;
    margin: 12px 0;
    text-align: left;
}
.quantity-popup-content .quantity-receipt .receipt-row {
    display: flex;
    justify-content: space-between;
    padding: 4px 0;
    font-size: 0.9rem;
    color: #1f2937;
}
.quantity-popup-content .quantity-receipt .receipt-row.total {
    border-top: 1px solid #e6e6e6;
    margin-top: 6px;
    padding-top: 10px;
    font-weight: 700;
    font-size: 1rem;
}
.quantity-popup-content .quantity-max-info {
    font-size: 0.8rem;
    color: #6b7280;
    margin: 8px 0 0;
}
.quantity-popup-content .quantity-popup-footer {
    display: flex;
    gap: 12px;
    margin-top: 16px;
    justify-content: flex-end;
}
.quantity-popup-content .quantity-popup-footer .btn-secondary-modal {
    background: #e6e6e6;
    border: none;
    padding: 10px 24px;
    border-radius: 40px;
    font-weight: 600;
    color: #1f2937;
    cursor: pointer;
    transition: background 0.2s;
}
.quantity-popup-content .quantity-popup-footer .btn-secondary-modal:hover {
    background: #d1d5db;
}
.quantity-popup-content .quantity-popup-footer .btn-primary {
    background: #0B1F5C;
    border: none;
    padding: 10px 28px;
    border-radius: 40px;
    font-weight: 700;
    color: white;
    cursor: pointer;
    transition: background 0.2s;
}
.quantity-popup-content .quantity-popup-footer .btn-primary:hover {
    background: #1a2a4a;
}

/* ============================================================
   NOTIFICATIONS
   ============================================================ */
.notification-item {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 14px 16px;
    margin-bottom: 8px;
    border-radius: 12px;
    background: #f9fafb;
    border-left: 4px solid var(--gray);
    transition: all 0.3s ease;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}
.notification-item.unread {
    background: #f0f4ff;
    border-left-color: #3b82f6;
}
.notification-item .notif-icon {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 1rem;
    color: white;
}
.notification-item .notif-content {
    flex: 1;
}
.notification-item .notif-content .notif-msg {
    font-size: 0.9rem;
    color: #1f2937;
    font-weight: 500;
}
.notification-item .notif-content .notif-time {
    font-size: 0.7rem;
    color: #6b7280;
    margin-top: 2px;
}
.notification-item.type-purchase { border-left-color: var(--notif-purchase); }
.notification-item.type-purchase .notif-icon { background: var(--notif-purchase); }
.notification-item.type-event { border-left-color: var(--notif-event); }
.notification-item.type-event .notif-icon { background: var(--notif-event); }
.notification-item.type-info { border-left-color: var(--notif-info); }
.notification-item.type-info .notif-icon { background: var(--notif-info); }
.notification-item.type-warning { border-left-color: var(--notif-warning); }
.notification-item.type-warning .notif-icon { background: var(--notif-warning); }
.notification-item.type-success { border-left-color: var(--notif-success); }
.notification-item.type-success .notif-icon { background: var(--notif-success); }
.notification-item:hover {
    transform: translateX(4px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.06);
}

/* ============================================================
   MODALS, UPLOAD, BOUTONS, FORMULAIRE, DURATION, TICKET SEATS
   ============================================================ */
.image-upload-container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 16px;
    margin-top: 6px;
}
.upload-box-modern {
    position: relative;
    border: 2px dashed #e6e6e6;
    border-radius: 14px;
    background: #fefaf0;
    transition: all 0.3s ease;
    min-height: 160px;
    overflow: hidden;
    cursor: pointer;
}
.upload-box-modern:hover {
    border-color: #F5B400;
    background: #fef8f0;
    box-shadow: 0 4px 20px rgba(245,180,0,0.08);
}
.upload-box-modern.dragover {
    border-color: #F5B400;
    background: #fef8f0;
    box-shadow: 0 0 0 4px rgba(245,180,0,0.15);
}
.upload-box-modern.has-image {
    border-style: solid;
    border-color: #10b981;
    background: #f0fdf4;
    min-height: 160px;
}
.upload-box-modern.compress {
    border-color: #F5B400;
    background: #fef8f0;
}
.upload-box-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 160px;
    padding: 16px;
    text-align: center;
}
.upload-box-modern.has-image .upload-box-inner { display: none; }
.upload-icon-modern {
    font-size: 2rem;
    color: #d4911e;
    margin-bottom: 8px;
    opacity: 0.8;
}
.upload-text {
    font-size: 0.75rem;
    color: #6b7280;
    margin: 0;
    line-height: 1.5;
}
.upload-text span {
    color: #F5B400;
    font-weight: 500;
}
.upload-text span:hover { text-decoration: underline; }
.upload-help {
    font-size: 0.7rem;
    color: #9ca3af;
    margin-top: 8px;
    display: flex;
    align-items: center;
    gap: 6px;
}
.upload-help i { color: #F5B400; }
.image-input-modern {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
    z-index: 2;
}
.upload-progress {
    width: 100%;
    max-width: 180px;
    margin: 10px auto 0;
}
.progress-bar {
    width: 100%;
    height: 5px;
    background: #e6e6e6;
    border-radius: 4px;
    overflow: hidden;
}
.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #F5B400, #D89C00);
    border-radius: 4px;
    transition: width 0.3s ease;
    width: 0%;
}
.progress-text {
    font-size: 0.7rem;
    color: #6b7280;
    margin-top: 4px;
    display: block;
}
.preview-modern {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
}
.preview-modern img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 12px;
    background: #1a1a2e;
}
.remove-image-modern {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: rgba(239,68,68,0.9);
    color: white;
    border: none;
    cursor: pointer;
    font-size: 0.7rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    z-index: 3;
}
.remove-image-modern:hover {
    background: #dc2626;
    transform: scale(1.1);
}
.preview-badge {
    position: absolute;
    bottom: 10px;
    left: 10px;
    background: rgba(16,185,129,0.9);
    color: white;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 0.6rem;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 4px;
    z-index: 3;
    backdrop-filter: blur(4px);
}
.preview-badge i { font-size: 0.55rem; }

.modal {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.7);
    z-index: 2000;
    justify-content: center;
    align-items: center;
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
}
.modal.show { display: flex !important; }
.modal-content {
    background: white;
    border-radius: 24px;
    max-width: 500px;
    width: 90%;
    padding: 24px;
    position: relative;
    max-height: 90vh;
    overflow-y: auto;
    animation: modalFadeIn 0.3s ease;
}
.modal-close {
    position: absolute;
    top: 15px;
    right: 20px;
    font-size: 1.3rem;
    cursor: pointer;
    color: var(--gray);
    background: none;
    border: none;
}
.modal-close:hover { color: var(--dark); }

.modal-edit-event .modal-content {
    max-width: 560px;
    max-height: 90vh;
    overflow-y: auto;
}
.modal-edit-event .form-group { margin-bottom: 1rem; }
.modal-edit-event .form-group label {
    display: block;
    margin-bottom: 0.3rem;
    font-weight: 600;
    font-size: 0.8rem;
    color: var(--dark);
}
.modal-edit-event .form-group input,
.modal-edit-event .form-group textarea,
.modal-edit-event .form-group select {
    width: 100%;
    padding: 0.6rem 0.8rem;
    border: 2px solid #e6e6e6;
    border-radius: 10px;
    font-size: 0.9rem;
    transition: border 0.2s;
    background: white;
    font-family: inherit;
}
.modal-edit-event .form-group input:focus,
.modal-edit-event .form-group textarea:focus,
.modal-edit-event .form-group select:focus {
    outline: none;
    border-color: #F5B400;
    box-shadow: 0 0 0 4px rgba(245,180,0,0.1);
}
.modal-edit-event .form-group textarea { resize: vertical; min-height: 60px; }
.modal-edit-event .modal-actions {
    display: flex;
    gap: 12px;
    margin-top: 16px;
}
.modal-edit-event .modal-actions .btn-primary { flex: 2; margin: 0; }
.modal-edit-event .modal-actions .btn-secondary-modal {
    flex: 1;
    padding: 0.9rem;
    border-radius: 40px;
    border: 2px solid #e6e6e6;
    background: transparent;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.9rem;
    color: var(--gray);
    transition: all 0.2s;
}
.modal-edit-event .modal-actions .btn-secondary-modal:hover {
    background: #f3f4f6;
    border-color: #d1d5db;
}
.modal-edit-event .btn-back {
    margin-top: 12px;
    padding: 10px;
    border-radius: 10px;
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--gray);
    border: 2px solid #e6e6e6;
    background: transparent;
    cursor: pointer;
    transition: all 0.2s ease;
    width: 100%;
    text-align: center;
}
.modal-edit-event .btn-back:hover {
    background: #f3f4f6;
    border-color: #d1d5db;
}

.quantity-popup {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.7);
    z-index: 3000;
    justify-content: center;
    align-items: center;
    backdrop-filter: blur(4px);
}
.quantity-popup.show { display: flex; }
.quantity-popup-content {
    background: white;
    border-radius: 24px;
    padding: 30px 25px 25px;
    max-width: 400px;
    width: 90%;
    text-align: center;
    animation: popIn 0.4s cubic-bezier(0.175,0.885,0.32,1.275);
    box-shadow: 0 25px 60px rgba(0,0,0,0.3);
    position: relative;
}
.close-popup {
    position: absolute;
    top: 15px;
    right: 20px;
    font-size: 26px;
    cursor: pointer;
    color: var(--gray);
    background: none;
    border: none;
    transition: color 0.2s;
}
.close-popup:hover { color: var(--dark); }
@keyframes popIn {
    0% { transform: scale(0.7); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
}
.quantity-popup-content h3 {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--dark);
    margin-bottom: 6px;
}
.quantity-popup-content h3 i {
    color: #F5B400;
    margin-right: 6px;
}
#quantityEventTitle {
    font-weight: 600;
    color: #F5B400;
    margin-bottom: 4px;
}
#quantityEventInfo {
    font-size: 0.8rem;
    color: var(--gray);
    margin-bottom: 12px;
}
.quantity-selector {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    margin: 12px 0;
}
.qty-btn {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 2px solid #e6e6e6;
    background: white;
    font-size: 1.3rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    color: var(--dark);
}
.qty-btn:hover {
    border-color: #F5B400;
    background: linear-gradient(135deg, #F5B400, #D89C00);
    color: white;
}
#ticketQuantity {
    width: 60px;
    height: 44px;
    text-align: center;
    font-size: 1.3rem;
    font-weight: 700;
    border: 2px solid #e6e6e6;
    border-radius: 10px;
    background: white;
    color: var(--dark);
}
#ticketQuantity:focus {
    outline: none;
    border-color: #F5B400;
    box-shadow: 0 0 0 4px rgba(245,180,0,0.1);
}
#subtotalDisplay {
    font-weight: 700;
    color: var(--primary);
}
#serviceFeeDisplay {
    font-weight: 700;
    color: var(--primary);
}
#totalPriceDisplay {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--primary);
}
#maxQuantityInfo {
    font-size: 0.7rem;
    color: var(--gray);
    margin-top: 4px;
}
#confirmBuyBtn { margin-top: 14px; }

/* SUCCESS POPUP – VERSION AMÉLIORÉE (sans émoji dans le titre) */
.success-popup {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(4px);
    z-index: 4000;
    justify-content: center;
    align-items: center;
    padding: 20px;
    box-sizing: border-box;
}
.success-popup.show {
    display: flex;
}
.success-popup-content {
    background: #ffffff;
    border-radius: 28px;
    padding: 30px 28px 24px;
    max-width: 440px;
    width: 100%;
    text-align: center;
    animation: popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(245, 180, 0, 0.15);
    position: relative;
}
.success-popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}
.success-popup-header h3 {
    font-size: 1.4rem;
    font-weight: 700;
    color: #1a1a2e;
    margin: 0;
}
.success-popup-close {
    background: none;
    border: none;
    font-size: 1.6rem;
    cursor: pointer;
    color: #6b7280;
    padding: 0 4px;
    transition: color 0.2s;
}
.success-popup-close:hover {
    color: #1a1a2e;
}
.success-icon {
    width: 70px;
    height: 70px;
    border-radius: 50%;
    background: linear-gradient(135deg, #D89C00, #F5B400);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 12px;
    box-shadow: 0 4px 20px rgba(245, 180, 0, 0.3);
}
.success-icon i {
    font-size: 2.5rem;
    color: white;
}
.success-message {
    font-size: 1rem;
    font-weight: 600;
    color: #1a1a2e;
    margin: 8px 0 4px;
}
.success-submessage {
    font-size: 0.85rem;
    color: #6b7280;
    margin-bottom: 16px;
}
.success-ticket-info {
    background: #f8fafc;
    border-radius: 14px;
    padding: 14px 18px;
    margin: 12px 0 20px;
    text-align: left;
    border-left: 4px solid #F5B400;
}
.success-ticket-info .ticket-line {
    display: flex;
    justify-content: space-between;
    padding: 6px 0;
    font-size: 0.85rem;
    border-bottom: 1px solid rgba(245, 180, 0, 0.08);
}
.success-ticket-info .ticket-line:last-child {
    border-bottom: none;
}
.success-ticket-info .ticket-label {
    color: #6b7280;
    font-weight: 500;
}
.success-ticket-info .ticket-value {
    color: #1a1a2e;
    font-weight: 600;
}
.success-buttons {
    display: flex;
    gap: 12px;
    margin-top: 6px;
}
.success-buttons .btn-secondary {
    flex: 1;
    background: #f3f4f6;
    border: none;
    padding: 12px 0;
    border-radius: 40px;
    font-weight: 600;
    font-size: 0.9rem;
    color: #1f2937;
    cursor: pointer;
    transition: all 0.3s ease;
}
.success-buttons .btn-secondary:hover {
    background: #e5e7eb;
    transform: translateY(-2px);
}
.success-buttons .btn-primary {
    flex: 2;
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    border: none;
    padding: 12px 0;
    border-radius: 40px;
    font-weight: 600;
    font-size: 0.9rem;
    color: white;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(11, 31, 92, 0.25);
}
.success-buttons .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(11, 31, 92, 0.35);
}
body.dark-mode .success-popup-content {
    background: #1f2937;
    border-color: rgba(245, 180, 0, 0.2);
}
body.dark-mode .success-popup-header h3 {
    color: #f3f4f6;
}
body.dark-mode .success-popup-close {
    color: #9ca3af;
}
body.dark-mode .success-popup-close:hover {
    color: #f3f4f6;
}
body.dark-mode .success-message {
    color: #f3f4f6;
}
body.dark-mode .success-submessage {
    color: #9ca3af;
}
body.dark-mode .success-ticket-info {
    background: #2d3748;
}
body.dark-mode .success-ticket-info .ticket-line {
    border-bottom-color: #374151;
}
body.dark-mode .success-ticket-info .ticket-label {
    color: #9ca3af;
}
body.dark-mode .success-ticket-info .ticket-value {
    color: #f3f4f6;
}
body.dark-mode .success-buttons .btn-secondary {
    background: #374151;
    color: #f3f4f6;
}
body.dark-mode .success-buttons .btn-secondary:hover {
    background: #4b5563;
}

/* ============================================================
   PUBLISH CONFIRM
   ============================================================ */
.publish-confirm {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.7);
    z-index: 3500;
    justify-content: center;
    align-items: center;
    backdrop-filter: blur(8px);
    animation: fadeIn 0.3s ease;
}
.publish-confirm.show { display: flex; }
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
.publish-confirm-professional {
    background: white;
    border-radius: 28px;
    max-width: 650px;
    width: 95%;
    max-height: 90vh;
    overflow-y: auto;
    animation: slideUpPop 0.4s cubic-bezier(0.175,0.885,0.32,1.275);
    box-shadow: 0 30px 80px rgba(0,0,0,0.35);
    position: relative;
}
@keyframes slideUpPop {
    0% { transform: translateY(40px) scale(0.95); opacity: 0; }
    100% { transform: translateY(0) scale(1); opacity: 1; }
}
.publish-confirm-header {
    padding: 24px 28px 18px;
    text-align: center;
    border-bottom: 1px solid #f0f0f0;
    position: relative;
}
.publish-confirm-close {
    position: absolute;
    top: 14px;
    right: 18px;
    background: none;
    border: none;
    font-size: 1.2rem;
    color: var(--gray);
    cursor: pointer;
    transition: color 0.2s;
    padding: 6px;
    border-radius: 50%;
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
}
.publish-confirm-close:hover {
    color: var(--dark);
    background: #f3f4f6;
}
.publish-confirm-icon {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 10px;
    box-shadow: 0 4px 25px rgba(11,31,92,0.25);
}
.publish-confirm-icon i { font-size: 2.2rem; color: white; }
.publish-confirm-header h2 {
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--dark);
    margin-bottom: 4px;
}
.publish-confirm-sub {
    color: var(--gray);
    font-size: 0.85rem;
    margin: 0;
}
.publish-confirm-body {
    padding: 18px 28px 18px;
    max-height: 55vh;
    overflow-y: auto;
}
.publish-summary {
    background: #f8fafc;
    border-radius: 16px;
    padding: 14px 18px;
}
.publish-summary-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px 16px;
}
.publish-summary-item {
    display: flex;
    flex-direction: column;
    padding: 5px 0;
    border-bottom: 1px solid #f0f0f0;
}
.publish-summary-item.full { grid-column: 1 / -1; }
.publish-label {
    font-size: 0.65rem;
    color: var(--gray);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 600;
}
.publish-value {
    font-size: 0.9rem;
    color: var(--dark);
    font-weight: 500;
    margin-top: 2px;
    word-break: break-word;
}
.publish-summary-full { grid-column: 1 / -1; }
.publish-images-preview {
    display: flex;
    gap: 10px;
    margin-top: 6px;
    flex-wrap: wrap;
}
.publish-images-preview img {
    width: 70px;
    height: 70px;
    object-fit: contain;
    border-radius: 10px;
    border: 2px solid #e6e6e6;
    background: #1a1a2e;
    transition: transform 0.2s;
}
.publish-images-preview img:hover {
    transform: scale(1.05);
    border-color: #F5B400;
}
.publish-confirm-footer {
    padding: 14px 28px 24px;
    border-top: 1px solid #f0f0f0;
    display: flex;
    gap: 12px;
    justify-content: flex-end;
}
.publish-btn {
    padding: 10px 28px;
    border: none;
    border-radius: 40px;
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.3s ease;
    min-width: 100px;
}
.publish-btn.cancel {
    background: #f3f4f6;
    color: var(--gray);
}
.publish-btn.cancel:hover {
    background: #e5e7eb;
    transform: translateY(-2px);
}
.publish-btn.confirm {
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: white;
    box-shadow: 0 4px 20px rgba(11,31,92,0.3);
}
.publish-btn.confirm:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(11,31,92,0.4);
}
.publish-btn.confirm:active { transform: scale(0.97); }
.publish-btn.confirm.loading {
    opacity: 0.7;
    pointer-events: none;
    position: relative;
    color: transparent !important;
}
.publish-btn.confirm.loading::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 22px;
    height: 22px;
    margin-top: -11px;
    margin-left: -11px;
    border: 3px solid rgba(255,255,255,0.2);
    border-top-color: #ffffff;
    border-radius: 50%;
    animation: btn-spin 0.8s linear infinite;
}
@keyframes btn-spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.btn-primary {
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: white;
    border: none;
    padding: 0.8rem;
    border-radius: 40px;
    cursor: pointer;
    width: 100%;
    font-weight: 600;
    font-size: 0.95rem;
    transition: opacity 0.2s, transform 0.2s;
    margin-top: 0.5rem;
}
.btn-primary:hover:not(:disabled) {
    opacity: 0.9;
    transform: translateY(-1px);
}
.btn-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}
.btn-secondary {
    background: #e5e7eb;
    color: #1f2937;
    border: none;
    padding: 5px 10px;
    border-radius: 30px;
    cursor: pointer;
    font-size: 0.7rem;
    transition: background 0.2s;
}
.btn-secondary:hover { background: #d1d5db; }
.btn-back {
    background: none;
    border: 1px solid #e6e6e6;
    padding: 0.5rem;
    border-radius: 40px;
    cursor: pointer;
    margin-top: 1rem;
    width: 100%;
    transition: all 0.2s ease;
}
.btn-back:hover {
    background: #f3f4f6;
    border-color: #d1d5db;
}
.btn-danger {
    background: var(--danger);
    color: white;
    border: none;
    padding: 0.4rem 0.8rem;
    border-radius: 8px;
    cursor: pointer;
    transition: opacity 0.2s;
}
.btn-danger:hover { opacity: 0.9; }

.create-form {
    background: white;
    padding: 1.8rem;
    border-radius: 18px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.form-group { margin-bottom: 1rem; }
.form-group label {
    display: block;
    margin-bottom: 0.3rem;
    font-weight: 600;
    font-size: 0.8rem;
    color: var(--dark);
}
.form-group input,
.form-group select,
.form-group textarea {
    width: 100%;
    padding: 0.65rem 0.9rem;
    border: 2px solid #e6e6e6;
    border-radius: 10px;
    font-size: 0.9rem;
    transition: border 0.2s, box-shadow 0.2s;
    background: white;
    font-family: inherit;
}
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
    outline: none;
    border-color: #F5B400;
    box-shadow: 0 0 0 4px rgba(245,180,0,0.1);
}
#eventConditions { resize: vertical; min-height: 80px; }

.ticket-types-container {
    background: #f8fafc;
    border-radius: 14px;
    padding: 14px 16px;
    border: 1px solid #e6e6e6;
    margin-bottom: 14px;
}
.ticket-types-title {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--dark);
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 6px;
}
.ticket-types-title i { color: #F5B400; }
.ticket-types-subtitle {
    font-size: 0.75rem;
    color: var(--gray);
    margin-bottom: 12px;
}
.ticket-type-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    border-radius: 10px;
    transition: all 0.2s ease;
    margin-bottom: 8px;
    flex-wrap: wrap;
}
.ticket-type-row:last-child { margin-bottom: 0; }
.ticket-type-row .type-toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    min-width: 90px;
}
.ticket-type-row .type-toggle .type-name {
    font-weight: 600;
    font-size: 0.85rem;
    color: var(--dark);
    white-space: nowrap;
}
.ticket-type-row .type-toggle .type-icon { font-size: 1rem; }
.ticket-type-row .type-price-group {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: 1;
    min-width: 120px;
    transition: all 0.3s ease;
}
.ticket-type-row .type-price-group.hidden { display: none !important; }
.ticket-type-row .type-price-group .price-label {
    font-size: 0.7rem;
    color: var(--gray);
    font-weight: 500;
    white-space: nowrap;
}
.ticket-type-row .type-price-group input[type="number"] {
    width: 100px;
    padding: 5px 8px;
    border: 2px solid #e6e6e6;
    border-radius: 8px;
    font-size: 0.8rem;
    background: white;
    color: var(--dark);
    transition: border-color 0.2s, box-shadow 0.2s;
}
.ticket-type-row .type-price-group input[type="number"]:focus {
    outline: none;
    border-color: #F5B400;
    box-shadow: 0 0 0 4px rgba(245,180,0,0.1);
}
.ticket-type-row .type-price-group .price-suffix {
    font-size: 0.7rem;
    color: var(--gray);
    font-weight: 500;
    white-space: nowrap;
}
.switch {
    position: relative;
    width: 40px;
    height: 22px;
    flex-shrink: 0;
}
.switch input {
    opacity: 0;
    width: 0;
    height: 0;
}
.switch .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: #d1d5db;
    transition: 0.3s;
    border-radius: 34px;
}
.switch .slider:before {
    position: absolute;
    content: "";
    height: 16px;
    width: 16px;
    left: 3px;
    bottom: 3px;
    background: white;
    transition: 0.3s;
    border-radius: 50%;
    box-shadow: 0 1px 4px rgba(0,0,0,0.15);
}
.switch input:checked + .slider {
    background: #0B1F5C;
}
.switch input:checked + .slider:before { transform: translateX(18px); }
.type-status-badge {
    font-size: 0.55rem;
    font-weight: 600;
    text-transform: uppercase;
    padding: 2px 8px;
    border-radius: 12px;
    letter-spacing: 0.3px;
    white-space: nowrap;
}
.type-status-badge.active {
    background: #10b98122;
    color: #10b981;
}
.type-status-badge.inactive {
    background: #ef444422;
    color: #ef4444;
}
.btn-publish-wrapper {
    position: relative;
    width: 100%;
}
.btn-publish-wrapper .btn-primary {
    width: 100%;
    padding: 0.8rem;
    font-size: 0.95rem;
    font-weight: 600;
    border-radius: 40px;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    position: relative;
}
.btn-publish-wrapper .btn-primary:hover:not(.loading):not(:disabled) {
    opacity: 0.9;
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(11,31,92,0.3);
}
.btn-publish-wrapper .btn-primary:active:not(.loading):not(:disabled) { transform: scale(0.97); }
.btn-publish-wrapper .btn-primary:disabled { cursor: not-allowed; }
.btn-publish-wrapper .btn-primary.loading {
    color: transparent !important;
    pointer-events: none;
    cursor: wait;
    opacity: 0.75;
}
.btn-publish-wrapper .btn-primary.loading .btn-text { visibility: hidden; }
.btn-publish-wrapper .btn-primary.loading .btn-icon { visibility: hidden; }
.btn-publish-wrapper .btn-primary.loading::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 24px;
    height: 24px;
    margin-top: -12px;
    margin-left: -12px;
    border: 3px solid rgba(255,255,255,0.2);
    border-top-color: #ffffff;
    border-radius: 50%;
    animation: btn-spin 0.8s linear infinite;
}
.btn-publish-wrapper .btn-primary .btn-icon { font-size: 1rem; }
.btn-publish-wrapper .btn-primary .btn-text { display: inline-block; }

.duration-row-modern {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    background: #f8fafc !important;
    border-radius: 12px !important;
    padding: 4px 4px 4px 12px !important;
    border: 2px solid #e6e6e6 !important;
    transition: border-color 0.2s, box-shadow 0.2s !important;
    width: 100% !important;
}
.duration-row-modern:focus-within {
    border-color: #F5B400 !important;
    box-shadow: 0 0 0 4px rgba(245,180,0,0.1) !important;
}
.duration-row-modern .duration-input-group {
    flex: 1 !important;
    min-width: 60px !important;
}
.duration-row-modern .duration-number-input {
    width: 100% !important;
    padding: 10px 4px 10px 0 !important;
    border: none !important;
    background: transparent !important;
    font-size: 0.95rem !important;
    color: var(--dark) !important;
    outline: none !important;
    font-weight: 600 !important;
}
.duration-row-modern .duration-number-input:focus { outline: none !important; }
.duration-row-modern .duration-number-input::-webkit-inner-spin-button,
.duration-row-modern .duration-number-input::-webkit-outer-spin-button {
    -webkit-appearance: none !important;
    margin: 0 !important;
}
.duration-row-modern .duration-number-input[type="number"] {
    -moz-appearance: textfield !important;
}
.duration-row-modern .duration-select-group {
    flex: 0 0 auto !important;
    min-width: 90px !important;
}
.duration-row-modern .duration-unit-select {
    width: 100% !important;
    padding: 10px 14px 10px 8px !important;
    border: none !important;
    background: transparent !important;
    font-size: 0.9rem !important;
    color: var(--dark) !important;
    cursor: pointer !important;
    outline: none !important;
    appearance: none !important;
    -webkit-appearance: none !important;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E") !important;
    background-repeat: no-repeat !important;
    background-position: right 8px center !important;
    padding-right: 26px !important;
    font-weight: 500 !important;
}
.duration-row-modern .duration-unit-select:focus { outline: none !important; }
.duration-row-modern .duration-unit-select option {
    padding: 8px !important;
    background: white !important;
    color: var(--dark) !important;
}
.duration-help-text {
    font-size: 0.7rem !important;
    color: var(--gray) !important;
    margin-top: 6px !important;
}
.duration-help-text i { color: #F5B400 !important; }

.ticket-seats-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
}
.ticket-seats-item {
    background: #f8fafc;
    border-radius: 12px;
    padding: 14px 16px;
    border: 1px solid #e6e6e6;
    transition: all 0.3s ease;
}
.ticket-seats-item:hover {
    border-color: #F5B400;
    box-shadow: 0 2px 12px rgba(245,180,0,0.08);
}
.ticket-seats-label {
    display: block;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--dark);
    margin-bottom: 6px;
}
.ticket-seats-item input[type="number"] {
    width: 100%;
    padding: 8px 12px;
    border: 2px solid #e6e6e6;
    border-radius: 8px;
    font-size: 0.9rem;
    background: white;
    color: var(--dark);
    transition: border-color 0.2s, box-shadow 0.2s;
}
.ticket-seats-item input[type="number"]:focus {
    outline: none;
    border-color: #F5B400;
    box-shadow: 0 0 0 4px rgba(245,180,0,0.1);
}
.ticket-seats-help {
    font-size: 0.7rem;
    color: var(--gray);
    margin-top: 6px;
}
.ticket-seats-help i { color: #F5B400; }

.hidden-page { display: none; }
.page-content {
    max-width: 700px;
    margin: 2rem auto;
    padding: 1.5rem;
    background: white;
    border-radius: 20px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    overflow: hidden;
}
.profile-page-content {
    max-width: 800px !important;
    padding: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
    margin: 1.5rem auto !important;
}

/* ============================================================
   PROFIL
   ============================================================ */
.profile-header-card {
    background: linear-gradient(145deg, #0f1a3a, #1a2a4a);
    border-radius: 24px;
    padding: 28px 28px 22px;
    display: flex;
    align-items: center;
    gap: 24px;
    box-shadow: 0 8px 40px rgba(11,31,92,0.25);
    position: relative;
    overflow: hidden;
    margin-bottom: 20px;
}
.profile-header-card::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 300px;
    height: 300px;
    background: rgba(245,180,0,0.08);
    border-radius: 50%;
}
.profile-header-card::after {
    content: '';
    position: absolute;
    bottom: -40%;
    left: -10%;
    width: 200px;
    height: 200px;
    background: rgba(255,255,255,0.03);
    border-radius: 50%;
}
.profile-header-avatar {
    flex-shrink: 0;
    position: relative;
    z-index: 1;
}
.profile-avatar-placeholder-large {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    background: rgba(255,255,255,0.15);
    backdrop-filter: blur(10px);
    border: 3px solid rgba(255,255,255,0.25);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.5rem;
    color: white;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    transition: transform 0.3s ease;
}
.profile-avatar-placeholder-large:hover { transform: scale(1.05); }
.profile-avatar-placeholder-large i { filter: drop-shadow(0 2px 8px rgba(0,0,0,0.15)); }
.profile-header-info {
    flex: 1;
    z-index: 1;
    color: white;
}
.profile-header-info h2 {
    font-size: 1.4rem;
    font-weight: 700;
    margin: 0 0 4px 0;
    letter-spacing: -0.3px;
}
.profile-header-info h2 .verified-badge { color: #F5B400; }
.profile-header-info p {
    margin: 2px 0;
    font-size: 0.8rem;
    opacity: 0.85;
    display: flex;
    align-items: center;
    gap: 8px;
}
.profile-header-info p i {
    font-size: 0.7rem;
    opacity: 0.7;
    width: 18px;
}
.profile-badges {
    display: flex;
    gap: 10px;
    margin-top: 8px;
    flex-wrap: wrap;
}
.profile-badge {
    background: rgba(255,255,255,0.12);
    backdrop-filter: blur(8px);
    padding: 3px 12px 3px 8px;
    border-radius: 20px;
    font-size: 0.7rem;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border: 1px solid rgba(255,255,255,0.08);
}
.profile-badge i { font-size: 0.65rem; }
.profile-badge:first-child i { color: #F5B400; }
.profile-badge:last-child i { color: #F5B400; }

.profile-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    margin-bottom: 20px;
    background: #ffffff;
    border-radius: 18px;
    padding: 18px;
    box-shadow: 0 2px 16px rgba(0,0,0,0.06);
    border: 1px solid rgba(0,0,0,0.04);
}
.profile-stats-grid .stat-card {
    background: #f8fafc;
    border-radius: 14px;
    padding: 14px 12px;
    text-align: center;
    transition: all 0.3s ease;
    cursor: pointer;
    border: 1px solid transparent;
    position: relative;
    overflow: hidden;
}
.profile-stats-grid .stat-card::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #0B1F5C, #F5B400);
    opacity: 0;
    transition: opacity 0.3s ease;
}
.profile-stats-grid .stat-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.08);
    border-color: rgba(245,180,0,0.15);
}
.profile-stats-grid .stat-card:hover::after { opacity: 1; }
.profile-stats-grid .stat-card:active { transform: scale(0.97); }
.profile-stats-grid .stat-number {
    font-size: 1.6rem;
    font-weight: 700;
    color: #1a1a2e;
    display: block;
    line-height: 1.2;
    margin-bottom: 2px;
}
.profile-stats-grid .stat-label {
    font-size: 0.65rem;
    color: #6b7280;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
}
.profile-stats-grid .stat-label i {
    font-size: 0.6rem;
    color: #F5B400;
}
.profile-stats-grid .stat-link {
    font-size: 0.55rem;
    color: #0B1F5C;
    font-weight: 600;
    display: block;
    margin-top: 4px;
    opacity: 0;
    transition: opacity 0.3s ease;
}
.profile-stats-grid .stat-card:hover .stat-link { opacity: 1; }

.profile-actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}
.profile-actions .btn-primary {
    flex: 2;
    min-width: 140px;
    margin: 0;
    padding: 12px 20px;
    border-radius: 12px;
    font-weight: 600;
    font-size: 0.9rem;
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    box-shadow: 0 4px 20px rgba(11,31,92,0.25);
    transition: all 0.3s ease;
}
.profile-actions .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(11,31,92,0.35);
}
.profile-actions .btn-primary:active { transform: scale(0.97); }
.profile-actions .btn-primary.disconnect-btn {
    background: #dc2626 !important;
    color: white !important;
}
.profile-actions .btn-primary.disconnect-btn:hover {
    background: #b91c1c !important;
}
.profile-actions .btn-secondary {
    flex: 1;
    min-width: 80px;
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 0.85rem;
    font-weight: 600;
    background: #f1f3f5;
    color: #1a1a2e;
    border: 1px solid #e6e6e6;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
}
.profile-actions .btn-secondary:hover {
    background: #e5e7eb;
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0,0,0,0.06);
}
.profile-actions .btn-secondary:active { transform: scale(0.97); }

.profile-form-section {
    background: #f9fafb;
    border-radius: 16px;
    padding: 20px;
    margin-bottom: 20px;
    border: 1px solid #e6e6e6;
}
.profile-form-section h3 {
    margin-bottom: 12px;
    font-size: 1.1rem;
    color: #1a1a2e;
    display: flex;
    align-items: center;
    gap: 8px;
}
.profile-form-section h3 i { color: #F5B400; }
.profile-form .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}
.profile-form .form-group { margin-bottom: 12px; }
.profile-form .form-group label {
    display: block;
    margin-bottom: 4px;
    font-weight: 600;
    font-size: 0.8rem;
    color: #1f2937;
}
.profile-form .form-group input,
.profile-form .form-group select {
    width: 100%;
    padding: 10px 14px;
    border: 2px solid #e6e6e6;
    border-radius: 10px;
    font-size: 0.9rem;
    transition: border-color 0.2s, box-shadow 0.2s;
    background: white;
    color: #1f2937;
    font-family: inherit;
}
.profile-form .form-group input:focus,
.profile-form .form-group select:focus {
    outline: none;
    border-color: #F5B400;
    box-shadow: 0 0 0 4px rgba(245,180,0,0.1);
}

.input-with-verify {
    display: flex;
    gap: 8px;
    align-items: center;
}
.input-with-verify input { flex: 1; }
.verify-btn {
    background: #0B1F5C;
    color: white;
    border: none;
    padding: 8px 14px;
    border-radius: 8px;
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: opacity 0.2s;
}
.verify-btn:hover { opacity: 0.85; }
.verify-btn.verified {
    background: #10b981;
    pointer-events: none;
}
.verification-status {
    font-size: 0.75rem;
    margin-top: 4px;
    color: #6b7280;
}
.verification-status .success { color: #10b981; }
.verification-status .error { color: #ef4444; }

.profile-form-actions {
    display: flex;
    gap: 12px;
    margin-top: 8px;
    flex-wrap: wrap;
}
.profile-form-actions .btn-primary { flex: 2; margin: 0; }
.profile-form-actions .btn-secondary {
    flex: 1;
    padding: 10px 20px;
    border-radius: 40px;
    border: 2px solid #e6e6e6;
    background: transparent;
    font-weight: 600;
    color: var(--gray);
    cursor: pointer;
    transition: all 0.2s;
}
.profile-form-actions .btn-secondary:hover {
    background: #f3f4f6;
    border-color: #d1d5db;
}

#profileReviewContent {
    background: #f9fafb;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 16px;
}
#profileReviewContent .review-item {
    display: flex;
    justify-content: space-between;
    padding: 6px 0;
    border-bottom: 1px solid #e6e6e6;
}
#profileReviewContent .review-item:last-child { border-bottom: none; }
#profileReviewContent .review-label {
    color: #6b7280;
    font-weight: 500;
}
#profileReviewContent .review-value {
    color: #1a1a2e;
    font-weight: 600;
}
body.dark-mode #profileReviewContent {
    background: #2d3748;
}
body.dark-mode #profileReviewContent .review-item {
    border-bottom-color: #4b5563;
}
body.dark-mode #profileReviewContent .review-label {
    color: #9ca3af;
}
body.dark-mode #profileReviewContent .review-value {
    color: #f3f4f6;
}

/* ============================================================
   MY EVENTS
   ============================================================ */
.my-events-container {
    padding: 0.5rem 5% 2rem;
    max-width: 1400px;
    margin: 0 auto;
}
.my-events-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 24px;
    max-width: 1400px;
    margin: 0 auto;
}
.my-event-card-modern {
    background: #ffffff;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    border: 1px solid rgba(0,0,0,0.04);
    transition: all 0.4s cubic-bezier(0.25,0.46,0.45,0.94);
    position: relative;
    cursor: default;
}
.my-event-card-modern:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 48px rgba(0,0,0,0.12);
    border-color: rgba(245,180,0,0.15);
}
.my-event-card-modern .event-image-wrapper {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: #f3f4f6;
}
.my-event-card-modern .event-image-wrapper .event-image {
    width: 100%;
    height: 100%;
    object-fit: contain;
    transition: transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94);
    background: #1a1a2e;
}
.my-event-card-modern:hover .event-image-wrapper .event-image { transform: scale(1.02); }
.my-event-card-modern .event-status-badge-modern {
    position: absolute;
    top: 14px;
    left: 14px;
    padding: 5px 14px;
    border-radius: 30px;
    font-size: 0.6rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    z-index: 2;
    background: rgba(16,185,129,0.92);
    color: white;
    backdrop-filter: blur(4px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}
.my-event-card-modern .event-status-badge-modern.sold-out {
    background: rgba(239,68,68,0.92);
}
.my-event-card-modern .event-status-badge-modern.draft {
    background: rgba(245,180,0,0.92);
}
.my-event-card-modern .event-status-badge-modern.ended {
    background: rgba(107,114,128,0.92);
}
.my-event-card-modern .event-body-modern {
    padding: 18px 20px 20px;
}
.my-event-card-modern .event-title-modern {
    font-size: 1.05rem;
    font-weight: 700;
    color: #1a1a2e;
    line-height: 1.3;
    margin-bottom: 10px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
.my-event-card-modern .event-details-modern {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px 14px;
    background: #f8fafc;
    padding: 12px 14px;
    border-radius: 10px;
    margin: 6px 0 12px;
}
.my-event-card-modern .event-details-modern .detail-item-modern {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.75rem;
    color: #4b5563;
}
.my-event-card-modern .event-details-modern .detail-item-modern i {
    color: #F5B400;
    font-size: 0.7rem;
    width: 14px;
    text-align: center;
    flex-shrink: 0;
}
.my-event-card-modern .event-details-modern .detail-item-modern .detail-label {
    font-weight: 500;
    color: #9ca3af;
    font-size: 0.6rem;
    text-transform: uppercase;
    letter-spacing: 0.3px;
}
.my-event-card-modern .event-details-modern .detail-item-modern .detail-value {
    font-weight: 600;
    color: #1a1a2e;
}
.my-event-card-modern .event-footer-modern {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 12px;
    border-top: 1px solid #f0f0f0;
    gap: 10px;
    flex-wrap: wrap;
}
.my-event-card-modern .event-footer-modern .event-stats-modern {
    display: flex;
    gap: 14px;
    font-size: 0.7rem;
    color: #6b7280;
}
.my-event-card-modern .event-footer-modern .event-stats-modern span {
    display: flex;
    align-items: center;
    gap: 4px;
}
.my-event-card-modern .event-footer-modern .event-stats-modern i {
    font-size: 0.65rem;
    color: #F5B400;
}
.my-event-card-modern .event-actions-modern {
    display: flex;
    gap: 6px;
}
.my-event-card-modern .btn-edit-modern {
    background: linear-gradient(135deg, #F5B400, #D89C00);
    color: #1a1a2e;
    border: none;
    padding: 6px 16px;
    border-radius: 30px;
    font-size: 0.7rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 6px;
}
.my-event-card-modern .btn-edit-modern:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(245,180,0,0.3);
}
.my-event-card-modern .btn-edit-modern:active { transform: scale(0.95); }
.my-event-card-modern .btn-edit-modern i { font-size: 0.65rem; }
body.dark-mode .my-event-card-modern {
    background: #1f2937;
    border-color: #374151;
}
body.dark-mode .my-event-card-modern .event-title-modern { color: #f3f4f6; }
body.dark-mode .my-event-card-modern .event-details-modern { background: #2d3748; }
body.dark-mode .my-event-card-modern .event-details-modern .detail-item-modern { color: #d1d5db; }
body.dark-mode .my-event-card-modern .event-details-modern .detail-item-modern .detail-value { color: #f3f4f6; }
body.dark-mode .my-event-card-modern .event-footer-modern { border-top-color: #374151; }
body.dark-mode .my-event-card-modern .event-footer-modern .event-stats-modern { color: #9ca3af; }

/* ============================================================
   CHAT WIDGET
   ============================================================ */
.chat-widget {
    position: fixed;
    bottom: 135px;
    right: 16px;
    width: 300px;
    background: white;
    border-radius: 18px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.2);
    display: none;
    flex-direction: column;
    overflow: hidden;
    z-index: 9997;
}
.chat-widget.open { display: flex; }
.chat-header {
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: white;
    padding: 10px 14px;
    display: flex;
    justify-content: space-between;
}
.chat-messages {
    height: 260px;
    overflow-y: auto;
    padding: 10px;
    background: #f9fafb;
}
.chat-message { margin-bottom: 8px; }
.chat-message.user { text-align: right; }
.message-bubble {
    display: inline-block;
    padding: 6px 12px;
    border-radius: 16px;
    max-width: 85%;
    font-size: 0.8rem;
}
.chat-message.user .message-bubble {
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: white;
}
.chat-message.support .message-bubble {
    background: white;
    color: #1f2937;
    box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}
.message-time {
    font-size: 0.55rem;
    color: var(--gray);
    margin-top: 4px;
    display: block;
}
.chat-input-area {
    display: flex;
    padding: 10px;
    gap: 6px;
    border-top: 1px solid #e6e6e6;
}
.chat-input-area input {
    flex: 1;
    padding: 8px 12px;
    border: 1px solid #e6e6e6;
    border-radius: 25px;
    font-size: 0.8rem;
}
.chat-input-area input:focus {
    outline: none;
    border-color: #F5B400;
}
.chat-input-area button {
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: white;
    border: none;
    border-radius: 25px;
    padding: 0 14px;
    cursor: pointer;
    transition: opacity 0.2s;
}
.chat-input-area button:hover { opacity: 0.9; }

/* ============================================================
   GALLERY
   ============================================================ */
.gallery-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.95);
    z-index: 5000;
    display: none;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}
.gallery-modal.show { display: flex; }
.gallery-modal img {
    max-width: 90%;
    max-height: 80%;
    object-fit: contain;
    border-radius: 8px;
}
.gallery-close {
    position: absolute;
    top: 20px;
    right: 30px;
    color: white;
    font-size: 2rem;
    cursor: pointer;
}
.gallery-nav {
    position: absolute;
    bottom: 20px;
    display: flex;
    gap: 20px;
}
.gallery-nav button {
    background: rgba(255,255,255,0.2);
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 30px;
    cursor: pointer;
    transition: background 0.2s;
}
.gallery-nav button:hover { background: rgba(255,255,255,0.3); }

/* ============================================================
   ADMIN
   ============================================================ */
.admin-content {
    max-width: 1000px !important;
}
.admin-subtitle {
    color: var(--gray);
    margin-bottom: 16px;
}
.admin-session-timer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #1f2937;
    padding: 8px 14px;
    border-radius: 12px;
    margin-bottom: 16px;
    color: #f3f4f6;
    flex-wrap: wrap;
    gap: 8px;
}
.admin-session-timer span { font-size: 0.8rem; }
.admin-session-timer #adminSessionTimer {
    font-weight: 700;
    font-size: 1rem;
    color: #F5B400;
    font-family: monospace;
}
.admin-logout-btn {
    background: #ef4444;
    color: white;
    border: none;
    padding: 5px 14px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.75rem;
    transition: opacity 0.2s;
}
.admin-logout-btn:hover { opacity: 0.85; }
.admin-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin: 16px 0;
}
.admin-stats .stat-card {
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: white;
    padding: 16px;
    border-radius: 14px;
    text-align: center;
}
.admin-stats .stat-card h3 { font-size: 0.75rem; opacity: 0.9; }
.admin-stats .stat-card p { font-size: 1.6rem; font-weight: bold; }

.sync-indicator-wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin: 16px 0;
    padding: 12px 16px;
    background: #f8fafc;
    border-radius: 12px;
    border: 1px solid #e6e6e6;
}
.sync-indicator {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: 20px;
    background: #f1f3f5;
    font-size: 0.8rem;
    font-weight: 500;
    color: #1f2937;
}
.sync-indicator .sync-icon { font-size: 1rem; }
.sync-indicator .sync-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #6b7280;
    transition: background 0.3s ease;
}
.sync-indicator.success .sync-dot { background: #10b981; }
.sync-indicator.success .sync-icon { color: #10b981; }
.sync-indicator.error .sync-dot { background: #ef4444; }
.sync-indicator.error .sync-icon { color: #ef4444; }
.sync-indicator.syncing .sync-dot {
    background: #f59e0b;
    animation: pulse-dot 0.8s ease-in-out infinite;
}
.sync-indicator.syncing .sync-icon { color: #f59e0b; }
@keyframes pulse-dot {
    0%,100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.5); opacity: 0.6; }
}
.admin-refresh-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 20px;
    background: #0B1F5C;
    color: white;
    border: none;
    border-radius: 30px;
    font-weight: 600;
    font-size: 0.85rem;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 2px 12px rgba(11,31,92,0.25);
}
.admin-refresh-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 24px rgba(11,31,92,0.35);
}
.admin-refresh-btn:active:not(:disabled) { transform: scale(0.96); }
.admin-refresh-btn:disabled {
    opacity: 0.7;
    cursor: wait;
    transform: none !important;
}
.admin-refresh-btn i { font-size: 0.9rem; }

.admin-tabs {
    display: flex;
    gap: 4px;
    margin: 16px 0 12px 0;
    border-bottom: 2px solid #e6e6e6;
    padding-bottom: 2px;
    flex-wrap: wrap;
}
.admin-tab {
    padding: 6px 14px;
    border: none;
    background: none;
    cursor: pointer;
    font-weight: 500;
    font-size: 0.8rem;
    color: var(--gray);
    border-radius: 8px 8px 0 0;
    transition: all 0.2s;
}
.admin-tab:hover {
    color: var(--dark);
    background: #f3f4f6;
}
.admin-tab.active {
    color: #F5B400;
    border-bottom: 3px solid #F5B400;
}
.admin-tab-content {
    display: none;
    padding: 12px 0;
}
.admin-tab-content.active { display: block; }

.admin-actions {
    display: flex;
    gap: 10px;
    margin-bottom: 12px;
    flex-wrap: wrap;
}
.admin-event-item {
    background: #f3f4f6;
    padding: 10px 14px;
    border-radius: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
    flex-wrap: wrap;
    gap: 6px;
}
.admin-event-item .event-info {
    flex: 1;
    padding: 0;
    gap: 0;
}
.admin-event-item .event-info strong { font-size: 0.9rem; }
.admin-event-item .event-info small {
    color: var(--gray);
    font-size: 0.75rem;
    display: block;
}
.admin-event-item .event-actions {
    display: flex;
    gap: 6px;
}
.admin-delete-btn {
    background: var(--danger);
    color: white;
    border: none;
    padding: 4px 12px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.7rem;
    transition: opacity 0.2s;
}
.admin-delete-btn:hover { opacity: 0.85; }

.admin-upload-box {
    position: relative;
    border: 2px dashed #e6e6e6;
    border-radius: 12px;
    padding: 24px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
    background: #f9fafb;
    min-height: 140px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}
.admin-upload-box:hover {
    border-color: #F5B400;
    background: #fef8f0;
}
.admin-upload-box .upload-icon {
    font-size: 2.2rem;
    color: var(--gray);
    margin-bottom: 6px;
}
.admin-upload-box p {
    color: var(--gray);
    font-size: 0.85rem;
    margin: 0;
}
.admin-upload-box input[type="file"] {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
}
.admin-upload-box .preview-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 10px;
    background: #1a1a2e;
}
.admin-upload-box.has-image {
    border-style: solid;
    border-color: var(--success);
    background: transparent;
    min-height: 180px;
}
.admin-upload-box.has-image .upload-icon,
.admin-upload-box.has-image p { display: none; }

#adminSlidesList { margin-top: 12px; }
.admin-slide-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px;
    background: #f9fafb;
    border-radius: 10px;
    margin-bottom: 8px;
    border: 1px solid #e6e6e6;
}
.admin-slide-item .slide-preview {
    width: 70px;
    height: 45px;
    border-radius: 6px;
    object-fit: contain;
    flex-shrink: 0;
    background: #e5e7eb;
}
.admin-slide-item .slide-info { flex: 1; }
.admin-slide-item .slide-info h4 { font-size: 0.85rem; margin-bottom: 2px; }
.admin-slide-item .slide-info p {
    font-size: 0.7rem;
    color: var(--gray);
    margin: 0;
}
.admin-slide-item .slide-actions {
    display: flex;
    gap: 6px;
}
.admin-slide-item .slide-actions button {
    padding: 3px 10px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.7rem;
    transition: opacity 0.2s;
}
.admin-slide-item .slide-actions .edit-btn {
    background: #F5B400;
    color: #1a1a2e;
}
.admin-slide-item .slide-actions .delete-btn {
    background: var(--danger);
    color: white;
}
.admin-slide-item .slide-actions button:hover { opacity: 0.8; }

.admin-users-filters { margin-bottom: 12px; }
.admin-users-filters input {
    width: 100%;
    padding: 8px 12px;
    border: 2px solid #e6e6e6;
    border-radius: 10px;
    font-size: 0.85rem;
}
.admin-users-filters input:focus {
    outline: none;
    border-color: #F5B400;
}
#adminUsersList { overflow-x: auto; }
#adminUsersList table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.8rem;
}
#adminUsersList th,
#adminUsersList td {
    padding: 8px 10px;
    text-align: left;
    border-bottom: 1px solid #e6e6e6;
}
#adminUsersList th {
    background: #f3f4f6;
    font-weight: 600;
}
#adminLogsList {
    max-height: 450px;
    overflow-y: auto;
}
.admin-log-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 12px;
    background: #f9fafb;
    border-radius: 8px;
    margin-bottom: 4px;
    border-left: 3px solid #F5B400;
    font-size: 0.8rem;
}
.admin-log-item .log-time {
    color: var(--gray);
    font-size: 0.7rem;
}
.admin-log-item .log-user { font-weight: 600; }
.admin-log-item .log-action { color: var(--primary-dark); }

.admin-settings hr {
    border-color: #e6e6e6;
    margin: 16px 0;
}
.admin-settings p {
    margin: 4px 0;
    font-size: 0.85rem;
}
.admin-settings .btn-primary {
    width: auto;
    padding: 8px 24px;
}
#adminPasswordMessage {
    margin-top: 8px;
    font-size: 0.85rem;
}

/* ============================================================
   PAGE DE DÉTAIL – ALIGNEMENT ET POLICE RÉDUITE
   ============================================================ */
.event-detail-grid .grid-item {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 10px;
    font-size: 0.85rem;
}

.event-detail-grid .grid-item .price-label-badge,
.event-detail-grid .grid-item .tickets-label-badge {
    font-size: 0.6rem !important;
    padding: 1px 8px !important;
}

.event-detail-grid .grid-item .price-amount-green {
    font-size: 0.9rem !important;
}

.event-detail-grid .grid-item .price-currency-gray {
    font-size: 0.9rem !important;
}

.event-detail-grid .grid-item .ticket-type {
    font-size: 0.85rem;
}

.event-detail-grid {
    grid-template-columns: 1fr 1fr;
    gap: 8px 16px;
}

.event-detail-body {
    font-size: 0.9rem;
}

.event-detail-body .event-detail-about p {
    font-size: 0.9rem;
}

.event-detail-body .event-detail-conditions ul li {
    font-size: 0.8rem;
}

.event-detail-meta {
    font-size: 0.75rem;
}

.detail-buy-btn {
    font-size: 0.9rem;
    padding: 10px;
}

.event-detail-grid .grid-item span {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px 8px;
}

/* ============================================================
   DARK MODE ADAPTATIONS (compléments généraux)
   ============================================================ */
body.dark-mode .header {
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
}
body.dark-mode .header .logo { color: white; }
body.dark-mode .header .back-btn { background: rgba(255,255,255,0.15); }
body.dark-mode .header .back-btn:hover { background: rgba(255,255,255,0.3); }
body.dark-mode .sidebar,
body.dark-mode .event-card-classic,
body.dark-mode .event-card,
body.dark-mode .page-content,
body.dark-mode .ticket-card,
body.dark-mode .create-form,
body.dark-mode .modal-content,
body.dark-mode .admin-event-item,
body.dark-mode .admin-slide-item,
body.dark-mode .quantity-popup-content,
body.dark-mode .publish-confirm-professional,
body.dark-mode .my-event-card {
    background-color: #1f2937;
    color: #f3f4f6;
}
body.dark-mode .event-card-classic .event-title-classic { color: #f3f4f6; }
body.dark-mode .event-card-classic .event-desc-classic { color: #9ca3af; }
body.dark-mode .event-card-classic .info-grid-classic {
    background: #2d3748;
    color: #d1d5db;
}
body.dark-mode .event-card-classic .card-footer-classic { border-top-color: #374151; }
body.dark-mode .event-card-classic .poster-wrapper-classic { background: #374151; }
body.dark-mode .event-card-classic .event-organizer-classic {
    color: #d1d5db;
    border-top-color: #374151;
}
body.dark-mode .event-card-classic .event-organizer-classic .org-icon { color: #d1d5db !important; }
body.dark-mode .ticket-types-container {
    background: #2d3748;
    border-color: #4b5563;
}
body.dark-mode .switch .slider { background: #4b5563; }
body.dark-mode .type-status-badge.active {
    background: #10b98133;
    color: #6ee7b7;
}
body.dark-mode .type-status-badge.inactive {
    background: #ef444433;
    color: #fca5a5;
}
body.dark-mode .sidebar-notif-icon-top {
    background: rgba(255,255,255,0.1);
    border-color: #4b5563;
    color: #f3f4f6;
}
body.dark-mode .sidebar-notif-icon-top:hover {
    background: rgba(255,255,255,0.2);
    border-color: #F5B400;
}
body.dark-mode .sidebar-notif-icon-top .sidebar-notif-badge { border-color: #1f2937; }
body.dark-mode .publish-summary { background: #2d3748; }
body.dark-mode .publish-summary-item { border-bottom-color: #374151; }
body.dark-mode .publish-label { color: #9ca3af; }
body.dark-mode .publish-value { color: #f3f4f6; }
body.dark-mode .publish-confirm-header { border-bottom-color: #374151; }
body.dark-mode .publish-confirm-footer { border-top-color: #374151; }
body.dark-mode .publish-btn.cancel {
    background: #374151;
    color: #9ca3af;
}
body.dark-mode .publish-btn.cancel:hover { background: #4b5563; }
body.dark-mode .success-popup-content.success-blue {
    background: linear-gradient(145deg, #1f2937, #1a2332);
    border-color: rgba(245,180,0,0.2);
}
body.dark-mode .success-ticket-blue { background: #1a2332; }
body.dark-mode .success-ticket-blue .ticket-label { color: #9ca3af; }
body.dark-mode .success-ticket-blue .ticket-value { color: #f3f4f6; }
body.dark-mode .success-popup-content h3 { color: #f3f4f6; }
body.dark-mode .success-popup-content p { color: #9ca3af; }
body.dark-mode .hero { background: #111827; }
body.dark-mode .hero-content-bottom { background: #111827; }
body.dark-mode .hero-text h1 { color: #f3f4f6; }
body.dark-mode .hero-text p { color: #9ca3af; }
body.dark-mode .filter-chip,
body.dark-mode .filter-country-select {
    background-color: #374151;
    border-color: #4b5563;
}
body.dark-mode .filter-country-select label { color: #f3f4f6; }
body.dark-mode .filter-country-select select {
    background-color: #374151;
    color: #f3f4f6;
    border-color: #4b5563;
}
body.dark-mode .filter-chip.active {
    background: #F5B400 !important;
    color: #0B1F5C !important;
    border-color: #F5B400 !important;
}
body.dark-mode .filter-chip {
    background: #ffffff !important;
    color: #0B1F5C !important;
    border-color: #0B1F5C !important;
}
body.dark-mode input,
body.dark-mode select,
body.dark-mode textarea {
    background-color: #374151;
    color: #f3f4f6;
    border-color: #4b5563;
}
body.dark-mode .upload-box-modern {
    background: #2d3748;
    border-color: #4b5563;
}
body.dark-mode .upload-box-modern:hover {
    background: #374151;
    border-color: #F5B400;
}
body.dark-mode .upload-icon-modern { color: #6b7280; }
body.dark-mode .upload-text { color: #9ca3af; }
body.dark-mode .upload-text span { color: #6b7280; }
body.dark-mode .upload-help { color: #9ca3af; }
body.dark-mode .progress-bar { background: #4b5563; }
body.dark-mode .progress-text { color: #9ca3af; }
body.dark-mode .upload-box-modern.has-image { border-color: #10b981; }
body.dark-mode .sidebar-item { color: #c8d4e6; }
body.dark-mode .sidebar-item:hover {
    background: #0B1F5C;
    color: white;
}
body.dark-mode .sidebar-social {
    background: #1f2937;
    border-top-color: #374151;
}
body.dark-mode .social-link {
    background: #374151;
    color: #9ca3af;
    border-color: #4b5563;
}
body.dark-mode .social-link:hover {
    background: #0B1F5C;
    color: white;
    border-color: transparent;
}
body.dark-mode .admin-session-timer { background: #374151; }
body.dark-mode .admin-tabs { border-bottom-color: #374151; }
body.dark-mode .admin-tab { color: #9ca3af; }
body.dark-mode .admin-tab:hover {
    color: #f3f4f6;
    background: #374151;
}
body.dark-mode .admin-tab.active {
    color: #F5B400;
    border-bottom-color: #F5B400;
}
body.dark-mode .admin-event-item { background: #374151; }
body.dark-mode .admin-log-item { background: #374151; }
body.dark-mode .admin-users-filters input {
    background: #374151;
    color: #f3f4f6;
    border-color: #4b5563;
}
body.dark-mode #adminUsersList th { background: #374151; }
body.dark-mode #adminUsersList td { border-bottom-color: #374151; }
body.dark-mode .admin-settings hr { border-color: #374151; }
body.dark-mode .betix-footer {
    background: linear-gradient(145deg, #0b1120, #0f1a2e);
}
body.dark-mode .betix-footer .footer-col h4 { color: #ffffff; }
body.dark-mode .betix-footer .footer-col ul li a { color: #a0b4cc; }
body.dark-mode .betix-footer .footer-col ul li a:hover { color: #ffffff; }
body.dark-mode .quantity-popup-content h3 { color: #f3f4f6; }
body.dark-mode #quantityEventTitle { color: #F5B400; }
body.dark-mode #quantityEventInfo { color: #9ca3af; }
body.dark-mode .qty-btn {
    background: #374151;
    border-color: #4b5563;
    color: #f3f4f6;
}
body.dark-mode .qty-btn:hover {
    border-color: #F5B400;
    background: linear-gradient(135deg, #F5B400, #D89C00);
    color: white;
}
body.dark-mode #ticketQuantity {
    background: #374151;
    border-color: #4b5563;
    color: #f3f4f6;
}
body.dark-mode #ticketQuantity:focus { border-color: #F5B400; }
body.dark-mode .profile-stats-grid {
    background: #1f2937;
    border-color: #374151;
}
body.dark-mode .profile-stats-grid .stat-card { background: #2d3748; }
body.dark-mode .profile-stats-grid .stat-number { color: #f3f4f6; }
body.dark-mode .profile-stats-grid .stat-label { color: #9ca3af; }
body.dark-mode .profile-stats-grid .stat-link { color: #F5B400; }
body.dark-mode .profile-header-card {
    background: linear-gradient(145deg, #0B1F5C, #1a2a4a);
}
body.dark-mode .sidebar-avatar {
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
}
body.dark-mode #notificationsList .notification-item { background: #2d3748; }
body.dark-mode #notificationsList .notification-item .notif-content .notif-msg { color: #f3f4f6; }
body.dark-mode #notificationsList .notification-item.unread {
    background: #1a2332;
    border-left-color: #F5B400;
}
body.dark-mode .ticket-card {
    background: #1f2937;
    border-color: #374151;
}
body.dark-mode .ticket-card .ticket-title { color: #f3f4f6; }
body.dark-mode .ticket-card .ticket-subtitle { color: #9ca3af; }
body.dark-mode .ticket-card .ticket-info-grid { background: #2d3748; }
body.dark-mode .ticket-card .ticket-info-grid .info-item .label { color: #9ca3af; }
body.dark-mode .ticket-card .ticket-info-grid .info-item .value { color: #f3f4f6; }
body.dark-mode .ticket-card .ticket-footer { border-top-color: #374151; }
body.dark-mode .ticket-card .ticket-footer .ticket-participant { color: #9ca3af; }
body.dark-mode .ticket-card .ticket-footer .ticket-participant strong { color: #4fc3f7; }
body.dark-mode .ticket-card .btn-download-ticket {
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
}
body.dark-mode .ticket-card .btn-download-ticket:hover { background: #0a1a4f; }

body.dark-mode .profile-form-section {
    background: #1f2937;
    border-color: #374151;
}
body.dark-mode .profile-form-section h3 {
    color: #f3f4f6;
}
body.dark-mode .profile-form .form-group label {
    color: #d1d5db;
}
body.dark-mode .profile-form .form-group input,
body.dark-mode .profile-form .form-group select {
    background: #374151;
    color: #f3f4f6;
    border-color: #4b5563;
}
body.dark-mode .profile-form .form-group input:focus,
body.dark-mode .profile-form .form-group select:focus {
    border-color: #F5B400;
    box-shadow: 0 0 0 4px rgba(245,180,0,0.1);
}
body.dark-mode #profileSaveMessage {
    color: #34d399;
}
body.dark-mode #profileReviewContent {
    background: #2d3748;
}
body.dark-mode #profileReviewContent .review-item {
    border-bottom-color: #4b5563;
}
body.dark-mode #profileReviewContent .review-label {
    color: #9ca3af;
}
body.dark-mode #profileReviewContent .review-value {
    color: #f3f4f6;
}
body.dark-mode .verify-btn {
    background: #0a1a4f;
}
body.dark-mode .verify-btn.verified {
    background: #0d9488;
}
body.dark-mode .ticket-preview-container {
    background: #1f2937;
    border-color: #374151;
}
body.dark-mode .ticket-preview-container .ticket-body .event-info h2 {
    color: #f3f4f6;
}
body.dark-mode .ticket-preview-container .ticket-body .event-info .description {
    color: #d1d5db;
}
body.dark-mode .ticket-preview-container .ticket-body .event-info .details-grid {
    color: #e5e7eb;
}
body.dark-mode .ticket-preview-container .ticket-body .event-info .details-grid .label {
    color: #9ca3af;
}
body.dark-mode .ticket-preview-container .ticket-footer {
    border-top-color: #374151;
}
body.dark-mode .ticket-preview-container .ticket-order-info {
    border-top-color: #374151;
    color: #6b7280;
}
body.dark-mode .ticket-preview-container .ticket-header {
    border-bottom-color: #F5B400;
}
body.dark-mode .ticket-actions .btn-view {
    background: #0a1a4f;
}
body.dark-mode .ticket-actions .btn-pdf {
    background: #dc2626;
}
body.dark-mode .ticket-actions .btn-png {
    background: #0d9488;
}
body.dark-mode .ticket-actions .btn-share {
    background: #2563eb;
}

/* ============================================================
   PAGE DE DÉTAIL D'ÉVÉNEMENT – DESIGN ÉPURÉ ET PROFESSIONNEL
   ============================================================ */
.event-detail-modal .modal-content {
    max-width: 700px;
    width: 95%;
    padding: 0;
    border-radius: 28px;
    overflow: hidden;
    background: #ffffff;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.25);
}
.event-detail-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 24px;
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: white;
    position: sticky;
    top: 0;
    z-index: 10;
}
.event-detail-header .back-btn-detail,
.event-detail-header .modal-close-detail {
    background: rgba(255, 255, 255, 0.15);
    border: none;
    color: white;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    transition: all 0.2s;
}
.event-detail-header .back-btn-detail:hover,
.event-detail-header .modal-close-detail:hover {
    background: rgba(255, 255, 255, 0.3);
}
.event-detail-header .detail-title {
    font-size: 1.1rem;
    font-weight: 700;
    flex: 1;
    margin: 0 12px;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.event-detail-header .detail-category {
    font-size: 0.7rem;
    background: rgba(255, 255, 255, 0.2);
    padding: 4px 12px;
    border-radius: 20px;
    font-weight: 500;
    letter-spacing: 0.5px;
    text-transform: uppercase;
}

.event-detail-body {
    padding: 20px 24px 16px;
    max-height: 65vh;
    overflow-y: auto;
}

.event-detail-about {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #4b5563;
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px solid #e5e7eb;
}

.event-detail-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px 20px;
    background: #f9fafb;
    padding: 16px 18px;
    border-radius: 12px;
    margin-bottom: 20px;
    border: 1px solid #e5e7eb;
}

.event-detail-grid .grid-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.85rem;
    color: #1f2937;
}

.event-detail-grid .grid-item i {
    width: 18px;
    text-align: center;
    color: #F5B400;
    font-size: 0.9rem;
}

.event-detail-conditions {
    margin-bottom: 20px;
}

.event-detail-conditions h4 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #1a1a2e;
    margin-bottom: 6px;
}

.event-detail-conditions ul {
    padding-left: 20px;
    margin: 4px 0;
}

.event-detail-conditions ul li {
    font-size: 0.85rem;
    color: #4b5563;
    margin-bottom: 4px;
}

.event-detail-conditions p {
    font-size: 0.85rem;
    color: #4b5563;
}

.event-detail-meta {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 12px;
    border-top: 1px solid #e5e7eb;
    font-size: 0.8rem;
    color: #6b7280;
}

.event-detail-meta span {
    display: flex;
    align-items: center;
    gap: 6px;
}

.event-detail-meta i {
    color: #F5B400;
}

.detail-buy-btn {
    width: 100%;
    padding: 14px;
    border: none;
    border-radius: 8px;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: #fff;
    transition: all 0.3s ease;
    box-shadow: 0 4px 16px rgba(11,31,92,0.15);
}
.detail-buy-btn:hover {
    opacity: 0.95;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(11,31,92,0.25);
}
.detail-buy-btn:active {
    transform: scale(0.97);
}

body.dark-mode .event-detail-about {
    color: #d1d5db;
    border-bottom-color: #374151;
}

body.dark-mode .event-detail-grid {
    background: #2d3748;
    border-color: #4b5563;
}

body.dark-mode .event-detail-grid .grid-item {
    color: #e5e7eb;
}

body.dark-mode .event-detail-conditions h4 {
    color: #f3f4f6;
}

body.dark-mode .event-detail-conditions ul li,
body.dark-mode .event-detail-conditions p {
    color: #d1d5db;
}

body.dark-mode .event-detail-meta {
    border-top-color: #374151;
    color: #9ca3af;
}

/* ============================================================
   STAGGERED ANIMATION
   ============================================================ */
.stagger-item {
    opacity: 0;
    transform: translateY(20px);
    animation: fadeInUp 0.5s ease forwards;
}

@keyframes fadeInUp {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
.toast-notification {
    position: fixed;
    bottom: 100px;
    right: 20px;
    max-width: 380px;
    background: #ffffff;
    border-radius: 16px;
    padding: 16px 20px;
    box-shadow: 0 12px 40px rgba(0,0,0,0.18);
    display: flex;
    align-items: center;
    gap: 14px;
    z-index: 99999;
    transform: translateY(120px);
    opacity: 0;
    transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    border-left: 6px solid #10b981;
}
.toast-notification.show {
    transform: translateY(0);
    opacity: 1;
}
.toast-notification .toast-icon {
    font-size: 1.8rem;
    color: #10b981;
    flex-shrink: 0;
}
.toast-notification .toast-content {
    flex: 1;
}
.toast-notification .toast-title {
    font-weight: 700;
    font-size: 1rem;
    color: #1a1a2e;
    margin-bottom: 2px;
}
.toast-notification .toast-message {
    font-size: 0.85rem;
    color: #4b5563;
    line-height: 1.4;
}
.toast-notification .toast-close {
    background: none;
    border: none;
    color: #9ca3af;
    cursor: pointer;
    font-size: 1.2rem;
    padding: 0 4px;
    transition: color 0.2s;
}
.toast-notification .toast-close:hover {
    color: #1f2937;
}
.toast-notification.toast-error {
    border-left-color: #ef4444;
}
.toast-notification.toast-error .toast-icon {
    color: #ef4444;
}
.toast-notification.toast-info {
    border-left-color: #3b82f6;
}
.toast-notification.toast-info .toast-icon {
    color: #3b82f6;
}
body.dark-mode .toast-notification {
    background: #1f2937;
    box-shadow: 0 12px 40px rgba(0,0,0,0.4);
}
body.dark-mode .toast-notification .toast-title {
    color: #f3f4f6;
}
body.dark-mode .toast-notification .toast-message {
    color: #d1d5db;
}
body.dark-mode .toast-notification .toast-close {
    color: #6b7280;
}
body.dark-mode .toast-notification .toast-close:hover {
    color: #f3f4f6;
}

/* ============================================================
   NOTIFICATIONS STYLE MESSAGES (AJOUT)
   ============================================================ */
#notificationsList {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.notification-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 14px;
    background: #f9fafb;
    border-left: 4px solid #e5e7eb;
    transition: all 0.2s ease;
    cursor: default;
}
.notification-item.unread {
    background: #f0f7ff;
    border-left-color: #3b82f6;
}
.notification-item:hover {
    transform: translateX(4px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.06);
}
.notification-item .notif-icon {
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
}
.notification-item.type-purchase .notif-icon { background: #3b82f6; }
.notification-item.type-event .notif-icon { background: #f59e0b; }
.notification-item.type-info .notif-icon { background: #10b981; }
.notification-item.type-warning .notif-icon { background: #ef4444; }
.notification-item.type-success .notif-icon { background: #10b981; }
.notification-item .notif-content {
    flex: 1;
    min-width: 0;
}
.notification-item .notif-msg {
    font-size: 0.9rem;
    color: #1f2937;
    font-weight: 500;
    word-break: break-word;
}
.notification-item .notif-time {
    font-size: 0.7rem;
    color: #6b7280;
    margin-top: 2px;
}
.notification-item .notif-delete-btn {
    background: none;
    border: none;
    cursor: pointer;
    color: #6b7280;
    font-size: 0.9rem;
    padding: 4px;
    flex-shrink: 0;
    transition: color 0.2s;
}
.notification-item .notif-delete-btn:hover {
    color: #ef4444;
}
.notification-empty {
    text-align: center;
    padding: 40px 20px;
    color: #6b7280;
}
.notification-empty i {
    font-size: 2.5rem;
    opacity: 0.3;
    margin-bottom: 12px;
    display: block;
}
body.dark-mode .notification-item {
    background: #1f2937;
    border-left-color: #4b5563;
}
body.dark-mode .notification-item.unread {
    background: #1a2332;
    border-left-color: #3b82f6;
}
body.dark-mode .notification-item .notif-msg {
    color: #f3f4f6;
}
body.dark-mode .notification-item .notif-time {
    color: #9ca3af;
}
body.dark-mode .notification-item .notif-icon {
    background: #374151;
}
body.dark-mode .notification-item .notif-delete-btn {
    color: #9ca3af;
}
body.dark-mode .notification-item .notif-delete-btn:hover {
    color: #ef4444;
}

/* ============================================================
   TRANSACTION PROCESSED POPUP – version modale centrée
   ============================================================ */
.transaction-processed-popup {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(4px);
    z-index: 99999 !important;
    justify-content: center;
    align-items: center;
    padding: 20px;
    box-sizing: border-box;
}
.transaction-processed-popup.show {
    display: flex !important;
}
.transaction-processed-popup-content {
    background: white;
    border-radius: 24px;
    padding: 30px 28px 24px;
    max-width: 420px;
    width: 100%;
    text-align: center;
    animation: popIn 0.3s ease;
    box-shadow: 0 25px 60px rgba(0,0,0,0.3);
    position: relative;
}
.transaction-processed-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #e6e6e6;
    padding-bottom: 12px;
    margin-bottom: 16px;
}
.transaction-processed-header h3 {
    font-size: 1.2rem;
    font-weight: 700;
    color: #1a1a2e;
    margin: 0;
}
.transaction-processed-close {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #6b7280;
}
.transaction-processed-close:hover {
    color: #1a1a2e;
}
.transaction-processed-body {
    margin-bottom: 16px;
}
.transaction-processed-body p {
    font-size: 0.95rem;
    color: #1f2937;
    margin: 8px 0;
}
.transaction-processed-timer {
    font-weight: 600;
    color: #0B1F5C;
    margin-top: 12px;
}
.transaction-processed-footer {
    display: flex;
    gap: 12px;
    justify-content: center;
    flex-wrap: wrap;
}
.transaction-processed-footer .btn-secondary-modal,
.transaction-processed-footer .btn-primary {
    flex: 1;
    min-width: 120px;
    padding: 12px 16px;
    border-radius: 40px;
    font-weight: 600;
    font-size: 0.9rem;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}
.transaction-processed-footer .btn-secondary-modal {
    background: #f3f4f6;
    color: #1f2937;
}
.transaction-processed-footer .btn-secondary-modal:hover {
    background: #e5e7eb;
    transform: translateY(-2px);
}
.transaction-processed-footer .btn-primary {
    background: linear-gradient(135deg, #0B1F5C, #1a2a4a);
    color: white;
    box-shadow: 0 4px 15px rgba(11,31,92,0.25);
}
.transaction-processed-footer .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(11,31,92,0.35);
}

/* ============================================================
   BOUTONS D'ACTION POUR TICKETS (PDF, PNG, SHARE, DELETE)
   ============================================================ */
.ticket-actions-wrapper {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 10px;
    justify-content: center;
}
.btn-action {
    padding: 6px 14px;
    border: none;
    border-radius: 30px;
    font-size: 0.7rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s ease;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: white;
}
.btn-action i {
    font-size: 0.8rem;
}
.btn-pdf {
    background: #dc2626;
}
.btn-pdf:hover {
    background: #b91c1c;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(220,38,38,0.3);
}
.btn-png {
    background: #16a34a;
}
.btn-png:hover {
    background: #15803d;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(22,163,74,0.3);
}
.btn-share {
    background: #2563eb;
}
.btn-share:hover {
    background: #1d4ed8;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(37,99,235,0.3);
}
.btn-delete {
    background: #6b7280;
}
.btn-delete:hover {
    background: #4b5563;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(107,114,128,0.3);
}

/* Ticket-history status badges. They sit in the action area, not on the ticket card. */
.badge-status {
    display: inline-flex;
    align-items: center;
    padding: 6px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
}
.badge-used { background: #dcfce7; color: #166534; }
.badge-expired { background: #fee2e2; color: #b91c1c; }

/* Purchase dialog: final visual layer. It only affects the ticket purchase popup. */
.quantity-popup {
    padding: 16px;
    box-sizing: border-box;
}
.quantity-popup-content.quantity-popup-professional {
    width: min(100%, 430px);
    max-height: calc(100vh - 32px);
    overflow-y: auto;
    padding: 24px;
    border: 1px solid rgba(11, 31, 92, 0.10);
}
.quantity-popup-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    color: #0B1F5C;
    background: #eef2ff;
}
.quantity-popup-content .quantity-popup-close {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}
.purchase-feedback {
    min-height: 18px;
    margin: 10px 0 0;
    font-size: 0.78rem;
    font-weight: 600;
    color: #64748b;
}
.purchase-feedback.is-info { color: #0B1F5C; }
.purchase-feedback.is-success { color: #15803d; }
.purchase-feedback.is-error { color: #b91c1c; }
#confirmBuyBtn {
    min-height: 48px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}
#confirmBuyBtn:disabled,
.buy-btn-classic.is-unavailable {
    cursor: not-allowed;
    opacity: 0.68;
    box-shadow: none;
    transform: none;
}
.buy-btn-classic.is-unavailable:hover {
    transform: none;
    box-shadow: none;
}
@media (max-width: 420px) {
    .quantity-popup-content.quantity-popup-professional { padding: 20px 16px; }
    .quantity-popup-content .quantity-popup-footer { gap: 8px; }
    .quantity-popup-content .quantity-popup-footer .btn-secondary-modal,
    .quantity-popup-content .quantity-popup-footer .btn-primary { padding-left: 14px; padding-right: 14px; }
}


/* ============================================================
   ADMIN DASHBOARD / REFUNDS / REALTIME / MY EVENTS / SKELETONS
   ============================================================ */
.admin-dashboard{background:#fff;border-radius:16px;padding:20px;margin-bottom:24px;border:1px solid #e6e6e6;box-shadow:0 2px 12px rgba(0,0,0,.04)}
.admin-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:20px}.kpi-card{display:flex;align-items:center;gap:12px;background:#f8fafc;border-radius:12px;padding:14px 16px;border:1px solid #e6e6e6;transition:transform .2s,box-shadow .2s}.kpi-card:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(0,0,0,.06)}.kpi-icon{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:1.1rem;flex-shrink:0}.kpi-info{display:flex;flex-direction:column}.kpi-value{font-size:1.3rem;font-weight:700;color:#1a1a2e;line-height:1.2}.kpi-label{font-size:.7rem;color:#6b7280;text-transform:uppercase;letter-spacing:.5px;font-weight:500}.admin-charts-grid{display:grid;grid-template-columns:1.5fr 1fr;gap:16px}.chart-card{background:#f8fafc;border-radius:12px;padding:14px;border:1px solid #e6e6e6;min-height:260px}.chart-card h4{font-size:.85rem;font-weight:600;color:#1a1a2e;margin-bottom:10px}.chart-card canvas{height:220px!important;max-height:220px}.admin-events-header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-top:20px;padding:12px 0;border-top:1px solid #e6e6e6}.admin-events-filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.admin-events-filters input,.admin-events-filters select{padding:7px 12px;border:2px solid #e6e6e6;border-radius:8px;font-size:.8rem;background:#fff}.admin-events-filters input{min-width:180px}.btn-export{background:#10b981;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-size:.8rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px}.admin-pagination{display:flex;justify-content:center;gap:6px;margin-top:16px;flex-wrap:wrap}.admin-pagination button{background:#f3f4f6;border:1px solid #e6e6e6;padding:6px 12px;border-radius:8px;cursor:pointer;font-size:.8rem;font-weight:500}.admin-pagination button.active{background:#0B1F5C;color:#fff;border-color:#0B1F5C}.admin-pagination button:disabled{opacity:.4;cursor:not-allowed}
.badge-status.cancelled{background:#fee2e2;color:#b91c1c}.badge-status.refunded{background:#dbeafe;color:#1e40af}.btn-cancel-event{background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;padding:6px 14px;border-radius:30px;font-size:.7rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:5px}.btn-cancel-event:hover{background:#dc2626;color:#fff;border-color:#dc2626}.refunds-table{width:100%;border-collapse:collapse;font-size:.8rem;background:#fff;border-radius:10px;overflow:hidden;border:1px solid #e6e6e6}.refunds-table thead{background:#f3f4f6}.refunds-table th,.refunds-table td{padding:10px 12px;text-align:left;border-bottom:1px solid #e6e6e6}.refunds-table th{font-weight:600;color:#1f2937;font-size:.75rem;text-transform:uppercase;letter-spacing:.3px}.refunds-table tr:last-child td{border-bottom:none}.refund-status{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:20px;font-size:.7rem;font-weight:600}.refund-status.pending{background:#fef3c7;color:#92400e}.refund-status.processed{background:#dcfce7;color:#166534}.btn-mark-refunded{background:#10b981;color:#fff;border:none;padding:5px 12px;border-radius:6px;cursor:pointer;font-size:.7rem;font-weight:600}.btn-mark-refunded:disabled{background:#d1d5db;cursor:not-allowed}.rt-indicator{display:inline-flex;align-items:center;gap:5px;font-size:.7rem;color:#10b981;font-weight:600;padding:3px 10px;background:#d1fae5;border-radius:20px}.rt-indicator .pulse-dot{width:8px;height:8px;border-radius:50%;background:#10b981;animation:rt-pulse 1.5s infinite}.rt-indicator.disconnected{background:#fee2e2;color:#b91c1c}.rt-indicator.disconnected .pulse-dot{background:#b91c1c}@keyframes rt-pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.4);opacity:.6}}.ticket-refunded-banner{background:linear-gradient(135deg,#1e40af,#3b82f6);color:#fff;padding:6px 14px;border-radius:8px;font-size:.75rem;font-weight:700;display:inline-flex;align-items:center;gap:6px;margin-bottom:8px}
.my-events-section{margin-bottom:40px}.my-events-section-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;padding-bottom:12px;border-bottom:2px solid #e5e7eb}.my-events-section-header h3{font-size:1.1rem;font-weight:700;color:#1a1a2e;margin:0;display:flex;align-items:center;gap:10px}.my-events-count{background:linear-gradient(135deg,#0B1F5C,#1a2a4a);color:#fff;padding:4px 12px;border-radius:20px;font-size:.75rem;font-weight:700;min-width:32px;text-align:center}.my-events-section-past .my-events-count{background:linear-gradient(135deg,#6b7280,#4b5563)}.my-events-section-past .my-events-section-header{border-bottom-color:#d1d5db}.my-events-section-past .my-events-section-header h3{color:#4b5563}.my-events-empty{text-align:center;padding:24px;color:#9ca3af;font-size:.85rem;background:#f9fafb;border-radius:12px;border:1px dashed #e5e7eb}.my-events-grid-past .my-event-card-modern{opacity:.75}.my-events-grid-past .my-event-card-modern:hover{opacity:1}.my-event-card-past{filter:grayscale(.5);transition:filter .3s ease,opacity .3s ease}.my-event-card-past:hover{filter:grayscale(.2)}.my-event-card-past .event-image-wrapper::after{content:'';position:absolute;inset:0;background:rgba(0,0,0,.25);pointer-events:none}.event-status-badge-modern.ended{background:rgba(107,114,128,.95)!important;color:#fff!important;display:inline-flex;align-items:center;gap:5px}.event-status-badge-modern.live{background:linear-gradient(135deg,#dc2626,#b91c1c)!important;color:#fff!important;animation:livePulseBadge 1.5s infinite}@keyframes livePulseBadge{0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,.5)}50%{box-shadow:0 0 0 8px rgba(220,38,38,0)}}
@keyframes skeletonWave{0%{background-position:-200% 0}100%{background-position:200% 0}}.skeleton{background:linear-gradient(90deg,rgba(0,0,0,.06) 0%,rgba(0,0,0,.12) 50%,rgba(0,0,0,.06) 100%);background-size:200% 100%;animation:skeletonWave 1.5s infinite;border-radius:8px}.event-skeleton{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,.06);border:1px solid rgba(0,0,0,.04)}.event-skeleton .sk-image{width:100%;aspect-ratio:16/9;border-radius:0}.event-skeleton .sk-body{padding:14px 16px 16px;display:flex;flex-direction:column;gap:8px}.event-skeleton .sk-title{height:20px;width:75%}.event-skeleton .sk-line{height:12px;width:100%}.event-skeleton .sk-line.short{width:50%}.event-skeleton .sk-line.medium{width:70%}.event-skeleton .sk-info-box{height:42px;width:100%;margin:4px 0}.event-skeleton .sk-btn{height:38px;width:100%;margin-top:6px}.ticket-skeleton{max-width:780px;margin:0 auto 16px;aspect-ratio:21/10;border-radius:16px;background:#f3f4f6;overflow:hidden;position:relative}.ticket-skeleton:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.04),rgba(0,0,0,.10),rgba(0,0,0,.04));background-size:200% 100%;animation:skeletonWave 1.5s infinite}.notif-skeleton{display:flex;align-items:flex-start;gap:12px;padding:14px 16px;border-radius:14px;background:#f9fafb;margin-bottom:8px}.notif-skeleton .sk-avatar{width:36px;height:36px;border-radius:50%;flex-shrink:0}.notif-skeleton .sk-content{flex:1;display:flex;flex-direction:column;gap:6px}.notif-skeleton .sk-line{height:12px}.notif-skeleton .sk-line.short{width:40%}.my-event-skeleton{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.06);border:1px solid rgba(0,0,0,.04)}.my-event-skeleton .sk-image{width:100%;aspect-ratio:16/9}.my-event-skeleton .sk-body{padding:18px 20px 20px;display:flex;flex-direction:column;gap:10px}.my-event-skeleton .sk-title{height:20px;width:70%}.my-event-skeleton .sk-block{height:70px;width:100%;border-radius:10px}.my-event-skeleton .sk-footer{height:32px;width:100%;border-radius:8px;margin-top:4px}
@media(max-width:768px){.admin-charts-grid{grid-template-columns:1fr}.admin-events-filters{width:100%}.admin-events-filters input{min-width:0;flex:1}body.dark-mode .admin-dashboard,body.dark-mode .chart-card,body.dark-mode .kpi-card{background:#1f2937;border-color:#374151}body.dark-mode .kpi-value,body.dark-mode .chart-card h4{color:#f3f4f6}body.dark-mode .kpi-label{color:#9ca3af}body.dark-mode .refunds-table{background:#1f2937;border-color:#374151}body.dark-mode .refunds-table thead{background:#374151}body.dark-mode .refunds-table th{color:#f3f4f6}body.dark-mode .refunds-table td{border-color:#374151;color:#d1d5db}body.dark-mode .my-events-section-header{border-bottom-color:#374151}body.dark-mode .my-events-section-header h3{color:#f3f4f6}body.dark-mode .my-events-section-past .my-events-section-header h3{color:#9ca3af}body.dark-mode .my-events-empty{background:#1f2937;color:#9ca3af;border-color:#374151}body.dark-mode .event-skeleton,body.dark-mode .my-event-skeleton{background:#1f2937;border-color:#374151}body.dark-mode .notif-skeleton{background:#2d3748}body.dark-mode .ticket-skeleton{background:#374151}}

/* ============================================================
   BOTTOM NAV — Tous les boutons en bleu Betix
   ============================================================ */
.bottom-nav .nav-item,
.bottom-nav .nav-item i,
.bottom-nav .nav-item span {
    color: #0B1F5C !important;
}
.bottom-nav .nav-item i {
    color: #0B1F5C !important;
    opacity: 0.85;
}
.bottom-nav .nav-item.active i {
    color: #F5B400 !important;
    opacity: 1;
    transform: translateY(-2px);
}
.bottom-nav .nav-item.active span {
    color: #0B1F5C !important;
    font-weight: 700;
}
.bottom-nav .nav-item:hover i {
    opacity: 1;
    transform: translateY(-2px) scale(1.05);
}

/* ============================================================
   UNIFORMISATION — BOTTOM NAV EN BLEU BETIX
   ============================================================ */
.bottom-nav .nav-item,
.bottom-nav .nav-item i,
.bottom-nav .nav-item span {
    color: #0B1F5C !important;
}

.bottom-nav .nav-item i {
    color: #0B1F5C !important;
    opacity: 0.85;
    transition: all 0.3s ease;
}

.bottom-nav .nav-item.active i {
    color: #0B1F5C !important;
    opacity: 1;
    transform: translateY(-2px) scale(1.08);
}

.bottom-nav .nav-item.active span {
    color: #0B1F5C !important;
    font-weight: 700;
}

.bottom-nav .nav-item:hover i {
    color: #0B1F5C !important;
    opacity: 1;
    transform: translateY(-2px) scale(1.05);
}

.bottom-nav .nav-item.active::after {
    background: #0B1F5C !important;
}

/* ============================================================
   BOTTOM NAV — Les 3 boutons en bleu Betix (même couleur)
   ============================================================ */

/* Tous les items : icône + texte en bleu Betix */
.bottom-nav .nav-item,
.bottom-nav .nav-item i,
.bottom-nav .nav-item span {
    color: #0B1F5C !important;
}

.bottom-nav .nav-item i {
    color: #0B1F5C !important;
    opacity: 1;
}

/* Bouton ACTIF (Home) : même bleu, pas de jaune */
.bottom-nav .nav-item.active,
.bottom-nav .nav-item.active i,
.bottom-nav .nav-item.active span {
    color: #0B1F5C !important;
}

/* On enlève la barre jaune au-dessus de l'actif */
.bottom-nav .nav-item.active::after {
    background: #0B1F5C !important;
}

/* Icône + centrale (Publier) : cercle bleu Betix avec le + blanc */
.bottom-nav .nav-item#navCreate i {
    color: #ffffff !important;
    background: #0B1F5C !important;
    border-radius: 50%;
    padding: 8px;
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(11, 31, 92, 0.3);
}

/* Hover : on garde le bleu */
.bottom-nav .nav-item:hover,
.bottom-nav .nav-item:hover i,
.bottom-nav .nav-item:hover span {
    color: #0B1F5C !important;
}


/* ============================================================
   SIDEBAR — Réseaux sociaux aux couleurs officielles
   ============================================================ */
.sidebar-social-icons .social-link {
    background: #ffffff !important;
    border: 1px solid #e6e6e6 !important;
    transition: all 0.3s ease !important;
}
.sidebar-social-icons .social-link[href*="twitter"],
.sidebar-social-icons .social-link[href*="x.com"] { color: #1DA1F2 !important; }
.sidebar-social-icons .social-link[href*="twitter"]:hover,
.sidebar-social-icons .social-link[href*="x.com"]:hover {
    background: #1DA1F2 !important; color: #ffffff !important; border-color: #1DA1F2 !important;
    transform: translateY(-2px); box-shadow: 0 4px 12px rgba(29, 161, 242, 0.35);
}
.sidebar-social-icons .social-link[href*="t.me"] { color: #0088cc !important; }
.sidebar-social-icons .social-link[href*="t.me"]:hover {
    background: #0088cc !important; color: #ffffff !important; border-color: #0088cc !important;
    transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0, 136, 204, 0.35);
}
.sidebar-social-icons .social-link[href*="discord"] { color: #5865F2 !important; }
.sidebar-social-icons .social-link[href*="discord"]:hover {
    background: #5865F2 !important; color: #ffffff !important; border-color: #5865F2 !important;
    transform: translateY(-2px); box-shadow: 0 4px 12px rgba(88, 101, 242, 0.35);
}
.sidebar-social-icons .social-link[href*="instagram"] { color: #E4405F !important; }
.sidebar-social-icons .social-link[href*="instagram"]:hover {
    background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%) !important;
    color: #ffffff !important; border-color: transparent !important;
    transform: translateY(-2px); box-shadow: 0 4px 12px rgba(228, 64, 95, 0.35);
}
.sidebar-social-icons .social-link[href*="facebook"] { color: #1877F2 !important; }
.sidebar-social-icons .social-link[href*="facebook"]:hover {
    background: #1877F2 !important; color: #ffffff !important; border-color: #1877F2 !important;
    transform: translateY(-2px); box-shadow: 0 4px 12px rgba(24, 119, 242, 0.35);
}
.sidebar-social-icons .social-link[href*="whatsapp"] { color: #25D366 !important; }
.sidebar-social-icons .social-link[href*="whatsapp"]:hover {
    background: #25D366 !important; color: #ffffff !important; border-color: #25D366 !important;
    transform: translateY(-2px); box-shadow: 0 4px 12px rgba(37, 211, 102, 0.35);
}

/* ============================================================
   PURCHASE CONFIRMATION TOAST
   ============================================================ */
.purchase-confirmation { position: fixed; top: 80px; left: 50%; transform: translate(-50%, -120%); width: calc(100% - 32px); max-width: 460px; background: #ffffff; border-radius: 18px; box-shadow: 0 20px 60px rgba(0,0,0,.15), 0 8px 20px rgba(11,31,92,.12); z-index: 10000; overflow: hidden; transition: transform .5s cubic-bezier(.175,.885,.32,1.275), opacity .3s ease; opacity: 0; pointer-events: none; }
.purchase-confirmation.show { transform: translate(-50%, 0); opacity: 1; pointer-events: auto; }
.purchase-confirmation.hiding { transform: translate(-50%, -120%); opacity: 0; }
.pc-content { display:flex; gap:14px; padding:18px 18px 16px; align-items:flex-start; position:relative; }
.pc-icon { width:46px; height:46px; border-radius:50%; background:linear-gradient(135deg,#10b981,#059669); display:flex; align-items:center; justify-content:center; flex-shrink:0; box-shadow:0 4px 15px rgba(16,185,129,.35); animation:pcIconPop .5s cubic-bezier(.175,.885,.32,1.275); }
.pc-icon i { color:#fff; font-size:1.3rem; }
@keyframes pcIconPop { 0%{transform:scale(0);opacity:0} 60%{transform:scale(1.15)} 100%{transform:scale(1);opacity:1} }
.pc-body { flex:1; min-width:0; }
.pc-title { font-size:1rem; font-weight:700; color:#1a1a2e; margin:0 0 4px; line-height:1.2; }
.pc-message { font-size:.82rem; color:#6b7280; line-height:1.4; margin:0 0 12px; }
.pc-message strong { color:#0B1F5C; font-weight:700; }
.pc-buttons { display:flex; gap:8px; flex-wrap:wrap; }
.pc-btn { flex:1; min-width:130px; padding:10px 14px; border:none; border-radius:10px; font-size:.8rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; gap:6px; transition:all .25s ease; white-space:nowrap; }
.pc-btn i { font-size:.85rem; }
.pc-btn-primary { background:linear-gradient(135deg,#0B1F5C,#1a2a4a); color:#fff; box-shadow:0 4px 12px rgba(11,31,92,.25); }
.pc-btn-primary:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(11,31,92,.35); }
.pc-btn-primary:active { transform:scale(.97); }
.pc-btn-secondary { background:#f3f4f6; color:#1a1a2e; border:1px solid #e5e7eb; }
.pc-btn-secondary:hover { background:#e5e7eb; transform:translateY(-2px); }
.pc-btn-secondary:active { transform:scale(.97); }
.pc-close { position:absolute; top:10px; right:10px; width:26px; height:26px; border-radius:50%; background:transparent; border:none; color:#9ca3af; cursor:pointer; font-size:.8rem; display:flex; align-items:center; justify-content:center; transition:all .2s; }
.pc-close:hover { background:#f3f4f6; color:#1a1a2e; }
.pc-progress { height:3px; background:linear-gradient(90deg,#F5B400,#0B1F5C); width:100%; transform-origin:left; transform:scaleX(1); }
.purchase-confirmation.show .pc-progress { animation:pcProgressBar 6s linear forwards; }
@keyframes pcProgressBar { from{transform:scaleX(1)} to{transform:scaleX(0)} }
body.dark-mode .purchase-confirmation { background:#1f2937; box-shadow:0 20px 60px rgba(0,0,0,.5),0 8px 20px rgba(0,0,0,.3); }
body.dark-mode .pc-title { color:#f3f4f6; }
body.dark-mode .pc-message { color:#9ca3af; }
body.dark-mode .pc-message strong { color:#F5B400; }
body.dark-mode .pc-btn-secondary { background:#374151; color:#f3f4f6; border-color:#4b5563; }
body.dark-mode .pc-btn-secondary:hover { background:#4b5563; }
body.dark-mode .pc-close { color:#9ca3af; }
body.dark-mode .pc-close:hover { background:#374151; color:#f3f4f6; }
@media (max-width:480px) { .purchase-confirmation{top:72px;width:calc(100% - 20px)} .pc-content{padding:14px;gap:10px} .pc-icon{width:40px;height:40px} .pc-icon i{font-size:1.1rem} .pc-buttons{flex-direction:column} .pc-btn{width:100%} }


/* ============================================================
   BETIX — REQUESTED FINAL POLISH (only targeted changes)
   ============================================================ */

/* Header: larger white Betix logo */
.logo .logo-text { font-size: 1.95rem !important; color: #fff !important; }
@media (max-width: 480px) {
    .logo .logo-text { font-size: 1.65rem !important; color: #fff !important; }
}

/* Publication images: slightly larger while preserving the existing card structure */
.event-card-classic .poster-wrapper-classic {
    /* Larger social-media style media area (closer to X/Twitter) */
    aspect-ratio: 16 / 9 !important;
    min-height: 0 !important;
    overflow: hidden !important;
}
.event-card-classic .poster-wrapper-classic img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    display: block !important;
}
@media (max-width: 480px) {
    .event-card-classic .poster-wrapper-classic { aspect-ratio: 16 / 9 !important; }
}

/* Past events in My Events: visibly inactive + red past marker */
.my-events-grid-past .my-event-card-modern,
.my-event-card-past {
    opacity: .62 !important;
    filter: grayscale(.72) blur(.15px) !important;
}
.my-events-grid-past .my-event-card-modern:hover,
.my-event-card-past:hover {
    opacity: .78 !important;
    filter: grayscale(.5) blur(0) !important;
}
.my-event-card-modern .event-status-badge-modern.ended {
    background: #dc2626 !important;
    color: #fff !important;
    box-shadow: 0 4px 12px rgba(220,38,38,.22);
}

/* Professional Betix notification/toast: centered on mobile and desktop */
.toast-notification {
    top: calc(env(safe-area-inset-top, 0px) + 76px) !important;
    bottom: auto !important;
    left: 50% !important;
    right: auto !important;
    width: min(420px, calc(100% - 28px)) !important;
    max-width: 420px !important;
    border-left: 0 !important;
    border-top: 4px solid #F5B400 !important;
    border-radius: 16px !important;
    background: linear-gradient(135deg, #0B1F5C, #142d73) !important;
    color: #fff !important;
    transform: translate(-50%, -24px) scale(.98) !important;
    box-shadow: 0 14px 38px rgba(11,31,92,.28) !important;
    transition: transform .28s ease, opacity .28s ease !important;
}
.toast-notification.show {
    transform: translate(-50%, 0) scale(1) !important;
    opacity: 1 !important;
}
.toast-notification .toast-icon { color: #F5B400 !important; }
.toast-notification .toast-title,
.toast-notification .toast-message { color: #fff !important; }
.toast-notification .toast-message { opacity: .88; }
.toast-notification .toast-close { color: rgba(255,255,255,.72) !important; }
.toast-notification .toast-close:hover { color: #fff !important; }
.toast-notification.toast-error { border-top-color: #ef4444 !important; }
.toast-notification.toast-error .toast-icon { color: #ff6b6b !important; }
.toast-notification.toast-info { border-top-color: #F5B400 !important; }
.toast-notification.toast-info .toast-icon { color: #F5B400 !important; }

/* Bottom navigation: all three controls use Betix navy; central Create is a blue circle */
.bottom-nav .nav-item,
.bottom-nav .nav-item i,
.bottom-nav .nav-item span,
.bottom-nav .nav-item.active,
.bottom-nav .nav-item.active i,
.bottom-nav .nav-item.active span {
    color: #0B1F5C !important;
}
.bottom-nav .nav-item#navCreate {
    color: #fff !important;
    width: 64px !important;
    min-width: 64px !important;
    height: 64px !important;
    padding: 0 !important;
    margin-top: -18px !important;
    border-radius: 50% !important;
    background: #0B1F5C !important;
    box-shadow: 0 8px 24px rgba(11,31,92,.28) !important;
    border: 0 !important;
}
.bottom-nav .nav-item#navCreate i {
    width: 64px !important;
    height: 64px !important;
    padding: 0 !important;
    margin: 0 !important;
    border-radius: 50% !important;
    background: #0B1F5C !important;
    color: #fff !important;
    box-shadow: none !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 1.7rem !important;
}
.bottom-nav .nav-item#navCreate span {
    display: none !important;
}
.bottom-nav .nav-item#navCreate:hover,
.bottom-nav .nav-item#navCreate:active { background: #142d73 !important; }


/* ============================================================
   BETIX — FINAL MEDIA POLISH
   Keep the complete photo visible and adapt the card to each
   image's natural aspect ratio, like modern social feeds.
   ============================================================ */
.event-card-classic .poster-wrapper-classic {
    aspect-ratio: auto !important;
    height: auto !important;
    max-height: none !important;
    background: #111827 !important;
    transition: height .22s ease;
}
.event-card-classic .event-carousel-wrapper {
    height: auto !important;
    min-height: 220px !important;
    max-height: min(72vh, 620px) !important;
    transition: height .22s ease;
}
.event-card-classic .event-carousel,
.event-card-classic .carousel-track,
.event-card-classic .carousel-slide {
    height: 100% !important;
}
.event-card-classic .carousel-slide {
    align-items: center !important;
    justify-content: center !important;
    background: #111827 !important;
}
.event-card-classic .carousel-slide img {
    width: auto !important;
    height: auto !important;
    max-width: 100% !important;
    max-height: 100% !important;
    object-fit: contain !important;
    object-position: center !important;
    background: #111827 !important;
}

/* Successful connection: unmistakably green Betix success notification. */
.toast-notification.toast-success {
    border-top-color: #22c55e !important;
    background: linear-gradient(135deg, #15803d, #16a34a) !important;
    box-shadow: 0 14px 38px rgba(22,163,74,.30) !important;
}
.toast-notification.toast-success .toast-icon {
    color: #ffffff !important;
}
.toast-notification.toast-success .toast-title,
.toast-notification.toast-success .toast-message,
.toast-notification.toast-success .toast-close {
    color: #ffffff !important;
}
.toast-notification.toast-success .toast-message { opacity: .94 !important; }

@media (max-width: 480px) {
    .event-card-classic .event-carousel-wrapper {
        min-height: 210px !important;
        max-height: 72vh !important;
    }
    .event-card-classic .carousel-slide img {
        max-height: 72vh !important;
    }
}

/* ============================================================
   BETIX FOOTER — mobile order
   Keep Betix + slogan at the top, then Quick Links and Contact,
   without changing the desktop footer layout.
   ============================================================ */
@media (max-width: 600px) {
    .betix-footer .footer-container {
        grid-template-columns: 1fr;
        gap: 22px;
    }

    .betix-footer .footer-col:nth-child(1) { order: 1; }
    .betix-footer .footer-col:nth-child(2) { order: 2; }
    .betix-footer .footer-col:nth-child(3) { order: 3; }

    .betix-footer .footer-desc {
        max-width: 100%;
    }

    .betix-footer .footer-bottom {
        margin-top: 8px;
    }
}


/* ============================================================
   BETIX DESKTOP EVENT LAYOUT — responsive professional cards
   ============================================================ */
@media (min-width: 1200px) {
  .events-container { padding-left: clamp(28px, 4vw, 64px); padding-right: clamp(28px, 4vw, 64px); overflow: visible; }
  #eventsByCategory { width: 100%; max-width: 1600px; margin-inline: auto; }
  #eventsByCategory .category-section { width: 100%; overflow: visible; margin: 0 0 30px; }
  #eventsByCategory .events-grid-centered {
    display: grid !important; grid-template-columns: repeat(3, minmax(260px, 1fr)) !important;
    align-items: stretch; gap: 24px !important; width: 100%; max-width: none; margin: 0; overflow: visible;
  }
  #eventsByCategory .event-card-classic { width: 100%; min-width: 0; max-width: none; height: 100%; border-radius: 16px;
    box-shadow: 0 5px 22px rgba(15,23,42,.08); border: 1px solid #e6eaf0; }
  #eventsByCategory .event-card-classic:hover { box-shadow: 0 12px 30px rgba(15,23,42,.14); }
  #eventsByCategory .poster-wrapper-classic { width: 100%; }
  #eventsByCategory .event-carousel-wrapper, #eventsByCategory .event-carousel, #eventsByCategory .carousel-track,
  #eventsByCategory .carousel-slide { width: 100%; max-width: 100%; }
  #eventsByCategory .carousel-slide img { width: 100%; height: 245px; object-fit: cover; display: block; }
  #eventsByCategory .card-content-classic { display: flex; flex: 1; flex-direction: column; padding: 18px; min-width: 0; }
  #eventsByCategory .event-title-large { font-size: 1.08rem; line-height: 1.4; margin-bottom: 8px; overflow-wrap: anywhere; }
  #eventsByCategory .event-description-full { line-height: 1.55; }
  #eventsByCategory .event-tickets-price-row { gap: 12px; flex-wrap: wrap; }
  #eventsByCategory .buy-btn-classic { min-height: 44px; }
  #eventsByCategory .btn-share-event { flex: 0 0 44px !important; background: #fff !important; color: #111827 !important;
    border: 1px solid #d1d5db !important; box-shadow: 0 2px 8px rgba(15,23,42,.12) !important; }
  #eventsByCategory .btn-share-event:hover { background: #f3f4f6 !important; transform: translateY(-1px); }
}
@media (min-width: 768px) and (max-width: 1199px) {
  .events-container { overflow: visible; }
  #eventsByCategory .events-grid-centered { grid-template-columns: repeat(2, minmax(240px, 1fr)) !important; overflow: visible; gap: 20px !important; }
  #eventsByCategory .event-card-classic { min-width: 0; width: 100%; }
  #eventsByCategory .carousel-slide img { width: 100%; height: 220px; object-fit: cover; }
}
@media (max-width: 767px) {
  #eventsByCategory .events-grid-centered { grid-template-columns: minmax(0, 1fr) !important; }
  #eventsByCategory .event-card-classic { width: 100%; min-width: 0; }
}




/* Betix desktop event layout: one aligned grid, no category staircase */
@media (min-width: 1200px) {
  #eventsByCategory { width: 100%; max-width: 1600px; margin-inline: auto; }
  #eventsByCategory .events-grid-centered {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    align-items: stretch !important; gap: 24px !important;
    width: 100%; max-width: none; margin: 0;
  }
  #eventsByCategory .event-card-classic {
    width: 100% !important; min-width: 0 !important; max-width: none !important;
    height: 100%; align-self: stretch;
  }
  #eventsByCategory .card-content-classic { min-width: 0; }
}
@media (min-width: 1600px) {
  #eventsByCategory .events-grid-centered { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }
}
@media (min-width: 768px) and (max-width: 1199px) {
  #eventsByCategory .events-grid-centered { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; align-items: stretch !important; }
}
@media (max-width: 767px) {
  #eventsByCategory .events-grid-centered { grid-template-columns: minmax(0, 1fr) !important; }
}


/* FINAL FIX: the events container must not itself be a one-cell grid.
   The JavaScript inserts one inner .events-grid-centered containing every card. */
#eventsByCategory {
  display: block !important;
  width: 100% !important;
  max-width: none !important;
  min-width: 0 !important;
  margin: 0 auto !important;
  overflow: visible !important;
}
#eventsByCategory > .events-grid-centered {
  display: grid !important;
  width: 100% !important;
  max-width: none !important;
  min-width: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
  overflow: visible !important;
  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
  align-items: stretch !important;
  gap: 24px !important;
}
#eventsByCategory > .events-grid-centered > .event-card-classic {
  width: 100% !important;
  min-width: 0 !important;
  max-width: none !important;
  box-sizing: border-box !important;
  align-self: stretch !important;
}
@media (min-width: 1600px) {
  #eventsByCategory > .events-grid-centered { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }
}
@media (min-width: 768px) and (max-width: 1199px) {
  #eventsByCategory > .events-grid-centered { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 20px !important; }
}
@media (max-width: 767px) {
  #eventsByCategory > .events-grid-centered { grid-template-columns: minmax(0, 1fr) !important; gap: 16px !important; }
}


/* Betix event purchase row: Share stays beside Buy on the right. */
.event-purchase-actions{display:flex;align-items:stretch;gap:8px;width:100%;margin-top:4px}
.event-purchase-actions .buy-btn-classic{flex:1;min-width:0}
.event-purchase-actions .btn-share-event{flex:0 0 44px;width:44px;height:44px;border:1px solid #d1d5db;border-radius:50%;background:#fff;color:#111827;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 8px rgba(15,23,42,.12)}
.event-purchase-actions .btn-share-event:hover{background:#0b1f5c;color:#fff;border-color:#0b1f5c}


/* ============================================================
   BETIX DESKTOP HOME — unified event grid (presentation only)
   Category labels are retained on cards; categories flow together
   on desktop to prevent narrow/empty category columns.
   ============================================================ */
@media (min-width: 992px) {
  #eventsByCategory {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(260px, 1fr));
    align-items: stretch;
    gap: 24px;
    width: 100%;
    max-width: 1600px;
    margin-inline: auto;
  }
  #eventsByCategory .category-section { display: contents !important; }
  #eventsByCategory .category-header { display: none !important; }
  #eventsByCategory .events-grid-centered { display: contents !important; }
  #eventsByCategory .event-card-classic {
    width: 100% !important; min-width: 0 !important; max-width: none !important;
    height: 100%; align-self: stretch; box-sizing: border-box;
  }
}
@media (min-width: 1600px) {
  #eventsByCategory { grid-template-columns: repeat(4, minmax(260px, 1fr)); }
}
@media (min-width: 992px) and (max-width: 1199px) {
  #eventsByCategory { grid-template-columns: repeat(2, minmax(260px, 1fr)); gap: 20px; }
}
/* Social brand colors for the newly added links */
.sidebar-social-icons .social-link[href*="tiktok"] { color: #111111 !important; }
.sidebar-social-icons .social-link[href*="youtube"] { color: #FF0000 !important; }
.footer-social a[href*="tiktok"] { color: #ffffff; }
.footer-social a[href*="youtube"] { color: #FF0000; }


/* FINAL DESKTOP CARD HEIGHT FIX — prevent empty vertical stretching */
@media (min-width: 992px) {
  #eventsByCategory { align-items: start !important; }
  #eventsByCategory .event-card-classic {
    height: auto !important;
    min-height: 0 !important;
    align-self: start !important;
    display: flex;
    flex-direction: column !important;
  }
  #eventsByCategory .card-content-classic {
    flex: 0 0 auto !important;
    min-height: 0 !important;
  }
  #eventsByCategory .poster-wrapper-classic,
  #eventsByCategory .event-carousel-wrapper {
    max-height: 250px !important;
    overflow: hidden !important;
  }
  #eventsByCategory .carousel-slide img {
    height: 230px !important;
    max-height: 230px !important;
    object-fit: cover !important;
  }
}


/* FINAL FIX — bottom publish action: restore the original plus icon and label */
.bottom-nav .nav-item#navCreate {
    display: flex;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: flex-start !important;
    gap: 5px !important;
    width: 86px !important;
    min-width: 86px !important;
    height: 94px !important;
    margin-top: -25px !important;
    padding: 0 !important;
    overflow: visible !important;
    background: transparent !important;
    border: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: #0B1F5C !important;
}
.bottom-nav .nav-item#navCreate .nav-create-circle {
    display: flex !important;
    flex: 0 0 64px !important;
    width: 64px !important;
    height: 64px !important;
    align-items: center !important;
    justify-content: center !important;
    border-radius: 50% !important;
    background: #0B1F5C !important;
    color: #fff !important;
    box-shadow: 0 8px 24px rgba(11,31,92,.28) !important;
}
.bottom-nav .nav-item#navCreate .nav-create-circle i {
    display: inline-flex !important;
    width: auto !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    background: transparent !important;
    color: #fff !important;
    font-family: "Font Awesome 6 Free", "Font Awesome 5 Free", sans-serif !important;
    font-weight: 900 !important;
    font-size: 1.7rem !important;
    line-height: 1 !important;
    box-shadow: none !important;
}
.bottom-nav .nav-item#navCreate .nav-create-label {
    display: block !important;
    margin: 0 !important;
    padding: 0 !important;
    color: #0B1F5C !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    line-height: 1.2 !important;
    white-space: nowrap !important;
}
.bottom-nav .nav-item#navCreate:hover .nav-create-circle,
.bottom-nav .nav-item#navCreate:active .nav-create-circle {
    background: #142d73 !important;
}
@media (max-width: 768px) {
    .bottom-nav { padding-bottom: env(safe-area-inset-bottom, 0px) !important; }
    .bottom-nav .nav-item#navCreate { margin-top: -25px !important; }
}


/* BETIX FINAL OVERRIDE — keep the original plus button and show Publier below */
@media (max-width: 768px) {
  .bottom-nav .nav-item#navCreate {
    display: flex;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: flex-start !important;
    gap: 5px !important;
    width: 86px !important;
    min-width: 86px !important;
    height: auto !important;
    min-height: 88px !important;
    padding: 0 !important;
    margin-top: -25px !important;
    overflow: visible !important;
    background: transparent !important;
    border: 0 !important;
    box-shadow: none !important;
    color: #0B1F5C !important;
  }
  .bottom-nav .nav-item#navCreate .nav-create-circle {
    display: flex !important;
    flex: 0 0 64px !important;
    width: 64px !important;
    height: 64px !important;
    align-items: center !important;
    justify-content: center !important;
    border-radius: 50% !important;
    background: #0B1F5C !important;
    box-shadow: 0 8px 24px rgba(11,31,92,.28) !important;
  }
  .bottom-nav .nav-item#navCreate .nav-create-circle i {
    display: inline-flex !important;
    width: auto !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    background: transparent !important;
    color: #fff !important;
    font-size: 1.7rem !important;
    line-height: 1 !important;
    box-shadow: none !important;
  }
  .bottom-nav .nav-item#navCreate .nav-create-label {
    display: block !important;
    margin: 0 !important;
    padding: 0 !important;
    color: #0B1F5C !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    line-height: 1.2 !important;
    white-space: nowrap !important;
  }
  .bottom-nav .nav-item#navCreate:hover .nav-create-circle,
  .bottom-nav .nav-item#navCreate:active .nav-create-circle {
    background: #142d73 !important;
  }
}


/* BETIX — FINAL VISIBILITY FIX: reserve space for the Publish label on every screen */
.bottom-nav {
  box-sizing: border-box !important;
  min-height: 112px !important;
  height: calc(112px + env(safe-area-inset-bottom, 0px)) !important;
  padding: 8px 12px calc(18px + env(safe-area-inset-bottom, 0px)) !important;
  align-items: flex-end !important;
  overflow: visible !important;
}
.bottom-nav .nav-item#navCreate {
  position: relative !important;
  z-index: 2 !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: flex-start !important;
  gap: 6px !important;
  width: 86px !important;
  min-width: 86px !important;
  height: 92px !important;
  min-height: 92px !important;
  margin-top: -28px !important;
  margin-bottom: 0 !important;
  padding: 0 0 4px !important;
  overflow: visible !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
}
.bottom-nav .nav-item#navCreate .nav-create-circle {
  display: flex !important;
  flex: 0 0 64px !important;
  width: 64px !important;
  height: 64px !important;
  align-items: center !important;
  justify-content: center !important;
  border-radius: 50% !important;
  background: #0B1F5C !important;
}
.bottom-nav .nav-item#navCreate .nav-create-circle i {
  display: inline-flex !important;
  width: auto !important;
  height: auto !important;
  margin: 0 !important;
  padding: 0 !important;
  color: #fff !important;
  background: transparent !important;
  font-size: 1.7rem !important;
  line-height: 1 !important;
}
.bottom-nav .nav-item#navCreate .nav-create-label {
  display: block !important;
  position: static !important;
  visibility: visible !important;
  opacity: 1 !important;
  height: auto !important;
  overflow: visible !important;
  margin: 0 !important;
  padding: 0 0 2px !important;
  color: #0B1F5C !important;
  font-size: 13px !important;
  font-weight: 700 !important;
  line-height: 1.25 !important;
  white-space: nowrap !important;
}
@media (max-width: 768px) {
  .bottom-nav {
    min-height: 116px !important;
    height: calc(116px + env(safe-area-inset-bottom, 0px)) !important;
    padding-bottom: calc(22px + env(safe-area-inset-bottom, 0px)) !important;
  }
  .bottom-nav .nav-item#navCreate {
    margin-top: -28px !important;
  }
}


/* BETIX — compact mobile footer; keep social links clear of fixed bottom navigation */
@media (max-width: 768px) {
  .betix-footer {
    padding: 18px 5% 132px !important;
  }
  .footer-container {
    grid-template-columns: 1fr !important;
    gap: 12px !important;
  }
  .betix-footer .footer-logo {
    font-size: 21px !important;
    margin-bottom: 2px !important;
  }
  .betix-footer .footer-slogan {
    font-size: 13px !important;
    line-height: 1.35 !important;
    margin-bottom: 4px !important;
  }
  .betix-footer .footer-desc {
    font-size: 12px !important;
    line-height: 1.4 !important;
    margin-bottom: 4px !important;
  }
  .betix-footer .footer-col h4 {
    font-size: 16px !important;
    margin: 4px 0 6px !important;
    padding-bottom: 4px !important;
  }
  .betix-footer .footer-col ul {
    margin: 0 !important;
    padding: 0 !important;
  }
  .betix-footer .footer-col ul li {
    margin-bottom: 1px !important;
  }
  .betix-footer .footer-col ul li a {
    font-size: 13px !important;
    padding: 2px 0 !important;
    line-height: 1.25 !important;
  }
  .betix-footer .footer-bottom {
    display: flex;
    flex-direction: column !important;
    align-items: center !important;
    gap: 9px !important;
    margin-top: 10px !important;
    padding-top: 9px !important;
    text-align: center !important;
  }
  .betix-footer .footer-bottom > span {
    font-size: 11px !important;
    line-height: 1.3 !important;
  }
  .betix-footer .footer-bottom .footer-social {
    display: flex !important;
    flex-wrap: nowrap !important;
    justify-content: center !important;
    gap: 9px !important;
    margin: 0 !important;
  }
  .betix-footer .footer-social a {
    flex: 0 0 32px !important;
    width: 32px !important;
    height: 32px !important;
  }
}


/* Pi Core Team midpoint improvements: sample labels, organizer follow and ticket scanner */
.event-demo-badge{display:inline-flex;align-items:center;gap:5px;padding:5px 9px;border-radius:20px;background:#fff3cd;color:#805b00;font-size:.68rem;font-weight:800;letter-spacing:.02em;text-transform:uppercase}
.event-demo-badge-detail{margin:10px 0 0}

.betix-scan-page{max-width:760px;margin:0 auto;padding:22px 16px 40px}.betix-scan-heading{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:18px}.betix-scan-heading h2{margin:0;color:#0b1f5c}.betix-scan-heading p{margin:6px 0 0;color:#64748b}.betix-scan-secure{font-size:.78rem;font-weight:700;color:#0b7a48;background:#e8f8ef;border-radius:20px;padding:8px 12px}.betix-scan-card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:18px;box-shadow:0 8px 28px rgba(15,23,42,.07)}.betix-qr-reader{width:100%;max-width:480px;margin:0 auto;overflow:hidden;border-radius:14px}.betix-qr-reader video{border-radius:12px}.betix-scan-status{margin:14px 0;padding:12px 14px;background:#eff6ff;border:1px solid #bfdbfe;color:#1e40af;border-radius:10px;font-weight:600;font-size:.9rem}.betix-scan-status.success{background:#ecfdf5;border-color:#a7f3d0;color:#047857}.betix-scan-status.error{background:#fef2f2;border-color:#fecaca;color:#b91c1c}.betix-scan-status.warning{background:#fffbeb;border-color:#fde68a;color:#92400e}.betix-scan-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.betix-scan-actions button:disabled{opacity:.45;cursor:not-allowed}.betix-scan-manual{margin-top:20px;padding-top:16px;border-top:1px solid #e5e7eb}.betix-scan-manual label{display:block;font-weight:700;font-size:.85rem;margin-bottom:8px}.betix-scan-manual>div{display:flex;gap:8px}.betix-scan-manual input{min-width:0;flex:1;border:1px solid #cbd5e1;border-radius:10px;padding:11px}.betix-scan-result{margin-top:14px;padding:15px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0}.betix-scan-result h3{margin:0 0 7px}.betix-scan-result p{margin:4px 0;font-size:.88rem}.betix-scan-result.success{border-color:#86efac;background:#f0fdf4;color:#166534}.betix-scan-result.error{border-color:#fca5a5;background:#fef2f2;color:#991b1b}.betix-scan-result.warning{border-color:#fcd34d;background:#fffbeb;color:#92400e}
@media(max-width:560px){.betix-scan-card{padding:12px}.betix-scan-manual>div{flex-direction:column}.betix-scan-manual button{width:100%}}

.event-card-classic .event-demo-badge{position:absolute;top:10px;right:10px;z-index:11}
.event-detail-header .event-demo-badge{position:static;margin-left:6px}

.betix-own-posts-section{margin:22px 0;padding:18px;border:1px solid #e7eaf1;border-radius:18px;background:#fff;box-shadow:0 8px 24px rgba(12,31,84,.05)}
.betix-own-posts-heading h3{margin:0;color:#0b1f5c;font-weight:900}.betix-own-posts-heading p{margin:5px 0 14px;color:#64748b;font-size:.85rem}
.betix-own-posts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}
.betix-own-social-stats{display:flex;gap:20px;margin-top:12px}
.betix-own-social-stats button{border:0;background:transparent;color:#172554;display:flex;gap:5px;align-items:baseline;cursor:pointer;padding:4px 0}
.betix-own-social-stats strong{font-size:1rem;font-weight:900}.betix-own-social-stats span{font-size:.78rem;color:#64748b}

/* Betix local language support */
html[dir="rtl"] body { direction: rtl; }
html[dir="rtl"] .sidebar, html[dir="rtl"] .event-card, html[dir="rtl"] .profile-container { text-align: right; }


/* Compact action menu opened from an event organizer/profile name */
.betix-profile-action-menu{position:fixed;z-index:10050;background:#fff;border:1px solid #e2e8f0;border-radius:12px;box-shadow:0 12px 32px rgba(15,23,42,.18);padding:6px;display:flex;flex-direction:column;gap:3px;max-width:calc(100vw - 24px);}
.betix-profile-action-menu button{display:flex;align-items:center;gap:11px;width:100%;border:0;background:transparent;color:#172033;text-align:left;padding:11px 12px;border-radius:8px;font:inherit;font-size:14px;cursor:pointer;}
.betix-profile-action-menu button:hover,.betix-profile-action-menu button:focus{background:#f1f5f9;outline:none;}
.betix-profile-action-menu button:first-child i{color:#dc2626;}
.betix-profile-action-menu button:last-child i{color:#2563eb;}
[dir="rtl"] .betix-profile-action-menu button{text-align:right;flex-direction:row-reverse;}


/* BETIX UI POLISH — publication, ticket purchase and always-visible support */
.create-form {
  max-width: 900px; margin: 18px auto 24px; padding: clamp(18px,3vw,30px);
  background: linear-gradient(145deg,#ffffff 0%,#f8fbff 100%);
  border: 1px solid #dbe5f2; border-radius: 22px;
  box-shadow: 0 18px 48px rgba(11,31,92,.10);
}
.create-form .form-group { margin-bottom: 20px; }
.create-form .form-group > label { display:block; margin-bottom:8px; color:#10234d; font-size:.92rem; font-weight:750; letter-spacing:.01em; }
.create-form input:not([type=file]), .create-form select, .create-form textarea {
  width:100%; min-height:48px; padding:12px 14px; border:1.5px solid #d7e0ed;
  border-radius:12px; background:#fff; color:#14213d; font:inherit;
  transition:border-color .2s,box-shadow .2s,background .2s; box-sizing:border-box;
}
.create-form textarea { min-height:120px; resize:vertical; }
.create-form input:focus, .create-form select:focus, .create-form textarea:focus {
  outline:none; border-color:#2563eb; box-shadow:0 0 0 4px rgba(37,99,235,.11); background:#fff;
}
.create-form .upload-box-modern { border:1.5px dashed #9bb4d8; border-radius:16px; background:#f5f9ff; transition:background .2s,border-color .2s; }
.create-form .upload-box-modern:hover { border-color:#2563eb; background:#edf5ff; }
.btn-publish-wrapper { display:flex; justify-content:center; margin:26px 0 8px; }
#publishEventBtn { min-width:min(100%,280px); min-height:52px; border-radius:14px; font-size:1rem; font-weight:800; box-shadow:0 9px 22px rgba(11,31,92,.2); }
.quantity-popup, .confirm-purchase-popup { backdrop-filter:blur(7px); background:rgba(8,18,42,.62); }
.quantity-popup-content.quantity-popup-professional, .confirm-purchase-popup-content {
  width:min(100%,460px); border:1px solid rgba(148,163,184,.28); border-radius:24px;
  background:linear-gradient(155deg,#fff 0%,#f7faff 100%); box-shadow:0 28px 90px rgba(2,12,35,.32);
}
.quantity-popup-content.quantity-popup-professional { padding:26px; }
.quantity-popup-header { gap:12px; padding-bottom:16px; border-bottom:1px solid #e5edf7; }
.quantity-popup-header h3 { color:#10234d; font-size:1.2rem; font-weight:850; }
.quantity-event-title { margin:16px 0; padding:13px 15px; border-radius:13px; background:#edf4ff; color:#10234d; font-weight:750; }
.quantity-selector-wrapper { display:flex; align-items:center; justify-content:center; gap:14px; margin:20px 0; }
.quantity-selector-wrapper .qty-btn { width:46px; height:46px; border-radius:13px; background:#0b1f5c; color:#fff; font-size:1.35rem; box-shadow:0 5px 12px rgba(11,31,92,.18); }
.quantity-selector-wrapper input { width:90px; height:48px; border:1.5px solid #cbd8ea; border-radius:13px; text-align:center; font-size:1.2rem; font-weight:800; color:#10234d; }
.quantity-receipt, .confirm-purchase-popup-content .confirm-purchase-receipt { padding:16px 18px; border:1px solid #e0e9f5; border-radius:15px; background:#f4f8fe; }
.quantity-receipt .receipt-row, .confirm-purchase-popup-content .receipt-row { padding:8px 0; font-size:.9rem; }
.quantity-receipt .receipt-row.total, .confirm-purchase-popup-content .receipt-row.total { color:#0b1f5c; font-size:1.08rem; }
.quantity-popup-footer, .confirm-purchase-popup-content .confirm-purchase-footer { display:flex; gap:10px; margin-top:20px; }
.quantity-popup-footer button, .confirm-purchase-popup-content .confirm-purchase-footer button { min-height:48px; border-radius:13px; font-weight:800; }
#confirmBuyBtn, #confirmPurchaseFinalBtn { background:linear-gradient(135deg,#0b1f5c,#2563eb); box-shadow:0 8px 18px rgba(37,99,235,.2); }
.confirm-purchase-popup-content { padding:28px; }
.confirm-purchase-popup-content .confirm-purchase-icon { display:inline-flex; align-items:center; justify-content:center; width:46px; height:46px; border-radius:14px; background:#eaf2ff; color:#1d4ed8; }
.chat-float-btn {
  position:fixed !important; right:18px !important; bottom:calc(88px + env(safe-area-inset-bottom,0px)) !important;
  width:auto !important; min-width:62px; height:58px !important; padding:0 15px !important;
  display:flex !important; align-items:center; justify-content:center; gap:9px;
  border:2px solid rgba(255,255,255,.95) !important; border-radius:18px !important;
  background:linear-gradient(135deg,#123b91 0%,#2563eb 55%,#0b1f5c 100%) !important;
  color:#fff !important; font-size:1.35rem !important; font-weight:800;
  box-shadow:0 8px 26px rgba(11,31,92,.38),0 0 0 5px rgba(37,99,235,.12) !important;
  z-index:2147483000 !important; visibility:visible !important; opacity:1 !important;
  pointer-events:auto !important; transform:translateZ(0); isolation:isolate;
}
.chat-float-btn:hover { transform:translateY(-2px) scale(1.03); }
.chat-float-btn .chat-float-label { font-size:.82rem; letter-spacing:.02em; }
.chat-widget { z-index:2147482999 !important; width:min(360px,calc(100vw - 28px)); bottom:calc(158px + env(safe-area-inset-bottom,0px)) !important; right:14px !important; border:1px solid #dbe5f2; }
.chat-header { min-height:52px; align-items:center; }
.chat-header .chat-logo { font-weight:850; }
@media (max-width:520px) {
  .create-form { margin:12px 0 20px; padding:17px 14px; border-radius:17px; }
  .quantity-popup-content.quantity-popup-professional, .confirm-purchase-popup-content { padding:20px 16px; }
  .chat-float-btn { right:12px !important; bottom:calc(78px + env(safe-area-inset-bottom,0px)) !important; min-width:56px; height:54px !important; padding:0 12px !important; }
  .chat-float-btn .chat-float-label { font-size:.76rem; }
}

/* Betix biography profile components */
.betix-bio-editor{width:100%;margin:18px 0;padding:16px;border:1px solid #e5e7eb;border-radius:16px;background:#fff;box-shadow:0 6px 20px rgba(15,35,85,.06)}
.betix-bio-editor label{display:block;font-weight:700;color:#14275f;margin-bottom:8px}
.betix-bio-editor textarea{display:block;width:100%;min-height:86px;resize:vertical;border:1px solid #d8deea;border-radius:12px;padding:12px;font:inherit;box-sizing:border-box;background:#fbfcff;color:#182238}
.betix-bio-editor-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px}
.betix-bio-editor-footer small{color:#697386}
.betix-bio-editor-footer button{border:0;border-radius:999px;background:#173a91;color:#fff;padding:10px 18px;font-weight:700;cursor:pointer}
.betix-bio-editor-footer button:disabled{opacity:.6}
.betix-public-bio{margin:16px auto;max-width:620px;padding:14px 16px;text-align:left;background:#f6f8fc;border:1px solid #e4e9f2;border-radius:14px}
.betix-public-bio h3{margin:0 0 7px;font-size:1rem;color:#15275e}
.betix-public-bio p{margin:0 0 8px;white-space:pre-wrap;overflow-wrap:anywhere;color:#30394a}
.betix-public-bio small{color:#6b7280}

/* BETIX PROFILE REFRESH — clean, compact and social-profile layout */
.betix-profile-card{
  display:flex;flex-direction:column;align-items:stretch;gap:18px;
  padding:24px;background:linear-gradient(145deg,#10234d 0%,#1b315e 100%);
  border:1px solid rgba(255,255,255,.12);border-radius:22px;
}
.betix-profile-card::before{top:-125px;right:-65px;width:260px;height:260px;background:rgba(255,255,255,.055)}
.betix-profile-card::after{display:none}
.profile-identity-row{display:flex;align-items:center;gap:16px;position:relative;z-index:1;min-width:0}
.betix-profile-card .profile-avatar-placeholder-large{width:76px;height:76px;border:2px solid rgba(255,255,255,.32);background:rgba(255,255,255,.14);font-size:2rem}
.betix-profile-card .profile-header-info{min-width:0}
.betix-profile-card .profile-header-info h2{font-size:clamp(1.2rem,4vw,1.65rem);line-height:1.2;margin-bottom:7px;overflow-wrap:anywhere}
.betix-profile-card .profile-header-info p{font-size:.82rem;overflow-wrap:anywhere}
.betix-profile-card .profile-badges{margin-top:10px;gap:7px}
.betix-profile-card .profile-badge{font-size:.75rem;padding:6px 11px;background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.13)}
.betix-profile-card .betix-bio-editor{position:relative;z-index:1;margin:0;padding:16px;background:#fff;border:1px solid #e6ebf4;border-radius:16px;box-shadow:0 5px 18px rgba(0,0,0,.08)}
.betix-profile-card .betix-bio-editor textarea{min-height:76px;max-height:150px}
.betix-profile-card .betix-own-social-stats{position:relative;z-index:1;display:flex;gap:22px;margin:0;padding:2px 3px}
.betix-profile-card .betix-own-social-stats button{color:#fff;gap:6px}
.betix-profile-card .betix-own-social-stats strong{color:#fff;font-size:1rem}
.betix-profile-card .betix-own-social-stats span{color:rgba(255,255,255,.78)}

/* Public profile follow action sits beside the name, like X */
.betix-public-profile-top{display:flex;align-items:center;gap:12px;margin:0 0 10px;min-width:0}
.betix-public-profile-avatar{width:64px;height:64px;flex:0 0 64px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#eaf0fb;color:#173a91;font-size:1.7rem;border:2px solid #dbe5f5}
.betix-public-identity{flex:1;min-width:0}
.betix-public-identity h2{margin:0;color:#14234a;font-size:1.2rem;font-weight:850;overflow-wrap:anywhere}
.betix-public-identity .betix-public-handle{margin:3px 0 0;color:#64748b;font-size:.88rem}
.betix-public-follow-btn{flex:0 0 auto;border:0;border-radius:999px;padding:10px 18px;background:#173a91;color:#fff;font-weight:800;font-size:.88rem;cursor:pointer;min-height:40px;box-shadow:0 4px 12px rgba(23,58,145,.18)}
.betix-public-follow-btn.is-following{background:#eef2f8;color:#1d2b49;border:1px solid #d6deeb;box-shadow:none}
.betix-public-profile{background:#fff;border-radius:22px;overflow:auto;max-height:min(88vh,850px);width:min(620px,calc(100vw - 24px));padding:24px;box-shadow:0 24px 70px rgba(0,0,0,.25)}
.betix-public-profile-backdrop{position:fixed;inset:0;z-index:100000;background:rgba(7,16,37,.68);display:flex;align-items:center;justify-content:center;padding:12px}
.betix-public-profile-cover{height:84px;margin:-24px -24px 18px;background:linear-gradient(120deg,#10234d,#244b9b)}
.betix-public-profile-close{position:sticky;float:right;top:0;z-index:2;border:0;border-radius:50%;width:36px;height:36px;background:rgba(255,255,255,.92);color:#172554;font-size:1.5rem;cursor:pointer;margin:-12px -12px 0 0}
.betix-public-profile-body>h3{margin:22px 0 12px;color:#14234a}
.betix-public-stats{display:flex;gap:20px;flex-wrap:wrap;margin:16px 0;padding:13px 0;border-top:1px solid #e8edf5;border-bottom:1px solid #e8edf5}
.betix-public-stats button,.betix-public-stats>div{border:0;background:none;color:#24324d;display:flex;gap:5px;align-items:baseline;cursor:pointer}
.betix-public-stats strong{font-weight:850}.betix-public-stats span{color:#64748b;font-size:.85rem}

/* Event detail: readable labels and stable header layout on narrow screens */
.event-detail-header{gap:8px;flex-wrap:nowrap}
.event-detail-header .detail-title{min-width:0;white-space:normal;line-height:1.2;font-size:clamp(.88rem,2.8vw,1.08rem)}
.event-detail-header .detail-category{flex:0 0 auto;white-space:nowrap;font-size:.64rem;padding:5px 9px}
.event-detail-grid .grid-item{display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-width:0}
.event-detail-grid .detail-field-label{font-size:.68rem;font-weight:800;text-transform:uppercase;letter-spacing:.045em;color:#718096}
.event-detail-grid .detail-field-value{display:flex;align-items:flex-start;gap:7px;line-height:1.4;overflow-wrap:anywhere;color:#1f2937}
.event-detail-grid .detail-field-value>i{color:#e5a900;flex:0 0 auto;margin-top:3px}
.event-detail-grid .grid-item:has(.price-label-badge),.event-detail-grid .grid-item:has(.tickets-label-badge){justify-content:flex-end}
@media(max-width:600px){
  .betix-profile-card{padding:18px 16px;gap:14px;border-radius:19px}
  .profile-identity-row{gap:12px}
  .betix-profile-card .profile-avatar-placeholder-large{width:66px;height:66px}
  .betix-profile-card .profile-badges{gap:6px}
  .betix-profile-card .profile-badge{font-size:.68rem;padding:5px 8px}
  .betix-profile-card .betix-bio-editor{padding:13px}
  .betix-profile-card .betix-own-social-stats{gap:18px}
  .betix-public-profile{padding:18px}
  .betix-public-profile-cover{margin:-18px -18px 16px}
  .betix-public-profile-top{gap:9px}
  .betix-public-profile-avatar{width:54px;height:54px;flex-basis:54px}
  .betix-public-follow-btn{padding:9px 14px;font-size:.82rem}
  .event-detail-header{padding:12px 10px;gap:6px}
  .event-detail-header .back-btn-detail,.event-detail-header .modal-close-detail{width:34px;height:34px;flex:0 0 34px}
  .event-detail-header .detail-title{margin:0 2px;text-align:left}
  .event-detail-grid{grid-template-columns:1fr 1fr;gap:14px 12px;padding:14px}
}

/* BETIX EVENT DETAIL — spacious desktop layout and clean mobile header */
.event-detail-modal .modal-content{
  width:min(1000px,96vw);max-width:1000px;max-height:94vh;padding:0;
  border-radius:22px;overflow:hidden;display:flex;flex-direction:column;
}
.event-detail-header{
  display:grid;grid-template-columns:48px minmax(0,1fr);align-items:center;gap:14px;
  padding:18px 24px;background:linear-gradient(120deg,#0b1f5c,#1c315c);
}
.event-detail-header-actions{display:flex;flex-direction:column;gap:8px;align-items:center}
.event-detail-heading{min-width:0;display:flex;flex-direction:column;gap:10px}
.event-detail-header .detail-title{
  display:block;min-width:0;margin:0;text-align:left;white-space:normal;overflow:visible;
  overflow-wrap:anywhere;text-overflow:clip;font-size:clamp(1.15rem,2.4vw,1.8rem);line-height:1.2;font-weight:850;
}
.event-detail-tags{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.event-detail-header .detail-category{font-size:.72rem;padding:6px 12px}
.event-detail-header .event-demo-badge{margin:0!important;white-space:nowrap}
.event-detail-modal .event-carousel-wrapper{
  width:100%;height:clamp(280px,55vh,560px);min-height:280px;max-height:560px;
  background:#080f22;display:block;
}
.event-detail-modal .event-carousel{height:100%;width:100%;}
.event-detail-modal .carousel-track,.event-detail-modal .carousel-slide{height:100%;}
.event-detail-modal .carousel-slide img{
  width:100%;height:100%;object-fit:contain;object-position:center;background:#080f22;
}
.event-detail-modal .carousel-dots{bottom:16px;z-index:4}
.event-detail-modal .carousel-counter{bottom:14px;right:16px;z-index:4}
.event-detail-body{max-height:none;min-height:0;overflow-y:auto;padding:24px clamp(18px,4vw,42px) 20px;flex:1}
.event-detail-grid{gap:18px 26px;padding:22px;border-radius:16px}
.event-detail-grid .grid-item{font-size:.98rem}
.event-detail-grid .detail-field-label{font-size:.76rem;letter-spacing:.06em}
.event-detail-grid .detail-field-value{font-size:1rem;line-height:1.45}
.event-detail-footer{padding:14px clamp(18px,4vw,42px);background:#fff;border-top:1px solid #e8edf4;}
.event-detail-footer .detail-buy-btn{max-width:520px;display:block;margin:0 auto;border-radius:13px;padding:15px 20px}
.betix-event-image-viewer{position:fixed;inset:0;z-index:100500;background:rgba(3,8,20,.96);display:none;align-items:center;justify-content:center;padding:56px 64px 72px}
.betix-event-image-viewer.is-open{display:flex}
.betix-gallery-image{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;border-radius:8px;box-shadow:0 16px 60px rgba(0,0,0,.35)}
.betix-event-image-viewer button{position:absolute;border:0;border-radius:50%;width:48px;height:48px;background:rgba(255,255,255,.16);color:#fff;font-size:1.15rem;cursor:pointer;display:flex;align-items:center;justify-content:center}
.betix-event-image-viewer button:hover{background:rgba(255,255,255,.28)}
.betix-event-image-viewer .betix-gallery-close{top:18px;right:18px}
.betix-event-image-viewer .betix-gallery-prev{left:16px;top:50%;transform:translateY(-50%)}
.betix-event-image-viewer .betix-gallery-next{right:16px;top:50%;transform:translateY(-50%)}
.betix-gallery-counter{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);color:#fff;background:rgba(255,255,255,.14);padding:7px 14px;border-radius:20px;font-size:.9rem;font-weight:700}
@media(max-width:600px){
 .event-detail-modal .modal-content{width:100%;max-width:none;height:100dvh;max-height:100dvh;border-radius:0}
 .event-detail-header{grid-template-columns:38px minmax(0,1fr);gap:10px;padding:14px 12px}
 .event-detail-header-actions{gap:7px}
 .event-detail-header .back-btn-detail,.event-detail-header .modal-close-detail{width:34px;height:34px;flex:0 0 34px}
 .event-detail-header .detail-title{font-size:1.12rem;line-height:1.25}
 .event-detail-tags{gap:6px}
 .event-detail-header .detail-category{font-size:.65rem;padding:5px 9px}
 .event-detail-modal .event-carousel-wrapper{height:42vh;min-height:260px;max-height:440px}
 .event-detail-body{padding:18px 14px 16px}
 .event-detail-grid{grid-template-columns:1fr 1fr;gap:16px 12px;padding:15px}
 .event-detail-grid .detail-field-value{font-size:.9rem}
 .event-detail-footer{padding:12px 14px calc(12px + env(safe-area-inset-bottom))}
 .betix-event-image-viewer{padding:58px 12px 72px}
 .betix-event-image-viewer button{width:42px;height:42px}
 .betix-event-image-viewer .betix-gallery-prev{left:8px}
 .betix-event-image-viewer .betix-gallery-next{right:8px}
}


/* BETIX DIGITAL PROFILE — full-width, responsive business-card presentation */
#profilePage .profile-page-content{max-width:1180px;margin:0 auto;padding:clamp(12px,2.4vw,28px)}
#profilePage .betix-digital-profile-card{position:relative;display:block!important;overflow:hidden;border:1px solid #dbe3f2;border-radius:26px;background:#fff!important;color:#111827!important;box-shadow:0 18px 48px rgba(8,25,72,.14);padding:0!important}
#profilePage .betix-profile-cover-band{min-height:112px;padding:22px clamp(18px,4vw,42px);display:flex;align-items:flex-start;justify-content:space-between;gap:12px;background:linear-gradient(120deg,#07163f 0%,#12347c 62%,#1d4ed8 100%);color:#fff}
#profilePage .betix-profile-brand{font-size:clamp(18px,2vw,25px);font-weight:950;letter-spacing:3px}
#profilePage .betix-profile-cover-caption{font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#ffd54a}
#profilePage .betix-profile-identity-row{position:relative;display:grid!important;grid-template-columns:clamp(88px,15vw,148px) minmax(0,1fr);align-items:center;gap:clamp(14px,3vw,28px);padding:0 clamp(18px,4vw,42px);margin-top:-42px}
#profilePage .profile-header-avatar{width:clamp(88px,15vw,148px);height:clamp(88px,15vw,148px);border:6px solid #fff;border-radius:24px;background:#0b1f5c;box-shadow:0 8px 24px rgba(4,16,48,.22);overflow:hidden}
#profilePage .profile-avatar-placeholder-large{width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(145deg,#102b69,#07163f);color:#fff;border-radius:16px}
#profilePage .profile-header-info{min-width:0;padding-top:44px}
#profilePage .profile-header-info h2{font-size:clamp(22px,4vw,34px);line-height:1.15;color:#0b1f5c;margin:0 0 8px;font-weight:900;overflow-wrap:anywhere}
#profilePage .profile-handle-line,#profilePage .profile-member-line{font-size:clamp(12px,1.7vw,15px);color:#64748b;margin:5px 0;overflow-wrap:anywhere}
#profilePage .profile-handle-line i,#profilePage .profile-member-line i{color:#e5a900;margin-right:7px}
#profilePage .betix-profile-contact-grid{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:12px}
#profilePage .betix-profile-contact-item{align-items:center;gap:7px;min-width:0;color:#475569;font-size:13px;overflow-wrap:anywhere}
#profilePage .betix-profile-contact-item i{color:#d99c00;flex:0 0 auto}
#profilePage .profile-badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
#profilePage .profile-badge{border:1px solid #e5eaf3;background:#f7f9fd;color:#14244b;border-radius:999px;padding:7px 12px;font-size:13px}
#profilePage .profile-badge i{color:#e5a900}
#profilePage .betix-profile-bio-panel{margin:24px clamp(18px,4vw,42px) 0!important;padding:18px 20px!important;border:1px solid #e4e9f2;border-radius:18px;background:#f8faff!important}
#profilePage .betix-profile-bio-panel label{display:block;color:#0b1f5c;font-size:17px;font-weight:850;margin-bottom:9px}
#profilePage .betix-profile-bio-panel textarea{width:100%;min-height:100px;border:1px solid #d5deed;border-radius:13px;padding:13px 15px;background:#fff;color:#1f2937;resize:vertical}
#profilePage .betix-bio-editor-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px}
#profilePage .betix-bio-editor-footer small{color:#64748b}
#profilePage .betix-bio-editor-footer button{border:0;border-radius:999px;padding:11px 22px;background:#102f83;color:#fff;font-weight:800}
#profilePage .betix-profile-social-row{margin:18px clamp(18px,4vw,42px) 24px!important;padding:12px 0;border-top:1px solid #edf0f5;display:flex;gap:28px}
#profilePage .betix-profile-social-row button{color:#14244b!important;align-items:center;gap:7px}
#profilePage .betix-profile-social-row strong{font-size:20px;color:#0b1f5c}
#profilePage .profile-stats-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:18px 0}
#profilePage .stat-card{border:1px solid #e5eaf3;border-radius:18px;background:#fff;box-shadow:0 6px 20px rgba(8,25,72,.06);min-width:0}
#profilePage .betix-own-posts-section{border:1px solid #e5eaf3;border-radius:20px;background:#fff;padding:clamp(16px,3vw,26px)}
#profilePage .betix-own-posts-heading h3{color:#0b1f5c}
#betixPublicProfileModal .betix-public-profile{width:min(100%,1040px)!important;max-width:1040px!important;max-height:min(94dvh,1100px)!important;overflow:auto;border-radius:24px!important;background:#fff!important;color:#111827;box-shadow:0 24px 80px rgba(0,0,0,.3)}
#betixPublicProfileModal .betix-public-profile-cover{height:130px!important;background:linear-gradient(120deg,#07163f,#12347c 65%,#1d4ed8)!important}
#betixPublicProfileModal .betix-public-profile-body{padding:0 clamp(18px,4vw,42px) 30px!important}
#betixPublicProfileModal .betix-public-profile-top{display:flex!important;align-items:flex-end!important;gap:18px!important;flex-wrap:wrap;margin-top:-48px!important}
#betixPublicProfileModal .betix-public-profile-avatar{width:112px!important;height:112px!important;flex:0 0 112px;border:6px solid #fff!important;border-radius:24px!important;background:#0b1f5c!important;color:#fff!important;box-shadow:0 8px 24px rgba(4,16,48,.22)}
#betixPublicProfileModal .betix-public-identity{flex:1;min-width:180px;padding-bottom:8px}
#betixPublicProfileModal .betix-public-identity h2{font-size:clamp(24px,4vw,36px)!important;color:#0b1f5c!important;overflow-wrap:anywhere}
#betixPublicProfileModal .betix-public-handle,#betixPublicProfileModal .betix-public-location{color:#64748b!important}
#betixPublicProfileModal .betix-public-follow-btn{border-radius:999px!important;background:#0b1f5c!important;border:2px solid #f5bd20!important;color:#fff!important;padding:11px 22px!important;font-weight:850!important}
#betixPublicProfileModal .betix-public-bio{margin-top:22px!important;border:1px solid #e5eaf3!important;border-radius:18px!important;background:#f8faff!important;padding:18px!important}
#betixPublicProfileModal .betix-public-stats{display:flex!important;flex-wrap:wrap;gap:22px!important;border-bottom:1px solid #e8edf5;padding:18px 0!important}
#betixPublicProfileModal .betix-public-stats strong{color:#0b1f5c!important}
#betixPublicProfileModal .betix-public-profile-close{position:sticky!important;top:10px!important;float:right;margin:10px 10px -42px 0;z-index:5;background:#fff!important;color:#0b1f5c!important;border:1px solid #e5eaf3!important}
@media(max-width:640px){
 #profilePage .profile-page-content{padding:10px}
 #profilePage .betix-profile-cover-band{min-height:94px;padding:17px 18px}
 #profilePage .betix-profile-identity-row{grid-template-columns:82px minmax(0,1fr);gap:12px;margin-top:-34px;padding:0 16px}
 #profilePage .profile-header-avatar{width:82px;height:82px;border-width:4px;border-radius:18px}
 #profilePage .profile-header-info{padding-top:38px}
 #profilePage .profile-header-info h2{font-size:21px}
 #profilePage .profile-badges{gap:5px}
 #profilePage .profile-badge{font-size:11px;padding:6px 9px}
 #profilePage .betix-profile-contact-grid{gap:6px 10px}
 #profilePage .betix-profile-contact-item{font-size:11px;max-width:100%}
 #profilePage .betix-profile-bio-panel{margin:18px 14px 0!important;padding:14px!important}
 #profilePage .betix-profile-social-row{margin:14px 16px 18px!important;gap:22px}
 #profilePage .profile-stats-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 #betixPublicProfileModal .betix-public-profile{width:calc(100vw - 12px)!important;max-height:94dvh!important;border-radius:18px!important}
 #betixPublicProfileModal .betix-public-profile-cover{height:100px!important}
 #betixPublicProfileModal .betix-public-profile-top{gap:10px!important}
 #betixPublicProfileModal .betix-public-profile-avatar{width:84px!important;height:84px!important;flex-basis:84px;border-radius:18px!important}
 #betixPublicProfileModal .betix-public-follow-btn{padding:9px 15px!important}
}


/* FINAL PROFILE POLISH — circular gold avatar, clean cover and aligned identity */
#profilePage .betix-digital-profile-card{border-radius:28px!important;background:#fff!important;overflow:hidden!important}
#profilePage .betix-profile-cover-band{width:100%!important;min-height:118px!important;height:118px!important;border-radius:0!important;background:linear-gradient(115deg,#071638 0%,#102b69 55%,#214db7 100%)!important;position:relative!important;align-items:flex-start!important}
#profilePage .betix-profile-cover-band:after{content:"";position:absolute;width:190px;height:190px;border:1px solid rgba(255,211,70,.28);border-radius:50%;right:-52px;top:-104px;box-shadow:0 0 0 18px rgba(255,211,70,.05),0 0 0 38px rgba(255,211,70,.035)}
#profilePage .betix-profile-identity-row{margin:0!important;padding:0 30px!important;display:grid!important;grid-template-columns:132px minmax(0,1fr)!important;gap:22px!important;align-items:center!important}
#profilePage .profile-header-avatar{width:132px!important;height:132px!important;border-radius:50%!important;padding:6px!important;background:#f5bd20!important;border:0!important;box-shadow:0 8px 24px rgba(7,22,56,.18)!important;margin-top:-54px!important;z-index:2}
#profilePage .profile-avatar-placeholder-large{width:100%!important;height:100%!important;border-radius:50%!important;background:linear-gradient(145deg,#102b69,#071638)!important;border:4px solid #fff!important;color:#fff!important;overflow:hidden}
#profilePage .profile-header-info{padding-top:18px!important}
#profilePage .profile-header-info h2{font-size:clamp(22px,3vw,32px)!important;font-weight:850!important;letter-spacing:-.6px!important;line-height:1.15!important;margin:0 0 8px!important;color:#0a1c49!important}
#profilePage .profile-header-info .profile-handle-line{font-size:15px!important;font-weight:650!important;color:#64748b!important}
#profilePage .betix-profile-contact-grid{margin-top:14px!important}
#profilePage .betix-profile-bio-panel{margin-top:24px!important}
#betixPublicProfileModal .betix-public-profile{position:relative!important;width:min(760px,calc(100vw - 28px))!important;max-width:760px!important;padding:0!important;border-radius:28px!important;overflow:auto!important;background:#fff!important}
#betixPublicProfileModal .betix-public-profile-cover{display:block!important;width:100%!important;height:150px!important;margin:0!important;padding:0!important;border-radius:0!important;background:linear-gradient(115deg,#071638 0%,#102b69 55%,#214db7 100%)!important;position:relative!important}
#betixPublicProfileModal .betix-public-profile-cover:after{content:"BETIX";position:absolute;left:28px;top:24px;color:#fff;font-weight:950;letter-spacing:4px;font-size:20px}
#betixPublicProfileModal .betix-public-profile-close{position:absolute!important;right:18px!important;top:18px!important;float:none!important;margin:0!important;width:42px!important;height:42px!important;border:2px solid #f5bd20!important;border-radius:50%!important;background:#fff!important;color:#0b1f5c!important;font-size:25px!important;box-shadow:0 4px 14px rgba(0,0,0,.12)!important}
#betixPublicProfileModal .betix-public-profile-body{padding:0 30px 30px!important}
#betixPublicProfileModal .betix-public-profile-top{display:grid!important;grid-template-columns:116px minmax(0,1fr) auto!important;align-items:center!important;gap:18px!important;margin:-58px 0 0!important;position:relative!important}
#betixPublicProfileModal .betix-public-profile-avatar{width:116px!important;height:116px!important;flex:0 0 116px!important;display:flex!important;align-items:center!important;justify-content:center!important;border:6px solid #fff!important;border-radius:50%!important;padding:5px!important;background:#f5bd20!important;color:#fff!important;box-shadow:0 8px 22px rgba(7,22,56,.2)!important;font-size:30px!important}
#betixPublicProfileModal .betix-public-profile-avatar span{width:100%!important;height:100%!important;display:flex!important;align-items:center!important;justify-content:center!important;border-radius:50%!important;background:linear-gradient(145deg,#173a91,#071638)!important;color:#fff!important;font-weight:900!important;letter-spacing:1px!important}
#betixPublicProfileModal .betix-public-identity{min-width:0!important;padding:54px 0 0!important}
#betixPublicProfileModal .betix-public-identity h2{font-size:clamp(23px,3.2vw,32px)!important;line-height:1.15!important;font-weight:850!important;letter-spacing:-.5px!important;color:#0a1c49!important;margin:0 0 6px!important;overflow-wrap:anywhere!important}
#betixPublicProfileModal .betix-public-identity .betix-public-handle{font-size:15px!important;color:#64748b!important;margin:0!important}
#betixPublicProfileModal .betix-public-follow-btn{align-self:center!important;margin-top:50px!important;white-space:nowrap!important;background:#102f83!important;border:2px solid #f5bd20!important;color:#fff!important;border-radius:999px!important;padding:11px 22px!important;font-size:14px!important;font-weight:850!important;box-shadow:0 5px 14px rgba(16,47,131,.16)!important}
#betixPublicProfileModal .betix-public-follow-btn.is-following{background:#f4f6fa!important;color:#102f83!important;border-color:#d8e0ed!important}
#betixPublicProfileModal .betix-public-location{margin:20px 0 0!important;color:#64748b!important;font-size:15px!important}
#betixPublicProfileModal .betix-public-bio{margin-top:22px!important;border:1px solid #e1e8f4!important;border-radius:20px!important;background:#f8faff!important;padding:20px!important}
#betixPublicProfileModal .betix-public-bio h3{margin:0 0 10px!important;color:#102b69!important;font-size:17px!important}
#betixPublicProfileModal .betix-public-bio p{color:#263449!important;line-height:1.55!important}
#betixPublicProfileModal .betix-public-stats{gap:22px!important;padding:18px 0!important}
#betixPublicProfileModal .betix-public-stats strong{color:#102b69!important;font-size:19px!important}
#betixPublicProfileModal .betix-public-profile-body>h3{color:#102b69!important;font-size:21px!important;margin:24px 0 14px!important}
#betixPublicProfileModal .betix-public-posts{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px!important}
#betixPublicProfileModal .betix-public-post{width:100%!important;min-width:0!important;border:1px solid #e5eaf2!important;border-radius:18px!important;overflow:hidden!important;background:#fff!important;display:flex!important;flex-direction:column!important;text-align:left!important;padding:0!important}
#betixPublicProfileModal .betix-public-post img{width:100%!important;height:160px!important;object-fit:cover!important}
#betixPublicProfileModal .betix-public-post>span{padding:11px 13px!important;display:flex!important;flex-direction:column!important;gap:5px!important}
#betixPublicProfileModal .betix-public-post strong{color:#102b69!important;font-size:14px!important}
#betixPublicProfileModal .betix-public-post small{color:#64748b!important;line-height:1.4!important}
@media(max-width:600px){
 #profilePage .betix-profile-cover-band{height:100px!important;min-height:100px!important}
 #profilePage .betix-profile-identity-row{grid-template-columns:86px minmax(0,1fr)!important;gap:14px!important;padding:0 18px!important}
 #profilePage .profile-header-avatar{width:86px!important;height:86px!important;margin-top:-38px!important;padding:4px!important}
 #profilePage .profile-header-info{padding-top:13px!important}
 #profilePage .profile-header-info h2{font-size:21px!important}
 #betixPublicProfileModal .betix-public-profile{width:calc(100vw - 16px)!important;max-height:92dvh!important;border-radius:22px!important}
 #betixPublicProfileModal .betix-public-profile-cover{height:112px!important}
 #betixPublicProfileModal .betix-public-profile-body{padding:0 16px 22px!important}
 #betixPublicProfileModal .betix-public-profile-top{grid-template-columns:82px minmax(0,1fr)!important;gap:12px!important;margin-top:-42px!important}
 #betixPublicProfileModal .betix-public-profile-avatar{width:82px!important;height:82px!important;flex-basis:82px!important;padding:4px!important;border-width:4px!important;font-size:23px!important}
 #betixPublicProfileModal .betix-public-identity{padding-top:40px!important}
 #betixPublicProfileModal .betix-public-identity h2{font-size:20px!important}
 #betixPublicProfileModal .betix-public-identity .betix-public-handle{font-size:12px!important}
 #betixPublicProfileModal .betix-public-follow-btn{grid-column:1/-1!important;justify-self:start!important;margin:12px 0 0!important;padding:9px 18px!important}
 #betixPublicProfileModal .betix-public-location{margin-top:14px!important}
 #betixPublicProfileModal .betix-public-posts{grid-template-columns:1fr!important}
 #betixPublicProfileModal .betix-public-post{display:grid!important;grid-template-columns:112px minmax(0,1fr)!important;align-items:stretch!important}
 #betixPublicProfileModal .betix-public-post img{height:100%!important;min-height:100px!important}
 #betixPublicProfileModal .betix-public-post>span{justify-content:center!important}
}


/* Final profile card refinement: empty cover, no exposed wallet/contact details */
#profilePage .betix-profile-cover-band{
  min-height:clamp(88px,14vw,132px);
  padding:0!important;
  position:relative;
  background:linear-gradient(112deg,#07163f 0%,#102d70 58%,#1c49b8 100%)!important;
}
#profilePage .betix-profile-cover-band::before{
  content:"";position:absolute;width:230px;height:230px;right:-76px;top:-145px;
  border:1px solid rgba(255,199,36,.42);border-radius:50%;
  box-shadow:0 0 0 24px rgba(255,255,255,.035),0 0 0 48px rgba(255,199,36,.045);
  pointer-events:none;
}
#profilePage .betix-profile-brand,
#profilePage .betix-profile-cover-caption{display:none!important}
#profilePage .profile-header-info{padding-top:42px}
#profilePage .profile-header-info h2{margin-bottom:10px}
#profilePage .profile-handle-line,
#profilePage #profileWalletDisplay,
#profilePage .betix-profile-contact-item:not(#betixProfileCountryRow){display:none!important}
#profilePage .betix-profile-contact-grid{margin-top:9px}
#profilePage #betixProfileCountryRow{display:flex!important}
#profilePage .betix-profile-social-row{justify-content:flex-start}
#betixPublicProfileModal .betix-public-follow-btn{
  min-width:126px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;
  background:#102f83!important;border:2px solid #f2bd22!important;color:#fff!important;
  box-shadow:0 7px 18px rgba(16,47,131,.18);font-weight:850;letter-spacing:.2px;
}
#betixPublicProfileModal .betix-public-follow-btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
@media(max-width:640px){
 #profilePage .betix-profile-cover-band{min-height:92px}
 #profilePage .profile-header-info{padding-top:37px}
}


/* Pi Sign-In button — separate from native Pi SDK payment connection */
.betix-pi-signin-btn{
  width:calc(100% - 32px);margin:10px 16px 0;padding:12px 15px;
  display:flex;align-items:center;justify-content:center;gap:9px;
  border:1px solid rgba(245,180,0,.8);border-radius:12px;
  background:linear-gradient(135deg,#fff 0%,#f8faff 100%);
  color:#0b1f5c;font-weight:800;font-size:14px;cursor:pointer;
  box-shadow:0 5px 16px rgba(8,20,63,.09);transition:transform .18s,box-shadow .18s;
}
.betix-pi-signin-btn i{color:#d99c00}
.betix-pi-signin-btn:hover{transform:translateY(-1px);box-shadow:0 8px 20px rgba(8,20,63,.14)}
.betix-pi-signin-status{min-height:0;margin:7px 16px 0;text-align:center;color:#64748b;font-size:11px;overflow-wrap:anywhere}
.betix-pi-signin-status:empty{display:none}


.betix-pi-signin-btn.loading,
.betix-pi-signin-btn:disabled{opacity:.65;cursor:wait;pointer-events:none}
.betix-pi-signin-btn.loading::after{content:"";width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:betixPiSpin .7s linear infinite}
@keyframes betixPiSpin{to{transform:rotate(360deg)}}

/* Betix purchase confirmation: responsive, ordered and accessible */
.success-popup { overflow-y: auto; align-items: center; }
.success-popup-content { max-height: calc(100dvh - 36px); overflow-y: auto; box-sizing: border-box; }
.success-ticket-info { display: grid; gap: 0; padding: 14px 16px; }
.success-ticket-info .ticket-line { display: grid; grid-template-columns: minmax(88px, 0.8fr) minmax(0, 1.5fr); align-items: start; gap: 12px; padding: 9px 0; line-height: 1.35; }
.success-ticket-info .ticket-value { text-align: right; overflow-wrap: anywhere; word-break: break-word; }
.success-buttons { display: grid; grid-template-columns: 1fr 1.15fr; gap: 10px; }
.success-buttons .btn-secondary, .success-buttons .btn-primary { min-height: 48px; padding: 12px 10px; display: inline-flex; justify-content: center; align-items: center; gap: 7px; line-height: 1.25; }
@media (max-width: 520px) { .success-popup { padding: 12px; align-items: center; } .success-popup-content { max-width: 100%; max-height: calc(100dvh - 24px); padding: 22px 16px 18px; border-radius: 22px; } .success-popup-header h3 { font-size: 1.2rem; text-align: left; } .success-message { font-size: .96rem; line-height: 1.45; } .success-submessage { line-height: 1.45; } .success-ticket-info .ticket-line { grid-template-columns: minmax(76px, .75fr) minmax(0, 1.25fr); font-size: .82rem; gap: 8px; } .success-buttons { grid-template-columns: 1fr; } .success-buttons .btn-secondary, .success-buttons .btn-primary { width: 100%; min-height: 50px; font-size: .92rem; } }


/* Purchase confirmation: keep both actions visible on phones and desktops. */
.success-popup { padding: 14px; align-items: center; }
.success-popup-content {
  display: flex !important; flex-direction: column !important;
  width: min(100%, 620px) !important; max-height: calc(100dvh - 28px) !important;
  overflow: hidden !important; box-sizing: border-box !important;
}
.success-ticket-info {
  min-height: 0; overflow-y: auto; overscroll-behavior: contain;
  scrollbar-width: thin;
}
.success-buttons {
  position: sticky; bottom: 0; z-index: 5; flex: 0 0 auto;
  display: grid !important; grid-template-columns: minmax(0,1fr) minmax(0,1fr) !important;
  gap: 10px !important; padding: 12px 0 2px !important;
  margin-top: 12px !important; background: #fff !important;
}
.success-buttons .btn-secondary, .success-buttons .btn-primary {
  width: 100% !important; min-width: 0 !important; min-height: 54px !important;
  padding: 10px 8px !important; white-space: normal !important;
  overflow-wrap: anywhere !important; text-align: center !important;
  font-size: clamp(12px, 2.5vw, 15px) !important; line-height: 1.25 !important;
}
@media (max-width: 520px) {
  .success-popup { padding: 8px !important; }
  .success-popup-content { max-height: calc(100dvh - 16px) !important; padding: 18px 14px 12px !important; }
  .success-buttons { grid-template-columns: minmax(0,1fr) minmax(0,1fr) !important; gap: 8px !important; }
  .success-buttons .btn-secondary, .success-buttons .btn-primary { min-height: 58px !important; font-size: 12px !important; }
  .success-ticket-info .ticket-line { grid-template-columns: minmax(72px,.8fr) minmax(0,1.2fr) !important; }
}
body.dark-mode .success-buttons { background: #1f2937 !important; }

/* Betix purchase confirmation: compact, balanced and fully visible on mobile/desktop */
.success-popup { padding: 12px !important; }
.success-popup-content { width: min(100%, 430px) !important; max-width: 430px !important; max-height: min(78dvh, 650px) !important; overflow-y: auto !important; padding: 17px 18px 16px !important; border-radius: 20px !important; }
.success-popup-header { margin-bottom: 7px !important; }
.success-popup-header h3 { font-size: clamp(1.05rem, 3.8vw, 1.3rem) !important; }
.success-icon { width: 48px !important; height: 48px !important; margin: 5px auto 9px !important; }
.success-message { font-size: .92rem !important; line-height: 1.35 !important; margin: 7px 0 4px !important; }
.success-submessage { font-size: .78rem !important; line-height: 1.3 !important; margin: 4px 0 10px !important; }
.success-ticket-info { padding: 8px 12px !important; margin: 8px 0 12px !important; }
.success-ticket-info .ticket-line { padding: 5px 0 !important; font-size: .76rem !important; gap: 8px !important; }
.success-ticket-info .ticket-label { font-size: .76rem !important; }
.success-ticket-info .ticket-value { font-size: .74rem !important; }
.success-buttons { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 9px !important; }
.success-buttons .btn-secondary, .success-buttons .btn-primary { width: 100% !important; min-width: 0 !important; min-height: 44px !important; padding: 9px 7px !important; font-size: clamp(.68rem, 2.6vw, .82rem) !important; line-height: 1.2 !important; white-space: normal !important; }
@media (max-width: 390px) { .success-popup-content { padding: 14px 12px !important; } .success-buttons { gap: 6px !important; } .success-buttons .btn-secondary, .success-buttons .btn-primary { font-size: .67rem !important; } }

/* Compact purchase summary: keep essential details, remove reference row from the compact receipt */
.success-ticket-info .ticket-line:last-child { display:none !important; }

/* BETIX DESKTOP + MOBILE LAYOUT REFINEMENT — December 2026 */
@media (min-width: 769px) {
  /* Event detail: wider dialog, readable content and permanently visible purchase action. */
  #eventDetailModal.event-detail-modal { align-items: center !important; justify-content: center !important; padding: 28px !important; }
  #eventDetailModal .modal-content {
    width: min(1120px, calc(100vw - 72px)) !important;
    max-width: 1120px !important;
    height: min(88vh, 900px) !important;
    max-height: 88vh !important;
    min-height: 620px !important;
    display: flex;
    flex-direction: column !important;
    overflow: hidden !important;
    border-radius: 22px !important;
  }
  #eventDetailModal #eventDetailContent { display:flex !important; flex-direction:column !important; min-height:0 !important; height:100% !important; }
  #eventDetailModal .event-detail-header { flex:0 0 auto !important; padding:18px 26px !important; }
  #eventDetailModal .event-carousel-wrapper { height:clamp(210px, 28vh, 310px) !important; min-height:210px !important; flex:0 0 auto !important; }
  #eventDetailModal .event-detail-body { flex:1 1 auto !important; min-height:0 !important; max-height:none !important; overflow-y:auto !important; padding:22px 34px !important; }
  #eventDetailModal .event-detail-grid { grid-template-columns:repeat(3,minmax(0,1fr)) !important; gap:20px 28px !important; }
  #eventDetailModal .event-detail-footer { flex:0 0 auto !important; position:relative !important; z-index:5 !important; padding:16px 30px !important; box-shadow:0 -8px 22px rgba(15,30,65,.06) !important; }
  #eventDetailModal .event-detail-footer .detail-buy-btn { width:min(620px,100%) !important; max-width:620px !important; min-height:54px !important; font-size:1rem !important; }

  /* Public profile: keep bio within the content column and use a vertical publication list. */
  #betixPublicProfileModal .betix-public-profile { width:min(980px,calc(100vw - 80px)) !important; max-width:980px !important; max-height:90vh !important; overflow-y:auto !important; }
  #betixPublicProfileModal .betix-public-profile-body { width:100% !important; max-width:none !important; min-width:0 !important; box-sizing:border-box !important; overflow-wrap:anywhere !important; }
  #betixPublicProfileModal .betix-public-bio { width:100% !important; max-width:none !important; margin:22px 0 !important; box-sizing:border-box !important; }
  #betixPublicProfileModal .betix-public-posts { display:flex !important; flex-direction:column !important; gap:12px !important; width:100% !important; }
  #betixPublicProfileModal .betix-public-post { display:grid !important; grid-template-columns:150px minmax(0,1fr) auto !important; align-items:center !important; gap:18px !important; min-height:112px !important; padding:12px !important; box-sizing:border-box !important; }
  #betixPublicProfileModal .betix-public-post img,
  #betixPublicProfileModal .betix-public-post-placeholder { width:150px !important; height:92px !important; min-height:92px !important; object-fit:cover !important; border-radius:12px !important; }
  #betixPublicProfileModal .betix-public-post-info { min-width:0 !important; padding:8px 0 !important; display:flex !important; flex-direction:column !important; gap:8px !important; }
  #betixPublicProfileModal .betix-public-post-info strong { font-size:16px !important; }
  #betixPublicProfileModal .betix-public-post-view { display:inline-flex !important; align-items:center !important; justify-content:center !important; gap:8px !important; white-space:nowrap !important; border:0 !important; border-radius:12px !important; background:#102b69 !important; color:#fff !important; padding:12px 17px !important; font-weight:800 !important; cursor:pointer !important; }
  #betixPublicProfileModal .betix-public-post-view:hover { background:#173d91 !important; }
  #profilePage .betix-profile-bio-panel,
  #profilePage .betix-profile-bio-panel > * { max-width:100% !important; box-sizing:border-box !important; }
  #profilePage .betix-profile-bio-panel { width:100% !important; margin:24px 0 0 !important; }
  #profilePage .betix-digital-profile-card { width:min(100%,1100px) !important; margin-left:auto !important; margin-right:auto !important; }
}
@media (max-width: 768px) {
  #eventDetailModal .modal-content { width:100% !important; max-width:100% !important; height:100dvh !important; max-height:100dvh !important; border-radius:0 !important; }
  #eventDetailModal .event-detail-footer { position:sticky !important; bottom:0 !important; z-index:8 !important; }
  #betixPublicProfileModal .betix-public-posts { display:flex !important; flex-direction:column !important; gap:10px !important; }
  #betixPublicProfileModal .betix-public-post { display:grid !important; grid-template-columns:100px minmax(0,1fr) !important; gap:10px !important; padding:9px !important; }
  #betixPublicProfileModal .betix-public-post img,
  #betixPublicProfileModal .betix-public-post-placeholder { width:100px !important; height:86px !important; min-height:86px !important; object-fit:cover !important; border-radius:10px !important; }
  #betixPublicProfileModal .betix-public-post-info { min-width:0 !important; padding:3px !important; }
  #betixPublicProfileModal .betix-public-post-view { grid-column:1/-1 !important; width:100% !important; display:flex !important; align-items:center !important; justify-content:center !important; gap:7px !important; padding:10px !important; border:0 !important; border-radius:10px !important; background:#102b69 !important; color:#fff !important; font-weight:800 !important; }
  #profilePage .betix-profile-bio-panel { width:100% !important; max-width:100% !important; margin:18px 0 0 !important; box-sizing:border-box !important; }
}
.betix-profile-event-highlight { outline:3px solid #f5bd20 !important; outline-offset:5px !important; transition:outline .2s ease !important; }

/* ============================================================
   BETIX EVENT DETAIL — FINAL OVERLAY / SCROLL / ACTION FIX
   Keeps the event title and actions above the page chrome and
   reserves a permanent, visible footer for purchase and close.
   ============================================================ */
#eventDetailModal.event-detail-modal {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100dvh !important;
  min-height: 100vh !important;
  z-index: 100000 !important;
  display: none;
  align-items: center !important;
  justify-content: center !important;
  padding: 0 !important;
  overflow: hidden !important;
  overscroll-behavior: contain !important;
}
#eventDetailModal.event-detail-modal.show { display: flex !important; }
#eventDetailModal .modal-content {
  box-sizing: border-box !important;
  width: min(1120px, calc(100vw - 48px)) !important;
  max-width: 1120px !important;
  height: min(900px, calc(100dvh - 48px)) !important;
  max-height: calc(100dvh - 48px) !important;
  min-height: 0 !important;
  margin: auto !important;
  padding: 0 !important;
  display: flex !important;
  flex: 0 1 auto !important;
  flex-direction: column !important;
  overflow: hidden !important;
  border-radius: 22px !important;
  background: #fff !important;
}
#eventDetailModal #eventDetailContent {
  box-sizing: border-box !important;
  width: 100% !important;
  height: 100% !important;
  min-height: 0 !important;
  display: flex !important;
  flex-direction: column !important;
  overflow: hidden !important;
}
#eventDetailModal .event-detail-header {
  position: relative !important;
  top: auto !important;
  z-index: 2 !important;
  flex: 0 0 auto !important;
  min-height: 88px !important;
  box-sizing: border-box !important;
  padding: 16px 24px !important;
  display: grid !important;
  grid-template-columns: 42px minmax(0,1fr) !important;
  align-items: center !important;
  gap: 14px !important;
}
#eventDetailModal .event-detail-header-actions {
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 7px !important;
}
#eventDetailModal .event-detail-heading { min-width: 0 !important; }
#eventDetailModal .event-detail-header .detail-title {
  display: block !important;
  margin: 0 !important;
  max-width: 100% !important;
  color: #fff !important;
  font-size: clamp(1.05rem, 2.2vw, 1.65rem) !important;
  line-height: 1.22 !important;
  white-space: normal !important;
  overflow-wrap: anywhere !important;
}
#eventDetailModal .event-detail-tags {
  display: flex !important;
  align-items: center !important;
  justify-content: flex-start !important;
  flex-wrap: wrap !important;
  gap: 7px !important;
  margin-top: 8px !important;
}
#eventDetailModal .event-detail-header .detail-category,
#eventDetailModal .event-detail-header .event-demo-badge {
  display: inline-flex !important;
  align-items: center !important;
  margin: 0 !important;
  white-space: nowrap !important;
}
#eventDetailModal .event-carousel-wrapper {
  box-sizing: border-box !important;
  flex: 0 0 clamp(170px, 29dvh, 330px) !important;
  width: 100% !important;
  height: clamp(170px, 29dvh, 330px) !important;
  min-height: 0 !important;
  max-height: none !important;
  overflow: hidden !important;
  background: #080f22 !important;
}
#eventDetailModal .event-carousel,
#eventDetailModal .carousel-track,
#eventDetailModal .carousel-slide { height: 100% !important; min-height: 0 !important; }
#eventDetailModal .carousel-slide img {
  width: 100% !important;
  height: 100% !important;
  object-fit: contain !important;
}
#eventDetailModal .event-detail-body {
  box-sizing: border-box !important;
  flex: 1 1 auto !important;
  min-height: 0 !important;
  max-height: none !important;
  height: auto !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  -webkit-overflow-scrolling: touch !important;
  overscroll-behavior: contain !important;
  padding: 20px clamp(16px, 3vw, 34px) 24px !important;
}
#eventDetailModal .event-detail-grid {
  grid-template-columns: repeat(2, minmax(0,1fr)) !important;
  gap: 16px 22px !important;
  min-width: 0 !important;
}
#eventDetailModal .event-detail-grid .grid-item { min-width: 0 !important; overflow-wrap: anywhere !important; }
#eventDetailModal .event-detail-footer {
  box-sizing: border-box !important;
  position: relative !important;
  inset: auto !important;
  z-index: 5 !important;
  display: block !important;
  flex: 0 0 auto !important;
  width: 100% !important;
  padding: 12px 20px calc(12px + env(safe-area-inset-bottom, 0px)) !important;
  background: #fff !important;
  border-top: 1px solid #e7ebf2 !important;
  box-shadow: 0 -8px 24px rgba(15,30,65,.10) !important;
}
#eventDetailModal .event-detail-footer .detail-buy-btn {
  box-sizing: border-box !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: min(680px, 100%) !important;
  max-width: 680px !important;
  min-height: 54px !important;
  margin: 0 auto !important;
  padding: 14px 20px !important;
  border-radius: 14px !important;
  font-size: 1rem !important;
  font-weight: 800 !important;
  visibility: visible !important;
  opacity: 1 !important;
}
@media (max-width: 768px) {
  #eventDetailModal.event-detail-modal {
    align-items: stretch !important;
    justify-content: stretch !important;
  }
  #eventDetailModal .modal-content {
    width: 100vw !important;
    max-width: 100vw !important;
    height: 100dvh !important;
    max-height: 100dvh !important;
    min-height: 0 !important;
    border-radius: 0 !important;
  }
  #eventDetailModal .event-detail-header {
    min-height: 82px !important;
    padding: max(10px, env(safe-area-inset-top, 0px)) 14px 12px !important;
    grid-template-columns: 38px minmax(0,1fr) !important;
    gap: 10px !important;
  }
  #eventDetailModal .event-detail-header-actions { gap: 6px !important; }
  #eventDetailModal .event-detail-header .back-btn-detail,
  #eventDetailModal .event-detail-header .modal-close-detail {
    width: 34px !important;
    height: 34px !important;
    min-width: 34px !important;
    flex: 0 0 34px !important;
  }
  #eventDetailModal .event-detail-header .detail-title {
    font-size: clamp(1rem, 4.5vw, 1.25rem) !important;
    line-height: 1.2 !important;
  }
  #eventDetailModal .event-detail-tags { margin-top: 6px !important; gap: 6px !important; }
  #eventDetailModal .event-detail-header .detail-category,
  #eventDetailModal .event-detail-header .event-demo-badge {
    font-size: .65rem !important;
    padding: 5px 9px !important;
  }
  #eventDetailModal .event-carousel-wrapper {
    flex-basis: clamp(150px, 24dvh, 230px) !important;
    height: clamp(150px, 24dvh, 230px) !important;
  }
  #eventDetailModal .event-detail-body { padding: 16px 14px 20px !important; }
  #eventDetailModal .event-detail-grid { grid-template-columns: repeat(2,minmax(0,1fr)) !important; gap: 14px 10px !important; padding: 14px !important; }
  #eventDetailModal .event-detail-grid .detail-field-label { font-size: .66rem !important; }
  #eventDetailModal .event-detail-grid .detail-field-value { font-size: .86rem !important; line-height: 1.35 !important; }
  #eventDetailModal .event-detail-footer {
    padding: 10px 14px calc(10px + env(safe-area-inset-bottom, 0px)) !important;
  }
  #eventDetailModal .event-detail-footer .detail-buy-btn { min-height: 50px !important; font-size: .95rem !important; }
}
@media (max-height: 620px) {
  #eventDetailModal .event-detail-header { min-height: 70px !important; padding-top: 8px !important; padding-bottom: 8px !important; }
  #eventDetailModal .event-carousel-wrapper { flex-basis: 150px !important; height: 150px !important; }
  #eventDetailModal .event-detail-footer { padding-top: 8px !important; padding-bottom: calc(8px + env(safe-area-inset-bottom, 0px)) !important; }
  #eventDetailModal .event-detail-footer .detail-buy-btn { min-height: 46px !important; }
}

/* BETIX EVENT DETAIL — HARD LAYERING + ALWAYS VISIBLE ACTIONS */
#eventDetailModal.event-detail-modal {
  position: fixed !important; inset: 0 !important;
  width: 100vw !important; height: 100vh !important; height: 100dvh !important;
  z-index: 2147483000 !important; display: none; padding: 0 !important;
  align-items: stretch !important; justify-content: center !important;
  overflow: hidden !important; background: rgba(3,10,28,.78) !important;
  isolation: isolate !important;
}
#eventDetailModal.event-detail-modal.show { display:flex !important; }
#eventDetailModal.event-detail-modal > .modal-content {
  position:relative !important; z-index:1 !important;
  display:flex !important; flex-direction:column !important;
  width:min(1120px, calc(100vw - 36px)) !important;
  height:min(960px, calc(100dvh - 36px)) !important;
  max-height:calc(100dvh - 36px) !important; min-height:0 !important;
  margin:auto !important; padding:0 !important; overflow:hidden !important;
  border-radius:20px !important; background:#fff !important;
}
#eventDetailModal #eventDetailContent { display:flex !important; flex-direction:column !important; width:100% !important; height:100% !important; min-height:0 !important; overflow:hidden !important; }
#eventDetailModal .event-detail-header {
  position:relative !important; z-index:3 !important; flex:0 0 auto !important;
  display:grid !important; grid-template-columns:42px minmax(0,1fr) !important;
  align-items:center !important; gap:14px !important; min-height:100px !important;
  padding:18px 24px !important; background:linear-gradient(115deg,#0b1f5c,#1b315e) !important;
  color:#fff !important; overflow:visible !important;
}
#eventDetailModal .event-detail-header-actions { display:flex !important; flex-direction:column !important; gap:8px !important; align-items:center !important; justify-content:center !important; }
#eventDetailModal .event-detail-header .detail-title { display:block !important; color:#fff !important; font-size:clamp(1.1rem,2.4vw,1.7rem) !important; line-height:1.2 !important; margin:0 !important; white-space:normal !important; overflow-wrap:anywhere !important; }
#eventDetailModal .event-detail-tags { display:flex !important; flex-wrap:wrap !important; gap:8px !important; align-items:center !important; margin-top:9px !important; }
#eventDetailModal .event-detail-header .detail-category, #eventDetailModal .event-detail-header .event-demo-badge { display:inline-flex !important; visibility:visible !important; opacity:1 !important; }
#eventDetailModal .event-carousel-wrapper { flex:0 0 clamp(230px,38dvh,430px) !important; height:clamp(230px,38dvh,430px) !important; min-height:230px !important; max-height:430px !important; width:100% !important; background:#080f22 !important; overflow:hidden !important; }
#eventDetailModal .event-carousel, #eventDetailModal .carousel-track, #eventDetailModal .carousel-slide { height:100% !important; min-height:0 !important; }
#eventDetailModal .carousel-slide img { width:100% !important; height:100% !important; object-fit:contain !important; }
#eventDetailModal .event-detail-body { flex:1 1 auto !important; min-height:0 !important; height:auto !important; max-height:none !important; overflow-y:auto !important; overflow-x:hidden !important; -webkit-overflow-scrolling:touch !important; overscroll-behavior:contain !important; padding:22px clamp(18px,3vw,36px) 28px !important; }
#eventDetailModal .event-detail-footer {
  position:relative !important; z-index:10 !important; flex:0 0 auto !important;
  display:flex !important; flex-direction:row !important; gap:12px !important;
  align-items:stretch !important; justify-content:center !important; width:100% !important;
  box-sizing:border-box !important; padding:14px 20px calc(14px + env(safe-area-inset-bottom,0px)) !important;
  background:#fff !important; border-top:1px solid #e5eaf2 !important;
  box-shadow:0 -8px 24px rgba(8,24,60,.12) !important;
}
#eventDetailModal .event-detail-footer button { min-height:54px !important; border:0 !important; border-radius:13px !important; font-weight:800 !important; font-size:1rem !important; cursor:pointer !important; }
#eventDetailModal .event-detail-footer .detail-cancel-btn { flex:0 0 min(190px,32%) !important; background:#eef1f6 !important; color:#17264b !important; }
#eventDetailModal .event-detail-footer .detail-buy-btn { display:flex !important; flex:1 1 auto !important; width:auto !important; max-width:680px !important; min-width:0 !important; min-height:54px !important; margin:0 !important; align-items:center !important; justify-content:center !important; background:linear-gradient(110deg,#0b1f5c,#1b315e) !important; color:#fff !important; visibility:visible !important; opacity:1 !important; }
@media(max-width:768px) {
 #eventDetailModal.event-detail-modal { align-items:stretch !important; justify-content:stretch !important; }
 #eventDetailModal.event-detail-modal > .modal-content { width:100vw !important; height:100vh !important; height:100dvh !important; max-height:100dvh !important; border-radius:0 !important; margin:0 !important; }
 #eventDetailModal .event-detail-header { min-height:112px !important; padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 14px !important; grid-template-columns:38px minmax(0,1fr) !important; gap:10px !important; }
 #eventDetailModal .event-detail-header-actions { flex-direction:column !important; gap:7px !important; }
 #eventDetailModal .event-detail-header .back-btn-detail, #eventDetailModal .event-detail-header .modal-close-detail { width:36px !important; height:36px !important; min-width:36px !important; flex:0 0 36px !important; }
 #eventDetailModal .event-detail-header .detail-title { font-size:clamp(1.05rem,4.5vw,1.3rem) !important; }
 #eventDetailModal .event-detail-tags { margin-top:7px !important; gap:6px !important; }
 #eventDetailModal .event-detail-header .detail-category, #eventDetailModal .event-detail-header .event-demo-badge { font-size:.68rem !important; padding:6px 9px !important; }
 #eventDetailModal .event-carousel-wrapper { flex-basis:clamp(250px,36dvh,390px) !important; height:clamp(250px,36dvh,390px) !important; min-height:250px !important; max-height:390px !important; }
 #eventDetailModal .event-detail-body { padding:18px 16px 24px !important; }
 #eventDetailModal .event-detail-footer { gap:9px !important; padding:11px 12px calc(11px + env(safe-area-inset-bottom,0px)) !important; }
 #eventDetailModal .event-detail-footer button { min-height:52px !important; font-size:.92rem !important; }
 #eventDetailModal .event-detail-footer .detail-cancel-btn { flex-basis:34% !important; }
}
@media(max-width:380px) {
 #eventDetailModal .event-detail-footer { gap:7px !important; padding-left:8px !important; padding-right:8px !important; }
 #eventDetailModal .event-detail-footer button { font-size:.84rem !important; padding-left:8px !important; padding-right:8px !important; }
}


/* ============================================================
   BETIX EVENT DETAIL — FINAL CLEAN LAYOUT (27 DEC 2026)
   Correct wrapper selector: #eventDetailModal carries both classes.
   The details body scrolls independently; header and action footer
   remain visible on phones and desktop.
   ============================================================ */
#eventDetailModal.modal.event-detail-modal {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  height: 100dvh !important;
  max-height: 100dvh !important;
  margin: 0 !important;
  padding: env(safe-area-inset-top, 0px) 0 env(safe-area-inset-bottom, 0px) !important;
  box-sizing: border-box !important;
  display: none;
  align-items: center !important;
  justify-content: center !important;
  overflow: hidden !important;
  z-index: 2147483647 !important;
  background: rgba(4, 12, 32, .82) !important;
  -webkit-backdrop-filter: blur(5px) !important;
  backdrop-filter: blur(5px) !important;
  isolation: isolate !important;
}
#eventDetailModal.modal.event-detail-modal.show {
  display: flex !important;
}
#eventDetailModal > .event-detail-container {
  position: relative !important;
  z-index: 1 !important;
  display: flex !important;
  flex-direction: column !important;
  width: min(1080px, calc(100vw - 48px)) !important;
  height: min(920px, calc(100dvh - 48px)) !important;
  max-height: calc(100dvh - 48px) !important;
  min-height: 0 !important;
  margin: auto !important;
  padding: 0 !important;
  overflow: hidden !important;
  border: 1px solid rgba(255,255,255,.35) !important;
  border-radius: 22px !important;
  background: #fff !important;
  box-shadow: 0 24px 80px rgba(0,0,0,.32) !important;
}
#eventDetailModal #eventDetailContent {
  display: flex !important;
  flex: 1 1 auto !important;
  flex-direction: column !important;
  width: 100% !important;
  height: 100% !important;
  min-height: 0 !important;
  overflow: hidden !important;
  background: #fff !important;
}
#eventDetailModal .event-detail-header {
  position: relative !important;
  top: auto !important;
  z-index: 4 !important;
  display: grid !important;
  grid-template-columns: minmax(0, 1fr) auto !important;
  grid-template-rows: auto !important;
  align-items: center !important;
  gap: 10px 18px !important;
  flex: 0 0 auto !important;
  min-height: 0 !important;
  padding: 18px 24px 16px !important;
  overflow: visible !important;
  color: #fff !important;
  background: linear-gradient(115deg, #0b1f5c, #1b315e) !important;
  border-bottom: 3px solid #f5b400 !important;
}
#eventDetailModal .event-detail-heading {
  grid-column: 1 !important;
  grid-row: 1 !important;
  display: block !important;
  min-width: 0 !important;
  width: 100% !important;
}
#eventDetailModal .event-detail-header .detail-title {
  display: block !important;
  width: 100% !important;
  min-width: 0 !important;
  margin: 0 !important;
  color: #fff !important;
  font-size: clamp(1.18rem, 2.3vw, 1.75rem) !important;
  font-weight: 800 !important;
  line-height: 1.2 !important;
  text-align: left !important;
  white-space: normal !important;
  overflow-wrap: anywhere !important;
  text-overflow: clip !important;
}
#eventDetailModal .event-detail-tags {
  display: flex !important;
  align-items: center !important;
  justify-content: flex-start !important;
  gap: 10px !important;
  width: 100% !important;
  margin: 10px 0 0 !important;
  flex-wrap: nowrap !important;
}
#eventDetailModal .event-detail-header .detail-category,
#eventDetailModal .event-detail-header .event-demo-badge {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  visibility: visible !important;
  opacity: 1 !important;
  flex: 0 0 auto !important;
  max-width: 48% !important;
  min-height: 30px !important;
  margin: 0 !important;
  padding: 6px 12px !important;
  border-radius: 999px !important;
  font-size: .72rem !important;
  font-weight: 800 !important;
  line-height: 1 !important;
  white-space: nowrap !important;
}
#eventDetailModal .event-detail-header .detail-category {
  color: #fff !important;
  background: rgba(255,255,255,.18) !important;
}
#eventDetailModal .event-detail-header .event-demo-badge {
  margin-left: auto !important;
  color: #805a00 !important;
  background: #fff1c5 !important;
  border: 1px solid rgba(245,180,0,.35) !important;
}
#eventDetailModal .event-detail-header-actions {
  grid-column: 2 !important;
  grid-row: 1 !important;
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
  justify-content: flex-end !important;
  gap: 8px !important;
  min-width: 0 !important;
}
#eventDetailModal .event-detail-header .back-btn-detail,
#eventDetailModal .event-detail-header .modal-close-detail {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex: 0 0 42px !important;
  width: 42px !important;
  min-width: 42px !important;
  height: 42px !important;
  padding: 0 !important;
  border: 1px solid rgba(255,255,255,.16) !important;
  border-radius: 50% !important;
  color: #fff !important;
  background: rgba(255,255,255,.16) !important;
  font-size: 1.05rem !important;
  cursor: pointer !important;
}
#eventDetailModal .event-detail-header .back-btn-detail:hover,
#eventDetailModal .event-detail-header .modal-close-detail:hover {
  background: rgba(255,255,255,.28) !important;
}
#eventDetailModal .event-carousel-wrapper {
  position: relative !important;
  display: block !important;
  flex: 0 0 clamp(260px, 39dvh, 440px) !important;
  width: 100% !important;
  height: clamp(260px, 39dvh, 440px) !important;
  min-height: 240px !important;
  max-height: 440px !important;
  margin: 0 !important;
  overflow: hidden !important;
  background: #080f22 !important;
}
#eventDetailModal .event-carousel,
#eventDetailModal .carousel-track,
#eventDetailModal .carousel-slide {
  width: 100% !important;
  height: 100% !important;
  min-height: 0 !important;
}
#eventDetailModal .carousel-slide img {
  display: block !important;
  width: 100% !important;
  height: 100% !important;
  object-fit: contain !important;
  object-position: center center !important;
}
#eventDetailModal .event-detail-body {
  position: relative !important;
  z-index: 1 !important;
  flex: 1 1 auto !important;
  min-height: 0 !important;
  height: auto !important;
  max-height: none !important;
  padding: 22px clamp(18px, 3vw, 38px) 28px !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  -webkit-overflow-scrolling: touch !important;
  overscroll-behavior: contain !important;
  background: #fff !important;
}
#eventDetailModal .event-detail-footer {
  position: relative !important;
  z-index: 5 !important;
  display: grid !important;
  grid-template-columns: minmax(112px, .34fr) minmax(0, 1fr) !important;
  flex: 0 0 auto !important;
  align-items: stretch !important;
  gap: 12px !important;
  width: 100% !important;
  min-height: 82px !important;
  box-sizing: border-box !important;
  padding: 12px 22px calc(12px + env(safe-area-inset-bottom, 0px)) !important;
  border-top: 1px solid #e4e9f1 !important;
  background: rgba(255,255,255,.98) !important;
  box-shadow: 0 -8px 24px rgba(11,31,92,.10) !important;
}
#eventDetailModal .event-detail-footer button {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 100% !important;
  min-width: 0 !important;
  min-height: 54px !important;
  margin: 0 !important;
  padding: 12px 16px !important;
  border: 0 !important;
  border-radius: 13px !important;
  font-size: .98rem !important;
  font-weight: 800 !important;
  line-height: 1.15 !important;
  white-space: normal !important;
  cursor: pointer !important;
  visibility: visible !important;
  opacity: 1 !important;
}
#eventDetailModal .event-detail-footer .detail-cancel-btn {
  color: #17264b !important;
  background: #eef1f6 !important;
  border: 1px solid #dce3ed !important;
}
#eventDetailModal .event-detail-footer .detail-buy-btn {
  color: #fff !important;
  background: linear-gradient(110deg, #0b1f5c, #1b315e) !important;
  box-shadow: 0 5px 14px rgba(11,31,92,.18) !important;
}
@media (max-width: 768px) {
  #eventDetailModal.modal.event-detail-modal {
    align-items: stretch !important;
    justify-content: stretch !important;
  }
  #eventDetailModal > .event-detail-container {
    width: 100vw !important;
    height: 100dvh !important;
    max-height: 100dvh !important;
    border: 0 !important;
    border-radius: 0 !important;
  }
  #eventDetailModal .event-detail-header {
    grid-template-columns: minmax(0, 1fr) auto !important;
    gap: 8px 10px !important;
    padding: calc(env(safe-area-inset-top, 0px) + 12px) 14px 13px !important;
  }
  #eventDetailModal .event-detail-header .detail-title {
    font-size: clamp(1.08rem, 4.6vw, 1.35rem) !important;
  }
  #eventDetailModal .event-detail-tags { gap: 7px !important; margin-top: 8px !important; }
  #eventDetailModal .event-detail-header .detail-category,
  #eventDetailModal .event-detail-header .event-demo-badge {
    min-height: 28px !important;
    padding: 6px 10px !important;
    font-size: .66rem !important;
  }
  #eventDetailModal .event-detail-header .back-btn-detail,
  #eventDetailModal .event-detail-header .modal-close-detail {
    flex-basis: 36px !important;
    width: 36px !important;
    min-width: 36px !important;
    height: 36px !important;
    font-size: .95rem !important;
  }
  #eventDetailModal .event-carousel-wrapper {
    flex-basis: clamp(240px, 34dvh, 390px) !important;
    height: clamp(240px, 34dvh, 390px) !important;
    min-height: 220px !important;
    max-height: 390px !important;
  }
  #eventDetailModal .event-detail-body { padding: 18px 16px 24px !important; }
  #eventDetailModal .event-detail-footer {
    grid-template-columns: minmax(104px, .34fr) minmax(0, 1fr) !important;
    gap: 8px !important;
    min-height: 76px !important;
    padding: 9px 12px calc(9px + env(safe-area-inset-bottom, 0px)) !important;
  }
  #eventDetailModal .event-detail-footer button {
    min-height: 50px !important;
    padding: 10px 9px !important;
    font-size: .88rem !important;
  }
}
@media (max-width: 380px) {
  #eventDetailModal .event-detail-footer { grid-template-columns: minmax(92px, .32fr) minmax(0, 1fr) !important; gap: 6px !important; padding-left: 8px !important; padding-right: 8px !important; }
  #eventDetailModal .event-detail-footer button { font-size: .82rem !important; }
}
@media (max-height: 650px) and (max-width: 768px) {
  #eventDetailModal .event-carousel-wrapper {
    flex-basis: clamp(190px, 29dvh, 280px) !important;
    height: clamp(190px, 29dvh, 280px) !important;
    min-height: 180px !important;
  }
}

/* ============================================================
   BETIX — Publication confirmation: desktop + mobile layout fix
   Keeps the existing form, data fields and publish handlers intact.
   ============================================================ */
#publishConfirmPopup.publish-confirm {
    z-index: 12000;
    padding: 16px;
    box-sizing: border-box;
    overflow: hidden;
    align-items: center;
    justify-content: center;
}
#publishConfirmPopup .publish-confirm-professional {
    width: min(960px, 96vw);
    max-width: 960px;
    max-height: min(92dvh, 900px);
    height: auto;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-height: 0;
    border-radius: 22px;
}
#publishConfirmPopup .publish-confirm-header {
    flex: 0 0 auto;
    padding: 18px 64px 14px;
    background: #fff;
}
#publishConfirmPopup .publish-confirm-icon {
    width: 48px;
    height: 48px;
    margin-bottom: 8px;
}
#publishConfirmPopup .publish-confirm-icon i { font-size: 1.65rem; }
#publishConfirmPopup .publish-confirm-header h2 {
    font-size: clamp(1.2rem, 2vw, 1.65rem);
    line-height: 1.2;
    margin: 0 0 5px;
}
#publishConfirmPopup .publish-confirm-sub {
    font-size: .9rem;
    line-height: 1.4;
}
#publishConfirmPopup .publish-confirm-body {
    flex: 1 1 auto;
    min-height: 0;
    max-height: none;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    padding: 18px 24px;
}
#publishConfirmPopup .publish-summary { padding: 18px 22px; }
#publishConfirmPopup .publish-summary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px 24px;
}
#publishConfirmPopup .publish-value { overflow-wrap: anywhere; }
#publishConfirmPopup .publish-confirm-footer {
    position: relative;
    z-index: 2;
    flex: 0 0 auto;
    padding: 14px 24px max(16px, env(safe-area-inset-bottom));
    background: #fff;
    box-shadow: 0 -5px 18px rgba(15, 23, 42, .07);
    display: flex;
    gap: 12px;
}
#publishConfirmPopup .publish-btn {
    min-height: 48px;
    min-width: 140px;
    padding: 12px 24px;
    font-size: .98rem;
}
#publishConfirmPopup .publish-btn.cancel { flex: 0 1 34%; }
#publishConfirmPopup .publish-btn.confirm { flex: 1 1 66%; }
#publishConfirmPopup .publish-confirm-close { top: 12px; right: 14px; }

@media (min-width: 900px) {
    #publishConfirmPopup .publish-confirm-professional { width: min(1040px, 88vw); max-width: 1040px; }
    #publishConfirmPopup .publish-summary-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    #publishConfirmPopup .publish-summary-item.full { grid-column: 1 / -1; }
    #publishConfirmPopup .publish-confirm-header { padding-top: 20px; padding-bottom: 16px; }
    #publishConfirmPopup .publish-confirm-body { padding: 22px 30px; }
    #publishConfirmPopup .publish-summary { padding: 22px 26px; }
}
@media (max-width: 600px) {
    #publishConfirmPopup.publish-confirm { padding: 8px; align-items: center; }
    #publishConfirmPopup .publish-confirm-professional {
        width: 100%;
        max-width: none;
        max-height: calc(100dvh - 16px);
        border-radius: 18px;
    }
    #publishConfirmPopup .publish-confirm-header { padding: 14px 48px 12px; }
    #publishConfirmPopup .publish-confirm-icon { width: 42px; height: 42px; margin-bottom: 6px; }
    #publishConfirmPopup .publish-confirm-icon i { font-size: 1.4rem; }
    #publishConfirmPopup .publish-confirm-header h2 { font-size: 1.18rem; }
    #publishConfirmPopup .publish-confirm-sub { font-size: .78rem; }
    #publishConfirmPopup .publish-confirm-body { padding: 12px 12px; }
    #publishConfirmPopup .publish-summary { padding: 12px; }
    #publishConfirmPopup .publish-summary-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 12px; }
    #publishConfirmPopup .publish-label { font-size: .62rem; }
    #publishConfirmPopup .publish-value { font-size: .84rem; }
    #publishConfirmPopup .publish-images-preview img { width: 58px; height: 58px; }
    #publishConfirmPopup .publish-confirm-footer {
        padding: 10px 12px max(12px, env(safe-area-inset-bottom));
        gap: 8px;
    }
    #publishConfirmPopup .publish-btn { min-width: 0; min-height: 46px; padding: 11px 10px; font-size: .88rem; }
    #publishConfirmPopup .publish-btn.cancel { flex: 0 0 36%; }
    #publishConfirmPopup .publish-btn.confirm { flex: 1 1 64%; }
}

/* BETIX EVENT DETAIL — keep the global Home / Publish / Menu bar visible.
   The modal ends above that navigation; the Buy Ticket action is the only
   footer action. The close (X) control remains; the redundant back arrow is removed. */
#eventDetailModal.modal.event-detail-modal {
  inset: 0 0 calc(116px + env(safe-area-inset-bottom, 0px)) 0 !important;
  height: auto !important;
  max-height: none !important;
  padding: env(safe-area-inset-top, 0px) 0 0 !important;
  z-index: 2147483000 !important;
}
#eventDetailModal > .event-detail-container {
  height: calc(100% - 24px) !important;
  max-height: calc(100% - 24px) !important;
  width: min(1080px, calc(100vw - 40px)) !important;
  margin: 12px auto !important;
}
#eventDetailModal .event-detail-header .back-btn-detail,
#eventDetailModal .event-detail-footer .detail-cancel-btn {
  display: none !important;
}
#eventDetailModal .event-detail-header-actions {
  grid-column: 2 !important;
  grid-row: 1 !important;
  justify-content: flex-end !important;
}
#eventDetailModal .event-detail-footer {
  display: flex !important;
  flex: 0 0 auto !important;
  min-height: 70px !important;
  padding: 9px 18px !important;
  padding-bottom: 9px !important;
}
#eventDetailModal .event-detail-footer .detail-buy-btn {
  display: flex !important;
  width: 100% !important;
  max-width: none !important;
  min-height: 52px !important;
  flex: 1 1 100% !important;
}
.bottom-nav {
  position: fixed !important;
  z-index: 2147483600 !important;
  bottom: 0 !important;
  left: 0 !important;
  right: 0 !important;
}
@media (max-width: 768px) {
  #eventDetailModal.modal.event-detail-modal {
    inset: 0 0 calc(116px + env(safe-area-inset-bottom, 0px)) 0 !important;
  }
  #eventDetailModal > .event-detail-container {
    width: 100vw !important;
    height: 100% !important;
    max-height: 100% !important;
    margin: 0 !important;
    border-radius: 0 !important;
  }
  #eventDetailModal .event-detail-header {
    padding-top: calc(env(safe-area-inset-top, 0px) + 10px) !important;
  }
  #eventDetailModal .event-carousel-wrapper {
    flex-basis: clamp(190px, 29dvh, 330px) !important;
    height: clamp(190px, 29dvh, 330px) !important;
    min-height: 180px !important;
    max-height: 330px !important;
  }
  #eventDetailModal .event-detail-footer {
    min-height: 64px !important;
    padding: 7px 12px !important;
  }
  #eventDetailModal .event-detail-footer .detail-buy-btn {
    min-height: 48px !important;
  }
}



/* ============================================================
   BETIX FINAL ACTION VISIBILITY PATCH
   Keep event purchase and publication confirmation actions visible.
   Does not alter payment, ticket inventory, or publication handlers.
   ============================================================ */

/* Event detail: larger desktop presentation, single clear Buy action.
   Modal remains above the fixed global navigation while its footer is visible. */
#eventDetailModal.modal.event-detail-modal {
  z-index: 2147483640 !important;
}
#eventDetailModal > .event-detail-container {
  width: min(1240px, calc(100vw - 48px)) !important;
}
#eventDetailModal .event-detail-header {
  padding: 22px 30px 18px !important;
}
#eventDetailModal .event-detail-header .detail-title {
  font-size: clamp(1.35rem, 2.1vw, 2rem) !important;
}
#eventDetailModal .event-detail-body {
  font-size: 1.08rem !important;
  padding: 28px clamp(24px, 4vw, 52px) 34px !important;
}
#eventDetailModal .event-detail-footer {
  display: flex !important;
  min-height: 82px !important;
  padding: 12px 24px !important;
}
#eventDetailModal .event-detail-footer .detail-buy-btn {
  display: inline-flex !important;
  width: 100% !important;
  min-height: 58px !important;
  font-size: 1.08rem !important;
}
#eventDetailModal .event-detail-footer .detail-cancel-btn,
#eventDetailModal .event-detail-header .back-btn-detail {
  display: none !important;
}

/* Publication confirmation: raise the complete dialog above the fixed
   bottom navigation so the Publish Event button cannot be covered. */
#publishConfirmPopup.publish-confirm {
  position: fixed !important;
  inset: 0 !important;
  z-index: 2147483647 !important;
  display: none;
  align-items: center !important;
  justify-content: center !important;
  padding: 18px !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}
#publishConfirmPopup.publish-confirm.show,
#publishConfirmPopup.publish-confirm.active {
  display: flex !important;
}
#publishConfirmPopup .publish-confirm-professional {
  position: relative !important;
  z-index: 1 !important;
  width: min(1180px, calc(100vw - 56px)) !important;
  max-width: 1180px !important;
  max-height: min(92dvh, 1000px) !important;
  height: auto !important;
  min-height: 0 !important;
  display: flex !important;
  flex-direction: column !important;
  overflow: hidden !important;
}
#publishConfirmPopup .publish-confirm-header {
  flex: 0 0 auto !important;
}
#publishConfirmPopup .publish-confirm-body {
  flex: 1 1 auto !important;
  min-height: 0 !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  -webkit-overflow-scrolling: touch !important;
}
#publishConfirmPopup .publish-confirm-footer {
  position: relative !important;
  z-index: 10 !important;
  display: flex !important;
  flex: 0 0 auto !important;
  visibility: visible !important;
  opacity: 1 !important;
  padding: 16px 26px max(16px, env(safe-area-inset-bottom, 0px)) !important;
  background: #fff !important;
  box-shadow: 0 -8px 24px rgba(11,31,92,.12) !important;
}
#publishConfirmPopup .publish-confirm-footer .publish-btn.confirm,
#publishConfirmPopup .publish-confirm-footer #confirmPublishBtn {
  display: inline-flex !important;
  visibility: visible !important;
  opacity: 1 !important;
  flex: 1 1 auto !important;
  min-width: 180px !important;
  min-height: 58px !important;
  align-items: center !important;
  justify-content: center !important;
  font-size: 1.05rem !important;
  font-weight: 800 !important;
}
#publishConfirmPopup .publish-confirm-footer .publish-btn.cancel {
  display: inline-flex !important;
  visibility: visible !important;
  min-height: 58px !important;
}
@media (min-width: 900px) {
  #publishConfirmPopup .publish-confirm-header h2 { font-size: 1.9rem !important; }
  #publishConfirmPopup .publish-confirm-sub { font-size: 1.05rem !important; }
  #publishConfirmPopup .publish-summary-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 16px 28px !important;
  }
  #publishConfirmPopup .publish-label { font-size: .86rem !important; }
  #publishConfirmPopup .publish-value { font-size: 1.08rem !important; }
  #eventDetailModal .event-carousel-wrapper {
    flex-basis: clamp(320px, 42dvh, 520px) !important;
    height: clamp(320px, 42dvh, 520px) !important;
    max-height: 520px !important;
  }
}
@media (max-width: 600px) {
  #publishConfirmPopup.publish-confirm {
    padding: 8px !important;
  }
  #publishConfirmPopup .publish-confirm-professional {
    width: 100% !important;
    max-width: none !important;
    max-height: calc(100dvh - 16px) !important;
    border-radius: 18px !important;
  }
  #publishConfirmPopup .publish-confirm-footer {
    padding: 10px 12px max(12px, env(safe-area-inset-bottom, 0px)) !important;
    gap: 8px !important;
  }
  #publishConfirmPopup .publish-confirm-footer .publish-btn.confirm,
  #publishConfirmPopup .publish-confirm-footer #confirmPublishBtn {
    min-width: 0 !important;
    min-height: 50px !important;
    font-size: .92rem !important;
  }
  #publishConfirmPopup .publish-confirm-footer .publish-btn.cancel {
    min-height: 50px !important;
  }
  #eventDetailModal .event-detail-footer .detail-buy-btn {
    min-height: 52px !important;
    font-size: .95rem !important;
  }
}



/* BETIX SUPPORT CHAT – restore visibility above dialogs and fixed navigation */
.chat-float-btn {
  display: flex !important;
  visibility: visible !important;
  opacity: 1 !important;
  pointer-events: auto !important;
  z-index: 2147483646 !important;
}
.chat-widget {
  display: none;
  visibility: visible !important;
  opacity: 1 !important;
  pointer-events: auto !important;
  z-index: 2147483647 !important;
}
.chat-widget.open { display: flex !important; }

/* Betix QR check-in verdict and organizer history */
.betix-scan-result.betix-scan-approved,.betix-scan-result.betix-scan-duplicate{display:flex;align-items:center;gap:16px;padding:20px 18px;animation:betixVerdictIn .42s cubic-bezier(.2,.8,.2,1) both}
.betix-scan-verdict-icon{width:76px;height:76px;min-width:76px;border-radius:50%;display:grid;place-items:center;background:#16a34a;color:#fff;font-size:2.35rem;box-shadow:0 0 0 9px rgba(22,163,74,.13);animation:betixCheckPop .55s cubic-bezier(.2,.9,.2,1.25) both}
.betix-scan-verdict-icon.duplicate{background:#dc2626;box-shadow:0 0 0 9px rgba(220,38,38,.12);font-size:2rem}
.betix-scan-result-copy{min-width:0;flex:1}.betix-scan-result-copy h3{font-size:1.25rem;margin:0 0 7px}.betix-scan-result-copy p{overflow-wrap:anywhere}
.betix-checkin-history{margin:22px 0 18px;padding:18px;background:#fff;border:1px solid #e2e8f0;border-radius:18px;box-shadow:0 8px 24px rgba(15,23,42,.05)}
.betix-checkin-history-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}.betix-checkin-history-heading h3{margin:0;color:#0b1f5c;font-size:1.08rem}.betix-checkin-history-heading button{border:0;background:#eff4ff;color:#0b1f5c;border-radius:10px;padding:9px 12px;cursor:pointer}
.betix-checkin-empty{padding:16px;text-align:center;color:#64748b;background:#f8fafc;border-radius:12px;margin:0}.betix-checkin-empty.error{color:#b91c1c;background:#fef2f2}
.betix-checkin-history-list{display:grid;gap:9px}.betix-checkin-row{display:flex;align-items:center;gap:12px;padding:12px;border:1px solid #e5eaf1;border-radius:13px;background:#fbfdff}.betix-checkin-row-icon{width:36px;height:36px;min-width:36px;border-radius:50%;display:grid;place-items:center;background:#dcfce7;color:#15803d}.betix-checkin-row-main{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.betix-checkin-row-main strong{color:#172554;font-size:.92rem}.betix-checkin-row-main span{color:#475569;font-size:.84rem}.betix-checkin-row-main small{color:#64748b;font-size:.74rem}.betix-checkin-used{font-size:.65rem;font-weight:800;letter-spacing:.04em;color:#15803d;background:#dcfce7;border-radius:20px;padding:6px 8px;white-space:nowrap}
@keyframes betixCheckPop{0%{transform:scale(.25) rotate(-25deg);opacity:0}65%{transform:scale(1.14) rotate(5deg);opacity:1}100%{transform:scale(1) rotate(0)}}
@keyframes betixVerdictIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:560px){.betix-scan-result.betix-scan-approved,.betix-scan-result.betix-scan-duplicate{align-items:flex-start;gap:14px}.betix-scan-verdict-icon{width:62px;height:62px;min-width:62px;font-size:1.9rem}.betix-scan-result-copy h3{font-size:1.05rem}.betix-checkin-history{padding:13px}.betix-checkin-row{gap:9px;padding:10px}.betix-checkin-used{font-size:.58rem;padding:5px 6px}}


/* Betix scanner — visible organizer scan history */
#scanPage .betix-scan-history-panel {
    margin: 18px 0 28px;
    padding: 18px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 18px;
    box-shadow: 0 5px 22px rgba(11,31,92,.06);
}
#scanPage .betix-scan-history-heading {
    display:flex; align-items:center; justify-content:space-between;
    gap:12px; margin-bottom:14px;
}
#scanPage .betix-scan-history-heading h3 {
    color:#0B1F5C; font-size:1rem; font-weight:700;
    display:flex; align-items:center; gap:9px;
}
#scanPage .betix-scan-history-heading h3 i { color:#F5B400; }
#scanPage .betix-scan-history-heading p {
    color:#6b7280; font-size:.76rem; margin-top:3px;
}
#scanPage .betix-scan-history-refresh {
    flex-shrink:0; border:0; border-radius:22px; padding:9px 13px;
    background:#0B1F5C; color:#fff; font:600 .75rem inherit;
    cursor:pointer; display:flex; align-items:center; gap:7px;
}
#scanPage .betix-scan-history-list { display:grid; gap:9px; }
#scanPage .betix-checkin-row {
    display:flex; align-items:center; gap:11px; padding:12px;
    border:1px solid #edf0f4; border-radius:12px; background:#fff;
}
#scanPage .betix-checkin-row-icon {
    flex:0 0 34px; width:34px; height:34px; border-radius:50%;
    display:grid; place-items:center; background:#dcfce7; color:#15803d;
}
#scanPage .betix-checkin-row-main {
    min-width:0; flex:1; display:flex; flex-direction:column; gap:2px;
}
#scanPage .betix-checkin-row-main strong {
    color:#172554; font-size:.82rem; overflow-wrap:anywhere;
}
#scanPage .betix-checkin-row-main span {
    color:#374151; font-size:.76rem; overflow-wrap:anywhere;
}
#scanPage .betix-checkin-row-main small { color:#8992a3; font-size:.68rem; }
#scanPage .betix-checkin-used {
    flex-shrink:0; padding:5px 9px; border-radius:20px;
    background:#fef3c7; color:#92400e; font-size:.62rem; font-weight:800;
}
#scanPage .betix-checkin-empty {
    padding:22px 14px; text-align:center; color:#6b7280;
    background:#f8fafc; border-radius:12px; font-size:.8rem;
}
@media(max-width:480px) {
    #scanPage .betix-scan-history-panel { padding:14px; margin-top:14px; }
    #scanPage .betix-scan-history-heading h3 { font-size:.9rem; }
    #scanPage .betix-scan-history-refresh { padding:8px 10px; font-size:.68rem; }
}


/* Betix organizer scan history: event filter and participant export */
.betix-organizer-scan-controls {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    width: 100%;
    margin: 12px 0 14px;
}
.betix-organizer-scan-controls label {
    color: #0B1F5C;
    font-size: .82rem;
    font-weight: 700;
}
.betix-organizer-scan-controls select {
    flex: 1 1 180px;
    min-width: 0;
    padding: 11px 13px;
    border: 1px solid #dbe2ef;
    border-radius: 10px;
    background: #fff;
    color: #0B1F5C;
    font: inherit;
}
.betix-organizer-scan-controls button {
    flex: 0 0 auto;
    padding: 11px 15px;
    border: 0;
    border-radius: 10px;
    background: #F5B400;
    color: #0B1F5C;
    font-weight: 700;
    cursor: pointer;
}
@media (max-width: 520px) {
    .betix-organizer-scan-controls { align-items: stretch; }
    .betix-organizer-scan-controls label { flex-basis: 100%; }
    .betix-organizer-scan-controls select,
    .betix-organizer-scan-controls button { flex: 1 1 100%; width: 100%; }
}

/* Betix scanner: clear owner identity and mobile-friendly event selection */
.betix-scan-event-select select { width:100%; max-width:100%; min-width:0; }
#betixScanEventSafety { line-height:1.55; overflow-wrap:anywhere; }
#betixRefreshOrganizerEvents:disabled { cursor:wait; opacity:.6; }\n


/* ============================================================
   BETIX — FIRST SCREEN SIGN-IN GATE
   ============================================================ */
.betix-auth-gate[hidden] { display: none !important; }
.betix-auth-gate {
    position: fixed;
    inset: 0;
    z-index: 100000;
    display: grid;
    place-items: center;
    padding: 24px;
    overflow-y: auto;
    background:
        radial-gradient(circle at 15% 15%, rgba(245,180,0,.20), transparent 34%),
        radial-gradient(circle at 90% 85%, rgba(39,93,190,.34), transparent 38%),
        linear-gradient(145deg, #06143f 0%, #0b1f5c 58%, #142d69 100%);
}
.betix-auth-card {
    width: min(100%, 460px);
    padding: clamp(26px, 6vw, 42px);
    border: 1px solid rgba(255,255,255,.18);
    border-radius: 28px;
    color: #fff;
    text-align: center;
    background: rgba(255,255,255,.085);
    box-shadow: 0 24px 70px rgba(0,0,0,.30);
    backdrop-filter: blur(16px);
}
.betix-auth-brand {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;
    margin-bottom: 28px;
    color: #fff;
    font-size: 25px;
    font-weight: 800;
    letter-spacing: 3px;
}
.betix-auth-mark {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border-radius: 15px;
    color: #08143f;
    background: #f5b400;
    font-size: 30px;
    font-weight: 900;
    letter-spacing: 0;
}
.betix-auth-card h1 {
    margin: 0 0 12px;
    color: #fff;
    font-size: clamp(27px, 6vw, 36px);
    line-height: 1.2;
    font-weight: 800;
}
.betix-auth-subtitle {
    margin: 0 auto 28px;
    max-width: 340px;
    color: rgba(255,255,255,.82);
    font-size: 14px;
    line-height: 1.7;
}
.betix-auth-primary, .betix-auth-secondary {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    width: 100%;
    min-height: 56px;
    margin-top: 13px;
    padding: 14px 18px;
    border-radius: 15px;
    font: inherit;
    font-size: 16px;
    font-weight: 750;
    cursor: pointer;
    transition: transform .18s ease, box-shadow .18s ease, opacity .18s ease;
}
.betix-auth-primary {
    border: 0;
    color: #08143f;
    background: #f5b400;
    box-shadow: 0 10px 24px rgba(245,180,0,.22);
}
.betix-auth-secondary {
    border: 1px solid rgba(255,255,255,.55);
    color: #fff;
    background: rgba(255,255,255,.09);
}
.betix-auth-primary:active, .betix-auth-secondary:active { transform: scale(.985); }
.betix-auth-primary:disabled, .betix-auth-secondary:disabled { opacity: .65; cursor: wait; }
.betix-auth-note {
    margin: 22px 0 0;
    color: rgba(255,255,255,.68);
    font-size: 11px;
}
.betix-auth-note i { color: #f5b400; margin-right: 5px; }
.betix-auth-feedback { min-height: 18px; margin: 12px 0 0; color: #ffe08a; font-size: 12px; }
@media (max-width: 480px) {
    .betix-auth-gate { padding: 18px; }
    .betix-auth-card { border-radius: 23px; }
}

#sidebarPiSignInBtn, #piSignInStatus { display: none !important; }


/* Keep the full Betix app (including fixed navigation/chat) behind the entry screen. */
body.betix-auth-required #main-content {
    display: none !important;
}
body.betix-auth-required .bottom-nav,
body.betix-auth-required .bottom-navigation,
body.betix-auth-required #bottomNav,
body.betix-auth-required #chatWidget,
body.betix-auth-required .chat-widget,
body.betix-auth-required .chat-float-button {
    display: none !important;
}
.betix-auth-gate {
    z-index: 2147483000 !important;
    min-height: 100dvh;
    box-sizing: border-box;
}
.betix-auth-brand { margin-bottom: 30px; }
.betix-auth-logo {
    display: block;
    width: min(210px, 62vw);
    max-height: 104px;
    object-fit: contain;
    margin: 0 auto;
    filter: drop-shadow(0 8px 18px rgba(0,0,0,.15));
}
.betix-auth-card h1 { letter-spacing: -.6px; }
.betix-auth-subtitle { max-width: 355px; }


/* ============================================================
   BETIX AUTH SCREEN — WHITE / NAVY / YELLOW FINAL OVERRIDE
   Hide all app chrome until the user has authenticated.
   ============================================================ */
body.betix-auth-required {
    background: #ffffff !important;
    overflow: hidden !important;
}
body.betix-auth-required #main-content,
body.betix-auth-required .bottom-nav,
body.betix-auth-required .bottom-navigation,
body.betix-auth-required #bottomNav,
body.betix-auth-required #chatWidget,
body.betix-auth-required .chat-widget,
body.betix-auth-required .chat-float-button,
body.betix-auth-required [id*="chat" i],
body.betix-auth-required [class*="chat" i],
body.betix-auth-required nav,
body.betix-auth-required .app-bottom-nav,
body.betix-auth-required .mobile-bottom-nav {
    display: none !important;
    visibility: hidden !important;
    pointer-events: none !important;
}
body.betix-auth-required .betix-auth-gate {
    position: fixed !important;
    inset: 0 !important;
    z-index: 2147483647 !important;
    display: grid !important;
    place-items: center !important;
    width: 100vw !important;
    height: 100dvh !important;
    min-height: 100dvh !important;
    padding: max(22px, env(safe-area-inset-top)) 22px max(22px, env(safe-area-inset-bottom)) !important;
    box-sizing: border-box !important;
    overflow-y: auto !important;
    background: #ffffff !important;
}
body.betix-auth-required .betix-auth-card {
    width: min(100%, 440px) !important;
    padding: clamp(25px, 6vw, 42px) !important;
    border: 1.5px solid #dce4f4 !important;
    border-radius: 26px !important;
    color: #08143f !important;
    text-align: center !important;
    background: #ffffff !important;
    box-shadow: 0 18px 55px rgba(8,20,63,.10) !important;
    backdrop-filter: none !important;
}
body.betix-auth-required .betix-auth-brand {
    margin: 0 auto 26px !important;
}
body.betix-auth-required .betix-auth-logo {
    width: min(190px, 58vw) !important;
    max-height: 92px !important;
    object-fit: contain !important;
}
body.betix-auth-required .betix-auth-eyebrow {
    color: #d99a00 !important;
}
body.betix-auth-required .betix-auth-card h1 {
    color: #08143f !important;
}
body.betix-auth-required .betix-auth-subtitle {
    color: #53617c !important;
}
body.betix-auth-required .betix-auth-primary {
    border: 2px solid #08143f !important;
    color: #08143f !important;
    background: #f5b400 !important;
    box-shadow: 0 8px 20px rgba(8,20,63,.12) !important;
}
body.betix-auth-required .betix-auth-secondary {
    border: 2px solid #08143f !important;
    color: #08143f !important;
    background: #ffffff !important;
}
body.betix-auth-required .betix-auth-note {
    color: #65718a !important;
}
body.betix-auth-required .betix-auth-note i {
    color: #d99a00 !important;
}
body.betix-auth-required .betix-auth-feedback {
    color: #08143f !important;
}


/* Final auth-only presentation: white page and no application navigation. */
body:has(#betixAuthGate:not([hidden])) {
    background: #fff !important;
    overflow: hidden !important;
}
body:has(#betixAuthGate:not([hidden])) #main-content,
body:has(#betixAuthGate:not([hidden])) footer,
body:has(#betixAuthGate:not([hidden])) nav,
body:has(#betixAuthGate:not([hidden])) [class*="bottom-nav"],
body:has(#betixAuthGate:not([hidden])) [id*="bottomNav"],
body:has(#betixAuthGate:not([hidden])) [id*="chat"],
body:has(#betixAuthGate:not([hidden])) [class*="chat"],
body:has(#betixAuthGate:not([hidden])) .bottom-navigation,
body:has(#betixAuthGate:not([hidden])) .bottom-nav {
    display: none !important;
    visibility: hidden !important;
    pointer-events: none !important;
}
body:has(#betixAuthGate:not([hidden])) .betix-auth-gate {
    position: fixed !important;
    inset: 0 !important;
    width: 100vw !important;
    height: 100vh !important;
    height: 100dvh !important;
    min-height: 100dvh !important;
    padding: max(20px, env(safe-area-inset-top)) 20px max(20px, env(safe-area-inset-bottom)) !important;
    display: grid !important;
    place-items: center !important;
    overflow-y: auto !important;
    box-sizing: border-box !important;
    background: #fff !important;
    z-index: 2147483647 !important;
}
body:has(#betixAuthGate:not([hidden])) .betix-auth-card {
    background: #fff !important;
    color: #08143f !important;
    border: 2px solid #e2e8f5 !important;
    box-shadow: 0 18px 48px rgba(8,20,63,.09) !important;
    backdrop-filter: none !important;
}
body:has(#betixAuthGate:not([hidden])) .betix-auth-card h1 { color: #08143f !important; }
body:has(#betixAuthGate:not([hidden])) .betix-auth-subtitle { color: #52617d !important; }
body:has(#betixAuthGate:not([hidden])) .betix-auth-primary {
    color: #08143f !important;
    background: #f5b400 !important;
    border: 2px solid #08143f !important;
}
body:has(#betixAuthGate:not([hidden])) .betix-auth-secondary {
    color: #08143f !important;
    background: #fff !important;
    border: 2px solid #08143f !important;
}
.betix-auth-loading {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 30px;
    margin: 0 0 10px;
    color: #08143f;
    font-size: 13px;
    font-weight: 650;
}
.betix-auth-loading[hidden] { display: none !important; }
.betix-auth-spinner {
    width: 18px;
    height: 18px;
    border: 3px solid #dce4f4;
    border-top-color: #f5b400;
    border-right-color: #08143f;
    border-radius: 50%;
    animation: betixAuthSpin .75s linear infinite;
}
@keyframes betixAuthSpin { to { transform: rotate(360deg); } }
.betix-auth-primary.is-loading { opacity: .78; cursor: progress; }


/* SINGLE WHITE LOGIN PAGE — authoritative visibility rules */
body.betix-auth-required {
    background: #ffffff !important;
    color: #08143f !important;
    overflow: hidden !important;
}
body.betix-auth-required #main-content,
body.betix-auth-required #bottomNav,
body.betix-auth-required #chatWidget,
body.betix-auth-required #chatFloatBtn,
body.betix-auth-required .bottom-nav,
body.betix-auth-required .chat-widget,
body.betix-auth-required .chat-float-btn,
body.betix-auth-required .chat-float-button,
body.betix-auth-required .chat-container,
body.betix-auth-required .chat-launcher,
body.betix-auth-required .loader-container {
    display: none !important;
    visibility: hidden !important;
    pointer-events: none !important;
}
body.betix-auth-required #betixAuthGate {
    display: grid !important;
    position: fixed !important;
    inset: 0 !important;
    width: 100vw !important;
    height: 100vh !important;
    height: 100dvh !important;
    min-height: 100dvh !important;
    margin: 0 !important;
    padding: max(18px, env(safe-area-inset-top)) 18px max(18px, env(safe-area-inset-bottom)) !important;
    box-sizing: border-box !important;
    overflow-y: auto !important;
    background: #ffffff !important;
    z-index: 2147483647 !important;
}
body.betix-auth-required #betixAuthGate[hidden] { display: none !important; }
body.betix-auth-required .betix-auth-card {
    background: #ffffff !important;
    color: #08143f !important;
    border: 2px solid #dce4f4 !important;
    box-shadow: 0 14px 42px rgba(8,20,63,.08) !important;
    backdrop-filter: none !important;
}
body.betix-auth-required .betix-auth-card h1 { color: #08143f !important; }
body.betix-auth-required .betix-auth-subtitle,
body.betix-auth-required .betix-auth-note { color: #52617d !important; }
body.betix-auth-required .betix-auth-primary {
    background: #f5b400 !important;
    color: #08143f !important;
    border: 2px solid #08143f !important;
}
body.betix-auth-required .betix-auth-secondary {
    background: #ffffff !important;
    color: #08143f !important;
    border: 2px solid #08143f !important;
}

.betix-auth-loading {
    display: flex !important;
    justify-content: center;
    align-items: center;
    gap: 10px;
    margin: 0 0 12px;
    min-height: 26px;
    color: #08143f !important;
    font-weight: 700;
}
.betix-auth-loading[hidden] { display: none !important; }


/* BETIX ENTRY V4 — single white login screen only */
body.betix-auth-required {
    background: #ffffff !important;
    background-image: none !important;
    color: #08143f !important;
    overflow: hidden !important;
}
body.betix-auth-required #main-content,
body.betix-auth-required #loader,
body.betix-auth-required .loader-container,
body.betix-auth-required #globalLoader,
body.betix-auth-required #bottomNav,
body.betix-auth-required .bottom-nav,
body.betix-auth-required #chatWidget,
body.betix-auth-required #chatFloatBtn,
body.betix-auth-required .chat-widget,
body.betix-auth-required .chat-float-btn,
body.betix-auth-required .chat-float-button,
body.betix-auth-required .chat-container,
body.betix-auth-required .chat-launcher,
body.betix-auth-required header,
body.betix-auth-required footer {
    display: none !important;
    visibility: hidden !important;
    pointer-events: none !important;
}
body.betix-auth-required #betixAuthGate,
body:has(#betixAuthGate:not([hidden])) #betixAuthGate {
    display: grid !important;
    position: fixed !important;
    inset: 0 !important;
    width: 100vw !important;
    height: 100vh !important;
    height: 100dvh !important;
    min-height: 100dvh !important;
    margin: 0 !important;
    padding: max(18px, env(safe-area-inset-top)) 18px max(18px, env(safe-area-inset-bottom)) !important;
    box-sizing: border-box !important;
    overflow-y: auto !important;
    background: #ffffff !important;
    background-image: none !important;
    z-index: 2147483647 !important;
}
body.betix-auth-required #betixAuthGate[hidden] { display: none !important; }
body.betix-auth-required .betix-auth-card,
body:has(#betixAuthGate:not([hidden])) .betix-auth-card {
    background: #ffffff !important;
    background-image: none !important;
    color: #08143f !important;
    border: 2px solid #dce4f4 !important;
    box-shadow: 0 14px 42px rgba(8,20,63,.08) !important;
    backdrop-filter: none !important;
}
body.betix-auth-required .betix-auth-card h1,
body:has(#betixAuthGate:not([hidden])) .betix-auth-card h1 { color: #08143f !important; }
body.betix-auth-required .betix-auth-subtitle,
body.betix-auth-required .betix-auth-note,
body:has(#betixAuthGate:not([hidden])) .betix-auth-subtitle,
body:has(#betixAuthGate:not([hidden])) .betix-auth-note { color: #52617d !important; }
body.betix-auth-required .betix-auth-primary,
body:has(#betixAuthGate:not([hidden])) .betix-auth-primary {
    background: #f5b400 !important;
    color: #08143f !important;
    border: 2px solid #08143f !important;
}
body.betix-auth-required .betix-auth-secondary,
body:has(#betixAuthGate:not([hidden])) .betix-auth-secondary {
    background: #ffffff !important;
    color: #08143f !important;
    border: 2px solid #08143f !important;
}


/* FINAL SINGLE ENTRY SCREEN — suppress legacy blue splash/loader */
html, body { min-height: 100%; }
body.betix-auth-required {
    background: #ffffff !important;
    background-image: none !important;
    color: #08143f !important;
    overflow: hidden !important;
}
body.betix-auth-required #main-content,
body.betix-auth-required #loader,
body.betix-auth-required #globalLoader,
body.betix-auth-required .bottom-nav,
body.betix-auth-required .bottom-navigation,
body.betix-auth-required #bottomNav,
body.betix-auth-required #chatWidget,
body.betix-auth-required #chatFloatBtn,
body.betix-auth-required [id*="chat" i],
body.betix-auth-required [class*="chat" i],
body.betix-auth-required #mainHeader, body.betix-auth-required #bottomNav, body.betix-auth-required #chatFloatBtn, body.betix-auth-required #chatWidget { display:none !important; visibility:hidden !important; pointer-events:none !important; }
#betixAuthGate {
    background: #ffffff !important;
    background-image: none !important;
    color: #08143f !important;
}
#betixAuthGate .betix-auth-card {
    background: #ffffff !important;
    background-image: none !important;
    color: #08143f !important;
    border: 2px solid #dce4f4 !important;
    box-shadow: 0 14px 42px rgba(8,20,63,.08) !important;
    backdrop-filter: none !important;
}
#betixAuthGate .betix-auth-card h1 { color: #08143f !important; }
#betixAuthGate .betix-auth-subtitle,
#betixAuthGate .betix-auth-note { color: #52617d !important; }
#betixAuthGate .betix-auth-primary {
    color: #08143f !important;
    background: #f5b400 !important;
    border: 2px solid #08143f !important;
}
#betixAuthGate .betix-auth-secondary {
    color: #08143f !important;
    background: #ffffff !important;
    border: 2px solid #08143f !important;
}


/* Startup logo/spinner followed by one white sign-in screen. */
.betix-startup-loader {
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    background: #fff !important;
    color: #08143f;
    transition: opacity .22s ease;
}
.betix-startup-loader img {
    width: 112px;
    height: 112px;
    object-fit: contain;
}
.betix-startup-spinner {
    width: 27px;
    height: 27px;
    border: 3px solid #e1e7f2;
    border-top-color: #f5b400;
    border-right-color: #08143f;
    border-radius: 50%;
    animation: betix-start-spin .75s linear infinite;
}
.betix-startup-loader p { margin: 0; font-weight: 650; color: #08143f; }
@keyframes betix-start-spin { to { transform: rotate(360deg); } }

/* Hide all app chrome explicitly while login gate is active. */
body.betix-auth-required #bottomNav,
body.betix-auth-required #chatFloatBtn,
body.betix-auth-required #chatWidget,
body.betix-auth-required #main-content,
body.betix-auth-required header,
body.betix-auth-required footer {
    display: none !important;
    visibility: hidden !important;
    pointer-events: none !important;
}
#betixAuthGate[hidden] { display: none !important; }


/* BETIX — text-only home header */
#main-content header img,
header .brand-logo,
header .logo img,
.app-header .logo img,
.navbar-brand img {
    display: none !important;
}
#main-content header .brand,
#main-content header .logo,
#main-content header .brand-name,
#main-content header .navbar-brand,
.app-header .brand,
.app-header .logo,
.navbar-brand {
    display: inline-flex;
    align-items: center;
    gap: 0 !important;
}
#main-content header .brand::before,
#main-content header .logo::before,
#main-content header .brand-name::before,
#main-content header .navbar-brand::before,
.app-header .brand::before,
.app-header .logo::before,
.navbar-brand::before {
    content: none !important;
}
.betix-startup-loader {
    position: fixed !important;
    inset: 0 !important;
    z-index: 2147483647 !important;
    display: flex;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 12px !important;
    background: #ffffff !important;
    color: #08143f !important;
    transition: opacity .22s ease;
}
.betix-startup-mark {
    position: relative;
    display: grid;
    place-items: center;
    width: 76px;
    height: 76px;
    margin-bottom: 3px;
}
.betix-startup-ring {
    position: absolute;
    inset: 0;
    border: 5px solid #e6ebf5;
    border-top-color: #f5b400;
    border-right-color: #08143f;
    border-radius: 50%;
    animation: betix-startup-rotate .85s linear infinite;
}
.betix-startup-b {
    color: #08143f;
    font-size: 36px;
    font-weight: 900;
    line-height: 1;
}
.betix-startup-wordmark {
    color: #08143f;
    font-size: 27px;
    font-weight: 850;
    letter-spacing: .4px;
}
.betix-startup-dots {
    display: inline-block;
    width: 1.2em;
    text-align: left;
    overflow: hidden;
    animation: betix-startup-ellipsis 1.2s steps(4, end) infinite;
}
.betix-startup-loader p {
    margin: 3px 0 0;
    color: #65718a;
    font-size: 13px;
    font-weight: 600;
}
@keyframes betix-startup-rotate { to { transform: rotate(360deg); } }
@keyframes betix-startup-ellipsis {
    0% { width: 0; }
    25% { width: .4em; }
    50% { width: .8em; }
    75%, 100% { width: 1.2em; }
}


/* Restore app navigation after authentication; never disable its controls. */
body:not(.betix-auth-required) #main-content { visibility:visible !important; pointer-events:auto !important; }
body:not(.betix-auth-required) #mainHeader,
body:not(.betix-auth-required) #bottomNav,
body:not(.betix-auth-required) #chatFloatBtn {
    visibility:visible !important;
    pointer-events:auto !important;
}
body:not(.betix-auth-required) #bottomNav {
    display:flex !important;
    z-index:10000 !important;
}
body:not(.betix-auth-required) #bottomNav .nav-item {
    pointer-events:auto !important;
    cursor:pointer !important;
}
body:not(.betix-auth-required) #chatFloatBtn { display:flex !important; z-index:10001 !important; }
body:not(.betix-auth-required) #mainHeader { visibility:visible !important; pointer-events:auto !important; }


/* Pi Browser / iOS: make the startup spinner visible even before app JS settles. */
#betixStartupLoader {
    position: fixed !important;
    inset: 0 !important;
    z-index: 2147483647 !important;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #fff !important;
    color: #08143f !important;
    min-height: 100dvh;
    min-height: -webkit-fill-available;
    padding: env(safe-area-inset-top) 18px env(safe-area-inset-bottom);
    box-sizing: border-box;
}
#betixStartupLoader .betix-startup-ring {
    -webkit-animation: betix-startup-rotate .85s linear infinite;
    animation: betix-startup-rotate .85s linear infinite;
    will-change: transform;
}
@-webkit-keyframes betix-startup-rotate { to { -webkit-transform: rotate(360deg); transform: rotate(360deg); } }
@keyframes betix-startup-rotate { to { transform: rotate(360deg); } }
#betixSelectedScanEvent {
    display: block !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    min-height: 54px !important;
    box-sizing: border-box !important;
    font-size: 16px !important;
    line-height: 1.35 !important;
    -webkit-appearance: menulist !important;
    appearance: auto !important;
    touch-action: manipulation;
}
#betixScanEventPanel { width: 100%; box-sizing: border-box; }
@media (max-width: 600px) {
    #betixScanEventPanel { padding: 18px !important; }
    #betixRefreshOrganizerEvents { min-height: 46px; touch-action: manipulation; }
}

@media print {
    body.betix-print-scan-history * { visibility:hidden !important; }
    body.betix-print-scan-history #historyModal,
    body.betix-print-scan-history #historyModal * { visibility:visible !important; }
    body.betix-print-scan-history #historyModal {
        display:block !important; position:static !important; inset:auto !important;
        width:100% !important; height:auto !important; max-height:none !important;
        overflow:visible !important; background:#fff !important; color:#111 !important;
        box-shadow:none !important; border:0 !important;
    }
    body.betix-print-scan-history #historyModal .history-header,
    body.betix-print-scan-history #historyModal .history-filters,
    body.betix-print-scan-history #historyModal .history-actions,
    body.betix-print-scan-history #historyModal .close-history { display:none !important; }
    body.betix-print-scan-history #historyModal .history-content,
    body.betix-print-scan-history #historyModal .history-table-wrapper { display:block !important; max-height:none !important; overflow:visible !important; }
    body.betix-print-scan-history #historyModal th,
    body.betix-print-scan-history #historyModal td { border:1px solid #cbd5e1 !important; padding:6px !important; color:#111 !important; }
    body.betix-print-organizer-history * { visibility:hidden !important; }
    body.betix-print-organizer-history #scanPage .betix-scan-history-panel,
    body.betix-print-organizer-history #scanPage .betix-scan-history-panel * { visibility:visible !important; }
    body.betix-print-organizer-history #scanPage .betix-scan-history-panel { display:block !important; position:static !important; width:100% !important; margin:0 !important; padding:12px !important; background:#fff !important; color:#111 !important; box-shadow:none !important; }
    body.betix-print-organizer-history #scanPage .betix-scan-history-refresh,
    body.betix-print-organizer-history #scanPage #betixOrganizerScanControls { display:none !important; }
}
.betix-startup-ring {
    -webkit-transform:translateZ(0); transform:translateZ(0);
    -webkit-animation:betix-startup-rotate .85s linear infinite !important;
    animation:betix-startup-rotate .85s linear infinite !important;
    will-change:transform;
}
@-webkit-keyframes betix-startup-rotate { to { -webkit-transform:rotate(360deg); transform:rotate(360deg); } }

.betix-checkin-row-invalid .betix-checkin-used,
.betix-checkin-row-expired .betix-checkin-used,
.betix-checkin-row-refunded .betix-checkin-used { background:#fee2e2; color:#991b1b; }
.betix-checkin-row-used .betix-checkin-used { background:#fef3c7; color:#92400e; }
.betix-checkin-row-valid .betix-checkin-used { background:#dcfce7; color:#166534; }


/* Startup sequence: show the Betix welcome/login screen only after the loader. */
.betix-auth-gate[hidden] {
    display: none !important;
    visibility: hidden !important;
    pointer-events: none !important;
}
.betix-auth-gate:not([hidden]) {
    display: grid !important;
    visibility: visible !important;
    pointer-events: auto !important;
    position: fixed !important;
    inset: 0 !important;
    z-index: 2147483646 !important;
    background: #ffffff !important;
}
.betix-startup-loader {
    z-index: 2147483647 !important;
}


/* Betix startup -> login: a soft cross-fade instead of an abrupt screen swap. */
#betixAuthGate:not([hidden]) {
    opacity: 1;
    transform: translateY(0);
    transition: opacity .58s ease, transform .58s cubic-bezier(.2,.7,.2,1);
    will-change: opacity, transform;
}
#betixAuthGate[hidden] {
    opacity: 0 !important;
    transform: translateY(8px) !important;
}

/* Page entrance motion */
@keyframes betixPageFadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
@keyframes betixPageSlideUp {
    from { opacity: 0; transform: translate3d(0, 22px, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
}
@keyframes betixPageSlideLeft {
    from { opacity: 0; transform: translate3d(26px, 0, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
}
@keyframes betixPageZoom {
    from { opacity: 0; transform: scale(.965); }
    to { opacity: 1; transform: scale(1); }
}
@keyframes betixPageSlideRight {
    from { opacity: 0; transform: translate3d(-26px, 0, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
}
.betix-enter-fade { animation: betixPageFadeIn .38s ease both; }
.betix-enter-up { animation: betixPageSlideUp .42s cubic-bezier(.2,.7,.2,1) both; }
.betix-enter-left { animation: betixPageSlideLeft .42s cubic-bezier(.2,.7,.2,1) both; }
.betix-enter-zoom { animation: betixPageZoom .40s cubic-bezier(.2,.7,.2,1) both; }
.betix-enter-right { animation: betixPageSlideRight .42s cubic-bezier(.2,.7,.2,1) both; }

@media (prefers-reduced-motion: reduce) {
    #betixAuthGate:not([hidden]) { transition: none !important; }
    .betix-enter-fade, .betix-enter-up, .betix-enter-left,
    .betix-enter-zoom, .betix-enter-right {
        animation: none !important;
    }
}


/* Strict startup gate: hide the login screen until the 4-second loader completes. */
#betixAuthGate[hidden],
#betixAuthGate[aria-hidden="true"] {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
}
#betixAuthGate:not([hidden]):not([aria-hidden="true"]) {
    display: grid !important;
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: auto !important;
}
#betixStartupLoader {
    z-index: 2147483647 !important;
    opacity: 1;
}


/* Simple rotating loading symbol; keep the sign-in page invisible until ready. */
.betix-startup-spinner {
    display: block !important;
    width: 48px !important;
    height: 48px !important;
    border: 4px solid #e7ebf3 !important;
    border-top-color: #08143f !important;
    border-radius: 50% !important;
    animation: betix-startup-rotate .8s linear infinite !important;
    -webkit-animation: betix-startup-rotate .8s linear infinite !important;
}
#betixAuthGate[hidden],
#betixAuthGate[aria-hidden="true"] {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
}


/* Pi Browser/WebKit fallback: once the startup timer removes [hidden],
   the welcome screen must be visibly painted above the rest of the app. */
#betixAuthGate:not([hidden]) {
    display: grid !important;
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: auto !important;
    z-index: 2147483647 !important;
}
#betixAuthGate[hidden] {
    display: none !important;
}
