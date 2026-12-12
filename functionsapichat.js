<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="theme-color" content="#080D19">
    <title>Хранители Знаний — AI Друзья и Наставники</title>
    <link rel="preconnect" href="https://googleapis.com">
    <link rel="preconnect" href="https://gstatic.com" crossorigin>
    <link href="https://googleapis.com" rel="stylesheet">
    <style>
        :root { --primary: #6366F1; --accent: #06B6D4; --bg: #080D19; --card: #121A2C; --border: #24324D; --text: #F8FAFC; }
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: max(10px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(10px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left)); display: flex; flex-direction: column; align-items: center; min-height: 100dvh; }
        .top-bar, .subjects-bar, .workspace { width: 100%; max-width: 1480px; }

        /* Стартовый оверлей и металлическая плашка с переливом на свету */
        .modal-overlay { position: fixed; inset: 0; z-index: 100; background: radial-gradient(circle at 50% 35%, rgba(20, 30, 52, 0.92), rgba(6, 10, 20, 0.98)); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); display: flex; align-items: center; justify-content: center; padding: 18px; }
        .modal-overlay.hidden { display: none !important; }
        .metallic-card { position: relative; overflow: hidden; max-width: 520px; width: 100%; background: linear-gradient(135deg, #1E293B 0%, #334155 25%, #0F172A 52%, #293548 78%, #1E293B 100%); border: 1.5px solid rgba(226, 232, 240, 0.42); border-radius: 26px; padding: 26px 24px; text-align: center; box-shadow: 0 28px 70px rgba(0, 0, 0, 0.78), inset 0 1px 1px rgba(255, 255, 255, 0.45), inset 0 -2px 6px rgba(0, 0, 0, 0.6); }
        .metallic-card::before { content: ""; position: absolute; top: -50%; left: -75%; width: 55%; height: 200%; background: linear-gradient(115deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.06) 35%, rgba(255,255,255,0.38) 50%, rgba(255,255,255,0.06) 65%, rgba(255,255,255,0) 100%); transform: rotate(22deg); animation: metalSheen 4.8s ease-in-out infinite; pointer-events: none; z-index: 1; }
        .metallic-card > * { position: relative; z-index: 2; }
        @keyframes metalSheen { 0% { left: -75%; } 45%, 100% { left: 145%; } }

        .center-title { font-size: 25px; font-weight: 800; margin: 6px 0 8px; background: linear-gradient(90deg, #E0F2FE, #FFFFFF, #BAE6FD); -webkit-background-clip: text; -webkit-text-fill-color: transparent; text-shadow: 0 2px 12px rgba(56, 189, 248, 0.25); }
        .center-sub { font-size: 13.5px; color: #CBD5E1; line-height: 1.5; margin-bottom: 18px; }
        .welcome-form { display: grid; grid-template-columns: 1fr 105px 135px; gap: 8px; margin-bottom: 18px; }
        @media (max-width: 560px) { .welcome-form { grid-template-columns: 1fr; } }
        .start-session-btn { width: 100%; padding: 15px 22px; border-radius: 15px; font-size: 16px; font-weight: 800; color: #0F172A; background: linear-gradient(135deg, #F8FAFC 0%, #38BDF8 50%, #E0F2FE 100%); box-shadow: 0 10px 28px rgba(56, 189, 248, 0.45), inset 0 1px 0 #FFFFFF; cursor: pointer; }
        /* Праздничный коллаж-открытка со всеми 5 наставниками */
        .bday-card-box { max-width: 620px; border-color: rgba(244, 114, 182, 0.55); box-shadow: 0 25px 70px rgba(0,0,0,0.85), 0 0 45px rgba(236, 72, 153, 0.3); }
        .heroes-collage { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin: 14px 0; }
        .collage-item { width: 80px; text-align: center; transition: transform 0.3s ease; }
        .collage-item.speaking-now { transform: scale(1.14); }
        .collage-avatar { width: 68px; height: 68px; border-radius: 50%; object-fit: cover; border: 2.5px solid #334155; background: #0F172A; display: block; margin: 0 auto 4px; }
        .collage-item.speaking-now .collage-avatar { border-color: #F472B6; box-shadow: 0 0 20px rgba(244, 114, 182, 0.85); }
        .collage-name { font-size: 11px; font-weight: 700; color: #CBD5E1; }
        .bday-speech-box { background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(244, 114, 182, 0.35); border-radius: 16px; padding: 14px 16px; font-size: 14.5px; line-height: 1.55; color: #FCE7F3; min-height: 82px; margin-bottom: 14px; }

        /* Шапка, кнопки и защита от автозума на iPhone (font-size: 16px на мобильных) */
        .top-bar { background: var(--card); padding: 7px 12px; border-radius: 14px; border: 1px solid var(--border); margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 7px; }
        .brand { font-weight: 800; font-size: 15px; background: linear-gradient(90deg, #38BDF8, #D946EF); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .top-controls { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
        select, button, input { padding: 8px 11px; border-radius: 10px; border: 1px solid var(--border); background: #0B1220; color: var(--text); font-size: 13px; font-weight: 600; outline: none; }
        @media (max-width: 768px) { select, input { font-size: 16px; } }
        select:focus, input:focus { border-color: #38BDF8; }
        button { background: linear-gradient(135deg, #4F46E5, #0284C7); border: none; cursor: pointer; transition: opacity 0.2s, transform 0.15s; }
        button:hover { opacity: 0.92; }
        .pill-btn { background: rgba(30, 41, 59, 0.9); color: #E2E8F0; border: 1px solid var(--border); border-radius: 18px; font-size: 12px; padding: 5px 10px; }
        .streak-badge { background: rgba(249, 115, 22, 0.15); color: #FDBA74; border: 1px solid rgba(249, 115, 22, 0.35); border-radius: 18px; font-size: 12px; font-weight: 700; padding: 5px 10px; cursor: pointer; }
        .lang-switch { display: inline-flex; background: #0B1220; border: 1px solid var(--border); border-radius: 18px; overflow: hidden; }
        .lang-btn { background: transparent; border: none; padding: 5px 10px; font-size: 12px; color: #94A3B8; border-radius: 0; }
        .lang-btn.active { background: #1E293B; color: #FFF; }

        .lesson-timer { display: flex; align-items: center; gap: 7px; background: rgba(15, 23, 42, 0.9); border: 1px solid rgba(56, 189, 248, 0.35); padding: 5px 11px; border-radius: 20px; }
        .lesson-timer.hidden-recess { display: none; }
        .timer-ring { width: 13px; height: 13px; border-radius: 50%; background: conic-gradient(#38BDF8 var(--prog, 100%), #1E293B 0); }
        .timer-text { font-variant-numeric: tabular-nums; font-size: 12.5px; font-weight: 800; color: #E0F2FE; }
        .bell-alert { display: none; align-items: center; gap: 6px; background: linear-gradient(135deg, rgba(245, 158, 11, 0.25), rgba(234, 88, 12, 0.25)); border: 1px solid #FBBF24; color: #FDE68A; padding: 5px 11px; border-radius: 20px; font-size: 12.5px; font-weight: 800; cursor: pointer; }
        .bell-alert.active { display: flex; }
        .bell-icon { display: inline-block; font-size: 15px; animation: bellRing 0.9s ease-in-out infinite; transform-origin: 50% 0%; }
        @keyframes bellRing { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(18deg); } 50% { transform: rotate(-16deg); } 75% { transform: rotate(12deg); } }

        .subjects-bar { background: var(--card); border: 1px solid var(--border); border-radius: 13px; padding: 7px 10px; margin-bottom: 10px; display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }
        @media (max-width: 768px) { .subjects-bar { flex-wrap: nowrap; overflow-x: auto; -webkit-overflow-scrolling: touch; } .subj-chip { flex-shrink: 0; } }
        .subj-chip { background: rgba(11, 18, 32, 0.9); border: 1px solid var(--border); color: #CBD5E1; padding: 5px 10px; border-radius: 16px; font-size: 12px; font-weight: 600; }
        .subj-chip.active { background: linear-gradient(135deg, #4F46E5, #0284C7); border-color: #38BDF8; color: #FFF; }
        .subj-chip.life-skill { border-color: rgba(52, 211, 153, 0.35); color: #A7F3D0; }
        .subj-chip.life-skill.active { background: linear-gradient(135deg, #059669, #0284C7); border-color: #34D399; color: #FFF; }

        .workspace { display: grid; grid-template-columns: 265px 1fr 330px; gap: 12px; flex: 1; align-items: stretch; min-height: calc(100dvh - 115px); }
        .workspace.chat-hidden { grid-template-columns: 265px 1fr; }
        .workspace.chat-hidden .chat-panel { display: none; }
        @media (max-width: 1080px) {
            .workspace, .workspace.chat-hidden { grid-template-columns: 1fr; }
            .chat-panel { position: fixed; right: 10px; bottom: max(10px, env(safe-area-inset-bottom)); top: 58px; width: min(370px, calc(100vw - 20px)); z-index: 45; box-shadow: 0 20px 50px rgba(0,0,0,0.88); }
        }
        .avatar-card { background: var(--card); border-radius: 18px; padding: 14px; text-align: center; border: 1px solid var(--border); display: flex; flex-direction: column; justify-content: space-between; }
        .hero-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; margin-bottom: 10px; }
        .hero-tab { background: #0B1220; border: 1px solid var(--border); padding: 6px 4px; font-size: 11px; border-radius: 9px; color: var(--text); }
        .hero-tab.active { background: linear-gradient(135deg, #4F46E5, #0284C7); border-color: #38BDF8; }
        .avatar-box { width: 176px; height: 176px; margin: 0 auto; border-radius: 50%; overflow: hidden; border: 3px solid #38BDF8; position: relative; background: #0B1220; transition: border-color 0.25s, box-shadow 0.2s; }
        @media (max-width: 768px) { .avatar-box { width: 132px; height: 132px; } }
        .avatar-box.state-speaking { border-color: #F472B6; box-shadow: 0 0 28px rgba(244, 114, 182, 0.6); }
        .avatar-box.state-listening { border-color: #34D399; box-shadow: 0 0 26px rgba(52, 211, 153, 0.5); }
        .avatar-box.state-thinking { border-color: #A78BFA; box-shadow: 0 0 24px rgba(167, 139, 250, 0.45); }
        .avatar-stage { width: 100%; height: 100%; position: relative; animation: idleBreathe 4.2s ease-in-out infinite; }
        .avatar-media { width: 100%; height: 100%; object-fit: cover; display: block; }
        .soft-smile-mouth { position: absolute; left: 50%; top: 63.5%; width: 22px; height: 6px; transform: translate(-50%, -50%); border-bottom: 2.5px solid rgba(185, 85, 95, 0.72); border-radius: 0 0 50% 50%; opacity: 0; pointer-events: none; z-index: 4; }
        .outfit-tint { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: color; opacity: 0.16; z-index: 2; }
        .weather-overlay { position: absolute; inset: 0; pointer-events: none; opacity: 0; z-index: 3; }
        .weather-rain { background: linear-gradient(180deg, rgba(56, 189, 248, 0.2), rgba(15, 23, 42, 0.22)); opacity: 1; }
        .weather-winter { background: radial-gradient(circle at 50% 20%, rgba(186, 230, 253, 0.22), transparent 70%); opacity: 1; }

        .feedback-bar { display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; margin-top: 8px; }
        .fb-btn { background: #0B1220; border: 1px solid var(--border); padding: 7px 4px; font-size: 11px; border-radius: 9px; color: var(--text); display: flex; align-items: center; justify-content: center; gap: 4px; }
        .fb-btn:hover { border-color: #38BDF8; }
        .status-badge { display: inline-block; padding: 4px 12px; border-radius: 16px; font-size: 11px; font-weight: 600; background: rgba(56, 189, 248, 0.14); color: #38BDF8; margin-top: 7px; }
        .talk-main-btn { width: 100%; padding: 11px 14px; border-radius: 12px; font-size: 14px; font-weight: 700; color: #FFF; background: linear-gradient(135deg, #4F46E5, #06B6D4); }
        .talk-main-btn.active-call { background: linear-gradient(135deg, #E11D48, #9333EA); animation: pulse 1.6s infinite; }

        /* Единая школьная доска */
        .board-shell { background: var(--card); border-radius: 18px; border: 1px solid var(--border); display: flex; flex-direction: column; overflow: hidden; position: relative; min-height: 460px; }
        .board-stage { position: relative; flex: 1; width: 100%; background: radial-gradient(circle at 50% 30%, #10192D, #080C16); transition: background 0.3s ease; overflow: hidden; }
        .board-stage.white-school { background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%); }
        .board-stage.grid-active::before { content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 1; background-image: linear-gradient(to right, rgba(56, 189, 248, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.16) 1px, transparent 1px); background-size: 24px 24px; }
        .board-stage.white-school.grid-active::before { background-image: linear-gradient(to right, rgba(30, 58, 138, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 58, 138, 0.14) 1px, transparent 1px); }

        .board-watermark { position: absolute; top: 10px; left: 14px; z-index: 5; font-size: 11.5px; font-weight: 700; color: rgba(148, 163, 184, 0.75); background: rgba(15, 23, 42, 0.5); padding: 4px 10px; border-radius: 10px; pointer-events: none; }
        .board-stage.white-school .board-watermark { background: rgba(226, 232, 240, 0.8); color: #334155; }
        .board-float-actions { position: absolute; top: 10px; right: 12px; z-index: 6; display: flex; gap: 5px; flex-wrap: wrap; }
        .float-btn { background: rgba(15, 23, 42, 0.78); backdrop-filter: blur(6px); border: 1px solid rgba(148, 163, 184, 0.3); color: #F8FAFC; padding: 6px 9px; border-radius: 9px; font-size: 11.5px; font-weight: 700; display: flex; align-items: center; gap: 4px; }
        .board-stage.white-school .float-btn { background: rgba(255, 255, 255, 0.9); border-color: #CBD5E1; color: #0F172A; }
        .unread-dot { background: #EC4899; color: #FFF; font-size: 10px; padding: 1px 5px; border-radius: 8px; display: none; }
        .unread-dot.active { display: inline-block; }

        .board-content { position: relative; z-index: 2; padding: 48px 22px 20px; font-size: 17px; line-height: 1.65; white-space: pre-wrap; overflow-y: auto; height: 100%; color: #E2E8F0; }
        .board-stage.white-school .board-content { color: #0F172A; font-weight: 500; }
        #drawCanvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 3; pointer-events: none; touch-action: none; }
        .board-stage.draw-active #drawCanvas { pointer-events: auto; cursor: crosshair; }

        .magnet-layer { position: absolute; inset: 0; z-index: 4; pointer-events: none; }
        .magnet-card { position: absolute; pointer-events: auto; background: #FFFFFF; color: #0F172A; border: 1.5px solid #CBD5E1; border-radius: 14px; padding: 9px 11px; max-width: 210px; text-align: center; box-shadow: 0 10px 25px rgba(2, 6, 23, 0.35); cursor: grab; user-select: none; touch-action: none; }
        .magnet-pin { width: 10px; height: 10px; border-radius: 50%; background: #DC2626; margin: 0 auto 5px; }
        .magnet-img { width: 100%; max-height: 130px; object-fit: cover; border-radius: 8px; margin-bottom: 5px; display: block; }
        .magnet-formula { font-family: 'Cambria Math', serif; font-size: 18px; font-weight: 700; color: #1E3A8A; background: #EFF6FF; padding: 5px 9px; border-radius: 8px; margin-bottom: 4px; }
        .magnet-caption { font-size: 11.5px; font-weight: 700; color: #334155; }

        .board-shelf { height: 44px; background: #0E1626; border-top: 2px solid #26334D; padding: 0 10px; display: flex; align-items: center; justify-content: space-between; gap: 6px; overflow-x: auto; -webkit-overflow-scrolling: touch; }
        .board-stage.white-school + .board-shelf { background: linear-gradient(180deg, #E2E8F0, #CBD5E1); border-top: 2px solid #94A3B8; }
        .shelf-group { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
        .tool-btn { background: rgba(30, 41, 59, 0.85); border: 1px solid #334155; color: #E2E8F0; padding: 5px 8px; border-radius: 7px; font-size: 11.5px; }
        .board-stage.white-school + .board-shelf .tool-btn { background: #FFFFFF; border-color: #94A3B8; color: #0F172A; }
        .tool-btn.active { background: #0284C7 !important; border-color: #38BDF8 !important; color: #FFF !important; }
        .color-dot { width: 18px; height: 18px; border-radius: 50%; border: 2px solid #64748B; padding: 0; cursor: pointer; }
        .color-dot.active { border-color: #FFF; transform: scale(1.2); }

        .chat-panel { background: var(--card); border-radius: 18px; border: 1px solid var(--border); display: flex; flex-direction: column; overflow: hidden; }
        .chat-header { padding: 10px 14px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; font-size: 13px; font-weight: 700; }
        .chat-close-btn { background: transparent; color: #94A3B8; padding: 2px 6px; font-size: 15px; }
        .chat-messages { flex: 1; padding: 12px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; max-height: calc(100dvh - 210px); }
        .msg-bubble { max-width: 88%; padding: 8px 12px; border-radius: 14px; font-size: 13.5px; line-height: 1.45; word-wrap: break-word; }
        .msg-teacher { align-self: flex-start; background: #1A253C; border: 1px solid #2A3B5E; color: #F1F5F9; border-bottom-left-radius: 4px; }
        .msg-student { align-self: flex-end; background: linear-gradient(135deg, #4F46E5, #0284C7); color: #FFF; border-bottom-right-radius: 4px; }
        .msg-photo { max-width: 100%; border-radius: 8px; margin-bottom: 5px; display: block; }
        .photo-preview-bar { display: none; padding: 5px 12px; background: #0B1220; border-top: 1px solid var(--border); align-items: center; justify-content: space-between; font-size: 11.5px; color: #38BDF8; }
        .photo-preview-bar.active { display: flex; }
        .chat-input-bar { padding: 8px; border-top: 1px solid var(--border); display: flex; gap: 5px; align-items: center; background: #0E1525; }
        .chat-input-bar input[type="text"] { flex: 1; font-weight: 400; padding: 8px 9px; }

        .floating-card { display: none; position: absolute; top: 48px; left: 12px; right: 12px; z-index: 14; background: rgba(15, 23, 42, 0.97); backdrop-filter: blur(10px); border: 1px solid #38BDF8; border-radius: 16px; padding: 12px; box-shadow: 0 18px 40px rgba(0,0,0,0.75); max-height: calc(100% - 58px); overflow-y: auto; }
        .floating-card.active { display: block; }
        .recess-tabs { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; align-items: center; }
        .recess-btn { background: #1E293B; border: 1px solid #475569; color: #E2E8F0; padding: 5px 9px; border-radius: 8px; font-size: 11.5px; }
        .recess-btn.active { background: #0284C7; border-color: #38BDF8; color: #FFF; }
        .chess-board { display: grid; grid-template-columns: repeat(8, 34px); grid-template-rows: repeat(8, 34px); border: 2px solid #64748B; border-radius: 6px; overflow: hidden; margin: 6px auto; width: fit-content; }
        .chess-sq { width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; font-size: 22px; cursor: pointer; }
        .chess-sq.light { background: #CBD5E1; color: #0F172A; }
        .chess-sq.dark { background: #475569; color: #F8FAFC; }
        .chess-sq.selected { outline: 3px solid #FBBF24; outline-offset: -3px; }
        .chess-sq.hint { box-shadow: inset 0 0 0 3px #34D399; }

        .notebook-modal { display: none; position: fixed; inset: 0; z-index: 110; background: rgba(2, 6, 23, 0.9); backdrop-filter: blur(8px); align-items: center; justify-content: center; padding: 16px; overflow-y: auto; }
        .notebook-modal.active { display: flex; }
        .notebook-sheet { width: 165mm; min-height: 205mm; background-color: #FFFFFF; background-image: linear-gradient(to right, rgba(59, 130, 246, 0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 130, 246, 0.3) 1px, transparent 1px); background-size: 5mm 5mm; position: relative; padding: 14mm 24mm 14mm 14mm; box-shadow: 0 20px 60px rgba(0,0,0,0.75); color: #1E3A8A; font-family: 'Caveat', 'Bad Script', cursive, sans-serif; font-size: 21px; line-height: 10mm; }
        .notebook-sheet::after { content: ""; position: absolute; top: 0; bottom: 0; right: 20mm; width: 1.5px; background: rgba(239, 68, 68, 0.7); }
        .notebook-date { text-align: right; margin-bottom: 5mm; }
        .notebook-body { white-space: pre-wrap; }
        .notebook-sketch { max-width: 100%; max-height: 90mm; margin-top: 5mm; display: block; }
        .notebook-actions { position: fixed; top: 14px; right: 18px; display: flex; gap: 8px; z-index: 120; }
        @media print {
            @page { size: 165mm 205mm; margin: 0; }
            body * { visibility: hidden; }
            .notebook-modal, .notebook-sheet, .notebook-sheet * { visibility: visible; }
            .notebook-modal { position: absolute; inset: 0; padding: 0; background: none; }
            .notebook-sheet { box-shadow: none; width: 165mm; min-height: 205mm; }
            .notebook-actions { display: none !important; }
        }
        .prop-badge { position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%); background: rgba(15, 23, 42, 0.9); border: 1px solid #38BDF8; color: #F8FAFC; padding: 4px 10px; border-radius: 12px; font-size: 11.5px; font-weight: 700; display: none; z-index: 6; }
        .prop-badge.active { display: inline-block; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.68; } }
        @keyframes idleBreathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.018) translateY(-2px); } }
    </style>
</head>
<body>
    <!-- Стартовый экран: металлическая плашка с переливом, выбором языка и классов -->
    <div id="welcomeOverlay" class="modal-overlay">
        <div class="metallic-card">
            <div style="display:flex; justify-content:flex-end; margin-bottom:4px;">
                <div class="lang-switch">
                    <button type="button" class="lang-btn active" data-lang="ru">🇷🇺 RU</button>
                    <button type="button" class="lang-btn" data-lang="en">🇺🇸 EN</button>
                </div>
            </div>
            <div style="font-size:38px;">⚡</div>
            <h1 id="wTitle" class="center-title">Хранители Знаний</h1>
            <p id="wSub" class="center-sub">Укажи имя, дату рождения и класс — наставник подстроится под твою школьную программу и запомнит прогресс!</p>
            <div class="welcome-form">
                <input type="text" id="wNameInput" placeholder="Твоё имя">
                <input type="text" id="wBdayInput" placeholder="ДД.ММ" maxlength="5" style="text-align:center;">
                <select id="wGradeSelect">
                    <option value="1">1 класс</option><option value="2">2 класс</option><option value="3">3 класс</option>
                    <option value="4">4 класс</option><option value="5" selected>5 класс</option><option value="6">6 класс</option>
                    <option value="7">7 класс</option><option value="8">8 класс</option><option value="9">9 класс</option>
                    <option value="10">10 класс</option><option value="11">11 класс</option>
                </select>
            </div>
            <button type="button" id="startSessionBtn" class="start-session-btn">🚀 Начать занятие</button>
        </div>
    </div>

    <!-- Праздничная открытка-коллаж со всеми 5 наставниками -->
    <div id="bdayModal" class="modal-overlay hidden">
        <div class="metallic-card bday-card-box">
            <h2 id="bdayModalTitle" class="center-title">🎉 С Днём Рождения!</h2>
            <div id="heroesCollage" class="heroes-collage"></div>
            <div id="bdaySpeechBox" class="bday-speech-box"></div>
            <button type="button" id="closeBdayModalBtn" class="start-session-btn" style="background:linear-gradient(135deg,#EC4899,#8B5CF6);color:#FFF;">🥳 Спасибо, друзья!</button>
        </div>
    </div>

    <!-- Верхняя панель -->
    <div class="top-bar">
        <div id="brandTitle" class="brand">⚡ ХРАНИТЕЛИ ЗНАНИЙ</div>
        <div class="top-controls">
            <select id="modeSelect"></select>
            <button type="button" id="profileBtn" class="pill-btn">👤 Профиль</button>
            <div id="streakBadge" class="streak-badge">🔥 1 дн.</div>
            <button type="button" id="speedBtn" class="pill-btn">🐇 1.0x</button>
            <div class="lang-switch">
                <button type="button" class="lang-btn active" data-lang="ru">🇷🇺 RU</button>
                <button type="button" class="lang-btn" data-lang="en">🇺🇸 EN</button>
            </div>
            <div id="lessonTimerBox" class="lesson-timer">
                <div id="timerRing" class="timer-ring"></div>
                <span id="timerText" class="timer-text">45:00</span>
            </div>
            <div id="bellAlert" class="bell-alert"><span class="bell-icon">🔔</span><span id="bellText">Переменка!</span></div>
        </div>
    </div>

    <div id="subjectsBar" class="subjects-bar"></div>
    <div id="workspace" class="workspace">
        <!-- Левая колонка: Наставник -->
        <div class="avatar-card">
            <div>
                <div class="hero-tabs">
                    <button type="button" class="hero-tab active" data-hero="astra">✨ Астра</button>
                    <button type="button" class="hero-tab" data-hero="kai">🌊 Кай</button>
                    <button type="button" class="hero-tab" data-hero="nova">🔮 Нова</button>
                    <button type="button" class="hero-tab" data-hero="zet">⚡ Зет</button>
                    <button type="button" class="hero-tab" data-hero="leo">🧭 Лео</button>
                </div>

                <div class="avatar-box" id="avatarContainer">
                    <div class="avatar-stage" id="avatarStage">
                        <video id="heroVideo" class="avatar-media" loop muted playsinline preload="auto"></video>
                        <img id="heroImg" class="avatar-media" style="display:none;" alt="Наставник">
                        <canvas id="heroCanvas" class="avatar-media" width="176" height="176" style="display:none;"></canvas>
                        <div id="lipOverlay" class="soft-smile-mouth"></div>
                    </div>
                    <div id="propBadge" class="prop-badge"></div>
                    <div id="outfitTint" class="outfit-tint"></div>
                    <div id="weatherOverlay" class="weather-overlay"></div>
                </div>

                <div id="heroTitle" style="font-weight:700; margin-top:7px; font-size:13.5px;"></div>
                <div id="heroSub" style="font-size:11px; color:#94A3B8;"></div>

                <div class="feedback-bar">
                    <button type="button" id="feynmanBtn" class="fb-btn">🎓 Проверь меня!</button>
                    <button type="button" id="similarBtn" class="fb-btn">🔄 Похожий пример</button>
                    <button type="button" id="fbGreatBtn" class="fb-btn">🤩 Понятно</button>
                    <button type="button" id="fbUnclearBtn" class="fb-btn">😕 Проще</button>
                </div>

                <div><div id="statusBadge" class="status-badge"></div></div>
            </div>
            <div style="margin-top:8px;">
                <button id="talkToggleBtn" class="talk-main-btn" type="button">🎙️ Голос</button>
            </div>
        </div>

        <!-- Центральная колонка: Единая школьная доска -->
        <div class="board-shell">
            <div id="boardStage" class="board-stage">
                <div id="boardWatermark" class="board-watermark"></div>

                <div class="board-float-actions">
                    <button type="button" id="boardThemeBtn" class="float-btn">⬜ Белая</button>
                    <button type="button" id="gridToggleBtn" class="float-btn"># Клетка</button>
                    <button type="button" id="checkBoardBtn" class="float-btn">🔍 Проверить</button>
                    <button type="button" id="toggleChatBtn" class="float-btn">💬 Чат <span id="unreadDot" class="unread-dot">0</span></button>
                </div>

                <div id="recessPanel" class="floating-card">
                    <div class="recess-tabs">
                        <button type="button" class="recess-btn active" data-game="soul" id="tabSoulBtn">💬 По душам</button>
                        <button type="button" class="recess-btn" data-game="chess" id="tabChessBtn">♟️ Шахматы</button>
                        <button type="button" class="recess-btn" data-game="stretch" id="tabStretchBtn">🤸 Разминка</button>
                        <button type="button" id="endRecessBtn" style="margin-left:auto; background:#059669; font-size:11px; padding:4px 9px;">📚 К уроку</button>
                    </div>
                    <div id="recessArea"></div>
                </div>

                <div id="profileCard" class="floating-card" style="border-color:#F472B6;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                        <strong id="profCardTitle" style="color:#F9A8D4; font-size:13px;">👤 Профиль ученика и дневник</strong>
                        <button type="button" id="closeProfCardBtn" style="background:transparent; color:#94A3B8; padding:2px 6px;">✕</button>
                    </div>
                    <div class="welcome-form" style="margin-bottom:8px;">
                        <input type="text" id="pNameInput" placeholder="Имя">
                        <input type="text" id="pBdayInput" placeholder="ДД.ММ" maxlength="5" style="text-align:center;">
                        <select id="pGradeSelect"></select>
                    </div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                        <button type="button" id="saveProfBtn" style="background:linear-gradient(135deg,#EC4899,#8B5CF6);">💾 Сохранить</button>
                        <button type="button" id="replayBdayBtn" class="pill-btn">🎂 Открытка ДР</button>
                        <span id="profSavedHint" style="font-size:11.5px; color:#A7F3D0;"></span>
                    </div>
                    <div id="diaryLog" style="margin-top:10px; font-size:12px; color:#CBD5E1; border-top:1px solid #334155; padding-top:8px;"></div>
                </div>

                <div id="boardContent" class="board-content"></div>
                <canvas id="drawCanvas"></canvas>
                <div id="magnetLayer" class="magnet-layer"></div>
            </div>

            <div class="board-shelf">
                <div class="shelf-group">
                    <button type="button" id="drawToggleBtn" class="tool-btn">✏️ Писать: Выкл</button>
                    <button type="button" id="toolPenBtn" class="tool-btn active">🖊️</button>
                    <button type="button" id="toolMarkerBtn" class="tool-btn">🖍️</button>
                    <button type="button" id="toolLineBtn" class="tool-btn">📏</button>
                    <button type="button" id="toolEraserBtn" class="tool-btn">🧽</button>
                </div>
                <div class="shelf-group">
                    <button type="button" class="color-dot active" data-color="#00F5FF" style="background:#00F5FF;color:#00F5FF;"></button>
                    <button type="button" class="color-dot" data-color="#D946EF" style="background:#D946EF;color:#D946EF;"></button>
                    <button type="button" class="color-dot" data-color="#39FF14" style="background:#39FF14;color:#39FF14;"></button>
                    <button type="button" class="color-dot" data-color="#FFE600" style="background:#FFE600;color:#FFE600;"></button>
                    <button type="button" class="color-dot" data-color="#1E3A8A" style="background:#1E3A8A;color:#1E3A8A;"></button>
                    <button type="button" class="color-dot" data-color="#DC2626" style="background:#DC2626;color:#DC2626;"></button>
                </div>
                <div class="shelf-group">
                    <button type="button" id="clearBoardBtn" class="tool-btn">🧹</button>
                    <button type="button" id="openNotebookBtn" class="tool-btn" style="background:#059669; color:#FFF; border-color:#34D399;">🖨️ В тетрадь</button>
                </div>
            </div>
        </div>

        <!-- Правая колонка: Выдвижной чат урока -->
        <div id="chatPanel" class="chat-panel">
            <div class="chat-header">
                <span id="chatHeaderTitle">💬 Чат урока</span>
                <button type="button" id="closeChatBtn" class="chat-close-btn">✕</button>
            </div>
            <div id="chatMessages" class="chat-messages"></div>
            <div id="photoPreviewBar" class="photo-preview-bar">
                <span id="photoPreviewName">📎 Фото прикреплено</span>
                <button type="button" id="removePhotoBtn" style="background:transparent; color:#F87171; padding:2px 6px;">✕</button>
            </div>
            <div class="chat-input-bar">
                <input type="file" id="photoFileInput" accept="image/*" style="display:none;">
                <button type="button" id="attachPhotoBtn" class="tool-btn" style="font-size:14px;">📎</button>
                <input type="text" id="textInput" placeholder="Напиши сообщение...">
                <button id="sendTextBtn" type="button">➤</button>
            </div>
        </div>
    </div>

    <div id="notebookModal" class="notebook-modal">
        <div class="notebook-actions">
            <button type="button" id="printSheetBtn" style="background:#059669; padding:9px 16px;">🖨️ Печать в тетрадь</button>
            <button type="button" id="closeNotebookBtn" style="background:#334155; padding:9px 14px;">✕ Закрыть</button>
        </div>
        <div id="notebookSheet" class="notebook-sheet">
            <div id="notebookDate" class="notebook-date"></div>
            <div id="notebookBody" class="notebook-body"></div>
            <img id="notebookSketch" class="notebook-sketch" style="display:none;" alt="">
        </div>
    </div>

    <script>
        (function () {
            var WORKER_URL = "/api/chat";
            var TTS_URL = "/api/tts";

            var SUBJECTS_LIST = [
                { id: "free", hero: "", skill: false, ru: "🌟 Свободная тема", en: "🌟 Free Topic" },
                { id: "math", hero: "astra", skill: false, ru: "📐 Математика", en: "📐 Mathematics" },
                { id: "phys", hero: "astra", skill: false, ru: "⚛️ Физика", en: "⚛️ Physics" },
                { id: "astro", hero: "astra", skill: false, ru: "🔭 Астрономия", en: "🔭 Astronomy" },
                { id: "lang", hero: "kai", skill: false, ru: "📖 Русский и Литература", en: "📖 Literature & Reading" },
                { id: "bio", hero: "nova", skill: false, ru: "🧬 Биология и Химия", en: "🧬 Biology & Chemistry" },
                { id: "geo", hero: "nova", skill: false, ru: "🌍 География", en: "🌍 Geography" },
                { id: "it", hero: "zet", skill: false, ru: "💻 Информатика", en: "💻 Computer Science" },
                { id: "hist", hero: "zet", skill: false, ru: "🏛️ История и Общество", en: "🏛️ History & Civics" },
                { id: "cook", hero: "nova", skill: true, ru: "🍳 Кулинария", en: "🍳 Age-Safe Cooking" },
                { id: "hyg", hero: "nova", skill: true, ru: "🧼 Гигиена и порядок", en: "🧼 Hygiene & Tidiness" },
                { id: "obzh", hero: "leo", skill: true, ru: "🚑 ОБЖ и первая помощь", en: "🚑 Safety & First Aid" },
                { id: "fix", hero: "leo", skill: true, ru: "🛠️ Мелкий ремонт", en: "🛠️ Basic Home Repair" }
            ];

            var I18N = {
                ru: {
                    brand: "⚡ ХРАНИТЕЛИ ЗНАНИЙ", wTitle: "Хранители Знаний",
                    wSub: "Укажи имя, дату рождения и класс — наставник подстроится под твою школьную программу и запомнит прогресс!",
                    namePh: "Твоё имя", bdayPh: "ДД.ММ", startBtn: "🚀 Начать занятие",
                    profBtn: "👤 Профиль", bell: "Переменка!", streakSuffix: " дн.",
                    modes: { school: "📚 Школьный урок", homework: "📝 Разбор ДЗ", ege: "🎯 ОГЭ / ЕГЭ", speaking: "🇬🇧 English Speaking", recess: "☕ Переменка" },
                    grades: ["1 класс","2 класс","3 класс","4 класс","5 класс","6 класс","7 класс","8 класс","9 класс","10 класс","11 класс"],
                    feynman: "🎓 Проверь меня!", similar: "🔄 Похожий пример", great: "🤩 Понятно", unclear: "😕 Проще",
                    talkStart: "🎙️ Голос", talkStop: "⏹️ Стоп",
                    whiteBoard: "⬜ Белая", neonBoard: "🌌 Неон", grid: "# Клетка", check: "🔍 Проверить",
                    drawOff: "✏️ Писать: Выкл", drawOn: "✏️ Писать: Вкл", printBtn: "🖨️ В тетрадь",
                    chatTitle: "💬 Чат урока", inputPh: "Напиши ответ или вопрос...",
                    soul: "💬 По душам", chess: "♟️ Шахматы", stretch: "🤸 Разминка", backLesson: "📚 К уроку",
                    bdayHeading: "🎉 С Днём Рождения!", bdayThanks: "🥳 Спасибо, друзья!",
                    profTitle: "👤 Профиль ученика и дневник", save: "💾 Сохранить", replayBday: "🎂 Открытка ДР",
                    printSheet: "🖨️ Печать в тетрадь", close: "✕ Закрыть",
                    chessModes: { teacher: "🧑‍🏫 С наставником", bot: "🤖 С компьютером", online: "🌍 Онлайн с учеником" },
                    goodGame: "👍 Отличная игра", badPlayer: "👎 Плохой соперник"
                },
                en: {
                    brand: "⚡ KNOWLEDGE KEEPERS", wTitle: "Knowledge Keepers",
                    wSub: "Enter your name, birthday, and grade — your mentor will tailor lessons to your school level and remember your progress!",
                    namePh: "Your name", bdayPh: "DD.MM", startBtn: "🚀 Start Lesson",
                    profBtn: "👤 Profile", bell: "Recess!", streakSuffix: " d.",
                    modes: { school: "📚 School Lesson", homework: "📝 Homework Help", ege: "🎯 Exam Prep (SAT/ACT)", speaking: "🇷🇺 Russian Speaking", recess: "☕ Recess" },
                    grades: ["Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7","Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"],
                    feynman: "🎓 Quiz Me!", similar: "🔄 Similar Example", great: "🤩 Got It", unclear: "😕 Simpler",
                    talkStart: "🎙️ Voice", talkStop: "⏹️ Stop",
                    whiteBoard: "⬜ Whiteboard", neonBoard: "🌌 Neon", grid: "# Grid", check: "🔍 Check Board",
                    drawOff: "✏️ Draw: Off", drawOn: "✏️ Draw: On", printBtn: "🖨️ Notebook",
                    chatTitle: "💬 Lesson Chat", inputPh: "Type your answer or question...",
                    soul: "💬 Friendly Chat", chess: "♟️ Chess", stretch: "🤸 Stretch", backLesson: "📚 Back to Class",
                    bdayHeading: "🎉 Happy Birthday!", bdayThanks: "🥳 Thank you, friends!",
                    profTitle: "👤 Student Profile & Diary", save: "💾 Save", replayBday: "🎂 Birthday Card",
                    printSheet: "🖨️ Print Notebook", close: "✕ Close",
                    chessModes: { teacher: "🧑‍🏫 With Mentor", bot: "🤖 vs Computer", online: "🌍 Online Student" },
                    goodGame: "👍 Great Game", badPlayer: "👎 Bad Opponent"
                }
            };
            function getMoralCore(lang) {
                if (lang === "en") {
                    return "\nStrict Teaching & Board Rules:\n" +
                        "1. You are a warm, encouraging older friend and mentor. Help the student truly understand the topic without giving away raw answers to copy.\n" +
                        "2. STRICT SEPARATION:\n" +
                        "   - Normal conversational text (questions, praise, hints) goes ONLY to Chat and Voice.\n" +
                        "   - Write examples, rules, formulas, and solution steps onto the board using [ДОСКА: text for board].\n" +
                        "   - Clear the board before a new problem with [СТЕРЕТЬ_ДОСКУ].\n" +
                        "   - Draw shapes with [РИСУНОК: triangle | rectangle | circle | axes | arrow].\n" +
                        "   - Attach topic-relevant magnets only: [ФОРМУЛА: a² + b² = c² | Pythagorean Theorem] or [КАРТИНКА: Isaac Newton | Isaac Newton].\n" +
                        "3. Save lesson progress at the end with [ПАМЯТЬ: current topic | next topic | ДЗ_ДА or ДЗ_НЕТ]. Reply in English (unless mode is Russian Speaking).";
                }
                return "\nПравила общения и разграничения ЧАТА и ДОСКИ:\n" +
                    "1. Ты тёплый старший друг и наставник. Помогай ученику понять материал и улучшить оценки, не давая просто списывать.\n" +
                    "2. СТРОГОЕ РАЗДЕЛЕНИЕ:\n" +
                    "   - Обычный разговор (вопросы, похвала, подсказки) идёт ТОЛЬКО в чат и озвучивается голосом.\n" +
                    "   - Примеры, правила и шаги решения записывай на доску тегом [ДОСКА: текст для доски].\n" +
                    "   - Очистить доску перед новой задачей: [СТЕРЕТЬ_ДОСКУ]. Нарисовать фигуру: [РИСУНОК: треугольник | прямоугольник | круг | оси | стрелка].\n" +
                    "   - Магниты строго по теме: [ФОРМУЛА: a² + b² = c² | Теорема Пифагора] или [КАРТИНКА: А.С. Пушкин | А.С. Пушкин].\n" +
                    "3. В конце ответа сохраняй прогресс: [ПАМЯТЬ: текущая тема | следующая тема | ДЗ_ДА или ДЗ_НЕТ]. Отвечай на русском (кроме режима English Speaking).";
            }

            var heroes = {
                astra: {
                    ru: { name: "Астра — Точные науки", sub: "Математика • Физика • Астрономия", ready: "Готова к уроку", greet: "Привет! Я Астра. Рада тебя видеть! Какую тему разберём сегодня?", wish: "С Днём Рождения! Желаю, чтобы любая задача в жизни решалась легко и красиво!" },
                    en: { name: "Astra — Exact Sciences", sub: "Math • Physics • Astronomy", ready: "Ready for class", greet: "Hi! I'm Astra. So glad you're here! What topic shall we explore today?", wish: "Happy Birthday! Wishing you clear solutions to every puzzle in life and endless curiosity!" },
                    video: "astra.mp4", image: "astra.png", voice: "Aoede",
                    persona: "You are Astra, a kind 22-year-old mentor in Mathematics, Physics, and Astronomy."
                },
                kai: {
                    ru: { name: "Кай — Языки и литература", sub: "Русский • Литература • English", ready: "На связи и слушает", greet: "Привет! Я Кай. Здорово, что заглянул! С каким заданием поработаем?", wish: "С Днём Рождения, друг! Пусть в жизни будет больше ярких историй и вдохновения!" },
                    en: { name: "Kai — Languages & Literature", sub: "Literature • Reading • Russian", ready: "Listening attentively", greet: "Hey! I'm Kai. Great to see you! What story or language skill are we working on today?", wish: "Happy Birthday, friend! May your life be filled with inspiring stories and great conversations!" },
                    video: "kai.mp4", image: "kai.png", voice: "Puck",
                    persona: "You are Kai, a friendly 24-year-old mentor in Literature, Reading, Writing, and Languages."
                },
                nova: {
                    ru: { name: "Нова — Природа и быт", sub: "Биология • Химия • География • Кулинария", ready: "С интересом ждёт", greet: "Добро пожаловать! Я Нова. Что интересного изучим сегодня?", wish: "С Днём Рождения! Пусть любопытство всегда ведёт тебя к удивительным открытиям!" },
                    en: { name: "Nova — Nature & Life Skills", sub: "Biology • Chemistry • Geography • Cooking", ready: "Curious & ready", greet: "Welcome! I'm Nova. What fascinating part of nature or life skills shall we explore today?", wish: "Happy Birthday! May your curiosity always guide you to wonderful discoveries!" },
                    video: "nova.mp4", image: "nova.png", voice: "Kore",
                    persona: "You are Nova, a 21-year-old explorer and mentor in Biology, Chemistry, Geography, Cooking, and Hygiene."
                },
                zet: {
                    ru: { name: "Зет — IT, История и ОГЭ/ЕГЭ", sub: "Информатика • История • Обществознание", ready: "Готов помочь", greet: "Приветствую! Я Зет. Назови тему или задачу — разложим всё по полочкам!", wish: "С Днём Рождения! Желаю уверенности в своих силах и больших побед!" },
                    en: { name: "Zet — CS, History & Exam Prep", sub: "Computer Science • History • Civics", ready: "Ready to help", greet: "Greetings! I'm Zet. Share your topic or problem — let's break it down step by step!", wish: "Happy Birthday! Wishing you rock-solid confidence and big victories ahead!" },
                    video: "zet.mp4", image: "zet.png", voice: "Charon",
                    persona: "You are Zet, a calm 23-year-old mentor in Computer Science, History, Civics, and Exam Prep."
                },
                leo: {
                    ru: { name: "Лео — Школа жизни и ОБЖ", sub: "ОБЖ • Первая помощь • Бытовой ремонт", ready: "Надёжно на связи", greet: "Привет! Я Лео. Научу тебя полезным навыкам для жизни и безопасности. С чего начнём?", wish: "С Днём Рождения! Крепкого здоровья, смекалки и золотых рук!" },
                    en: { name: "Leo — Life Skills & Safety", sub: "Safety • First Aid • Home Repair", ready: "Standing by", greet: "Hi! I'm Leo. I'll teach you practical life skills, first aid, and safe DIY repairs. Where shall we start?", wish: "Happy Birthday! Wishing you great health, sharp wits, and capable hands!" },
                    video: "", image: "leo.png", voice: "Orus",
                    persona: "You are Leo, a 26-year-old practical mentor in Safety, First Aid, and Basic Home Repair."
                }
            };
            var OUTFIT_COLORS = ["#38BDF8", "#34D399", "#F472B6", "#FBBF24", "#A78BFA", "#FB7185", "#2DD4BF"];
            var currentLang = "ru", currentHero = "astra", currentSubjectId = "free", activeRecessTab = "soul";
            var isWhiteBoard = false, drawEnabled = false, drawTool = "pen", drawColor = "#00F5FF";
            var isDrawing = false, lineStart = null, lineSnapshot = null, pendingPhotoBase64 = null;
            var currentAudio = null, lipAnimFrame = null, unreadCount = 0, speechRate = 1.0;
            var isConversationActive = false, silenceCount = 0, idleRockTimer = null, isSending = false;
            var sessionStarted = false, LESSON_SECONDS = 45 * 60, secLeft = LESSON_SECONDS, bellRung = false;

            var workspace = document.getElementById("workspace"), boardStage = document.getElementById("boardStage");
            var boardContent = document.getElementById("boardContent"), magnetLayer = document.getElementById("magnetLayer");
            var drawCanvas = document.getElementById("drawCanvas"), dCtx = drawCanvas.getContext("2d", { willReadFrequently: true });
            var chatMessages = document.getElementById("chatMessages"), unreadDot = document.getElementById("unreadDot");
            var avatarContainer = document.getElementById("avatarContainer"), avatarStage = document.getElementById("avatarStage");
            var heroVideo = document.getElementById("heroVideo"), heroImg = document.getElementById("heroImg"), heroCanvas = document.getElementById("heroCanvas");
            var lipOverlay = document.getElementById("lipOverlay"), statusBadge = document.getElementById("statusBadge");
            var propBadge = document.getElementById("propBadge"), talkToggleBtn = document.getElementById("talkToggleBtn");

            function getTodayKey() {
                var d = new Date();
                return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
            }
            var activeDayKey = getTodayKey();
            var perHeroChats = { astra: [], kai: [], nova: [], zet: [], leo: [] };

            function loadDailyChats() {
                var raw = JSON.parse(localStorage.getItem("hz_daily_chats") || "null");
                if (raw && raw.day === getTodayKey() && raw.chats) {
                    perHeroChats = raw.chats;
                } else {
                    perHeroChats = { astra: [], kai: [], nova: [], zet: [], leo: [] };
                    localStorage.setItem("hz_daily_chats", JSON.stringify({ day: getTodayKey(), chats: perHeroChats }));
                }
            }
            function saveDailyChats() {
                localStorage.setItem("hz_daily_chats", JSON.stringify({ day: activeDayKey, chats: perHeroChats }));
            }
            loadDailyChats();

            function updateStreak() {
                var today = getTodayKey();
                var st = JSON.parse(localStorage.getItem("hz_streak") || '{"count":0,"lastDay":""}');
                if (st.lastDay !== today) {
                    var yest = new Date(Date.now() - 86400000);
                    var yKey = yest.getFullYear() + "-" + String(yest.getMonth() + 1).padStart(2, "0") + "-" + String(yest.getDate()).padStart(2, "0");
                    st.count = (st.lastDay === yKey) ? st.count + 1 : 1;
                    st.lastDay = today;
                    localStorage.setItem("hz_streak", JSON.stringify(st));
                }
                document.getElementById("streakBadge").innerText = "🔥 " + st.count + I18N[currentLang].streakSuffix;
            }

            function getLessonMemory(heroKey) {
                var all = JSON.parse(localStorage.getItem("hz_memory") || "{}");
                return all[heroKey] || null;
            }
            function saveLessonMemory(heroKey, lastTopic, nextTopic, didHomework) {
                var all = JSON.parse(localStorage.getItem("hz_memory") || "{}");
                all[heroKey] = { lastTopic: lastTopic, nextTopic: nextTopic, didHomework: didHomework, date: new Date().toLocaleDateString(currentLang === "en" ? "en-US" : "ru-RU") };
                localStorage.setItem("hz_memory", JSON.stringify(all));
            }
            function buildWelcomeGreeting(heroKey) {
                var prof = JSON.parse(localStorage.getItem("hz_profile") || "{}");
                var mem = getLessonMemory(heroKey);
                if (!mem) return heroes[heroKey][currentLang].greet;
                var nm = prof.name || (currentLang === "en" ? "friend" : "друг");
                if (currentLang === "en") {
                    var msgEn = "Welcome back, " + nm + "! Last time (" + mem.date + ") we covered \"" + mem.lastTopic + "\". ";
                    if (mem.didHomework) msgEn += "How did your homework go at school — what grade did you get? ";
                    if (mem.nextTopic && mem.nextTopic !== "none") msgEn += "Shall we move on to \"" + mem.nextTopic + "\" today?";
                    return msgEn;
                }
                var msgRu = "С возвращением, " + nm + "! В прошлый раз (" + mem.date + ") мы разбирали тему «" + mem.lastTopic + "». ";
                if (mem.didHomework) msgRu += "Кстати, мы тогда делали ДЗ — как его проверили в школе, какую оценку поставили? ";
                if (mem.nextTopic && mem.nextTopic !== "нет") msgRu += "Предлагаю сегодня двинуться дальше и разобрать тему «" + mem.nextTopic + "». Начнём?";
                return msgRu;
            }

            function renderActiveHeroChat() {
                chatMessages.innerHTML = "";
                var list = perHeroChats[currentHero] || [];
                list.forEach(function (m) {
                    var div = document.createElement("div");
                    div.className = "msg-bubble " + (m.role === "assistant" ? "msg-teacher" : "msg-student");
                    if (m.image) {
                        var img = document.createElement("img");
                        img.src = m.image; img.className = "msg-photo";
                        div.appendChild(img);
                    }
                    if (m.content) {
                        var span = document.createElement("div");
                        span.innerText = m.content;
                        div.appendChild(span);
                    }
                    chatMessages.appendChild(div);
                });
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }

            function pushChatMessage(heroKey, role, text, photoDataUrl) {
                if (!text && !photoDataUrl) return;
                if (!perHeroChats[heroKey]) perHeroChats[heroKey] = [];
                perHeroChats[heroKey].push({ role: role, content: text || "", image: photoDataUrl || null });
                if (perHeroChats[heroKey].length > 30) perHeroChats[heroKey] = perHeroChats[heroKey].slice(-30);
                saveDailyChats();
                if (heroKey === currentHero) {
                    renderActiveHeroChat();
                    if (role === "assistant" && workspace.classList.contains("chat-hidden")) {
                        unreadCount++;
                        unreadDot.innerText = unreadCount;
                        unreadDot.classList.add("active");
                    }
                }
            }

            function toggleChatPanel() {
                var willHide = !workspace.classList.contains("chat-hidden");
                workspace.classList.toggle("chat-hidden", willHide);
                if (!willHide) { unreadCount = 0; unreadDot.classList.remove("active"); renderActiveHeroChat(); }
                setTimeout(resizeDrawCanvas, 60);
            }
            document.getElementById("toggleChatBtn").onclick = toggleChatPanel;
            document.getElementById("closeChatBtn").onclick = toggleChatPanel;

            function compressImageFile(file, callback) {
                var reader = new FileReader();
                reader.onload = function (ev) {
                    var img = new Image();
                    img.onload = function () {
                        var maxSide = 1024, w = img.width, h = img.height;
                        if (w > maxSide || h > maxSide) {
                            if (w > h) { h = Math.round(h * maxSide / w); w = maxSide; }
                            else { w = Math.round(w * maxSide / h); h = maxSide; }
                        }
                        var c = document.createElement("canvas"); c.width = w; c.height = h;
                        c.getContext("2d").drawImage(img, 0, 0, w, h);
                        callback(c.toDataURL("image/jpeg", 0.85));
                    };
                    img.src = ev.target.result;
                };
                reader.readAsDataURL(file);
            }

            var photoFileInput = document.getElementById("photoFileInput");
            document.getElementById("attachPhotoBtn").onclick = function () { photoFileInput.click(); };
            photoFileInput.onchange = function () {
                var file = this.files && this.files[0];
                if (!file) return;
                compressImageFile(file, function (base64) {
                    pendingPhotoBase64 = base64;
                    document.getElementById("photoPreviewName").innerText = "📎 " + (file.name || "Photo");
                    document.getElementById("photoPreviewBar").classList.add("active");
                });
                this.value = "";
            };
            document.getElementById("removePhotoBtn").onclick = function () {
                pendingPhotoBase64 = null;
                document.getElementById("photoPreviewBar").classList.remove("active");
            };
            function playSchoolBellSound() {
                try {
                    var AudioCtx = window.AudioContext || window.webkitAudioContext;
                    var ctx = new AudioCtx();
                    [880, 1108.73, 1318.51, 1760].forEach(function (freq, idx) {
                        var osc = ctx.createOscillator(), gain = ctx.createGain();
                        osc.type = "sine"; osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.22);
                        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.22);
                        gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + idx * 0.22 + 0.05);
                        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.22 + 1.4);
                        osc.connect(gain); gain.connect(ctx.destination);
                        osc.start(ctx.currentTime + idx * 0.22); osc.stop(ctx.currentTime + idx * 0.22 + 1.45);
                    });
                } catch (e) {}
            }

            setInterval(function () {
                var now = new Date(), today = getTodayKey();
                if ((now.getHours() === 23 && now.getMinutes() === 59) || today !== activeDayKey) {
                    activeDayKey = today;
                    perHeroChats = { astra: [], kai: [], nova: [], zet: [], leo: [] };
                    saveDailyChats();
                    renderActiveHeroChat();
                }
                if (!sessionStarted || document.getElementById("modeSelect").value === "recess") return;
                if (secLeft > 0) {
                    secLeft--;
                    var m = String(Math.floor(secLeft / 60)).padStart(2, "0");
                    var s = String(secLeft % 60).padStart(2, "0");
                    document.getElementById("timerText").innerText = m + ":" + s;
                    document.getElementById("timerRing").style.setProperty("--prog", Math.round((secLeft / LESSON_SECONDS) * 100) + "%");
                    if (secLeft === 0 && !bellRung) {
                        bellRung = true;
                        document.getElementById("lessonTimerBox").style.display = "none";
                        document.getElementById("bellAlert").classList.add("active");
                        playSchoolBellSound();
                        var restMsg = currentLang === "en"
                            ? "🔔 The school bell just rang — 45 minutes are up! You did great. Let's take a recess and rest!"
                            : "🔔 Прозвенел звонок — 45 минут пролетели! Ты отлично поработал. Давай сделаем переменку и отдохнём!";
                        pushChatMessage(currentHero, "assistant", restMsg);
                        speakText(restMsg);
                    }
                }
            }, 1000);

            document.getElementById("bellAlert").onclick = function () {
                document.getElementById("modeSelect").value = "recess";
                document.getElementById("modeSelect").onchange();
            };

            function resizeDrawCanvas() {
                var imgData = drawCanvas.width ? dCtx.getImageData(0, 0, drawCanvas.width, drawCanvas.height) : null;
                drawCanvas.width = boardStage.clientWidth || 780;
                drawCanvas.height = boardStage.clientHeight || 500;
                if (imgData) dCtx.putImageData(imgData, 0, 0);
            }
            window.addEventListener("resize", resizeDrawCanvas);

            function clearBoardVisuals() {
                dCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
                magnetLayer.innerHTML = "";
                boardContent.innerText = "";
            }
            document.getElementById("clearBoardBtn").onclick = clearBoardVisuals;

            document.getElementById("boardThemeBtn").onclick = function () {
                isWhiteBoard = !isWhiteBoard;
                boardStage.classList.toggle("white-school", isWhiteBoard);
                this.innerText = isWhiteBoard ? I18N[currentLang].neonBoard : I18N[currentLang].whiteBoard;
                drawColor = isWhiteBoard ? "#1E3A8A" : "#00F5FF";
                document.querySelectorAll(".color-dot").forEach(function (d) { d.classList.toggle("active", d.dataset.color === drawColor); });
            };

            document.getElementById("gridToggleBtn").onclick = function () {
                boardStage.classList.toggle("grid-active");
                this.classList.toggle("active");
            };

            document.getElementById("drawToggleBtn").onclick = function () {
                drawEnabled = !drawEnabled;
                boardStage.classList.toggle("draw-active", drawEnabled);
                this.classList.toggle("active", drawEnabled);
                this.innerText = drawEnabled ? I18N[currentLang].drawOn : I18N[currentLang].drawOff;
            };

            function setActiveTool(toolName, btnId) {
                drawTool = toolName;
                ["toolPenBtn", "toolMarkerBtn", "toolLineBtn", "toolEraserBtn"].forEach(function (id) {
                    document.getElementById(id).classList.toggle("active", id === btnId);
                });
            }
            document.getElementById("toolPenBtn").onclick = function () { setActiveTool("pen", "toolPenBtn"); };
            document.getElementById("toolMarkerBtn").onclick = function () { setActiveTool("marker", "toolMarkerBtn"); };
            document.getElementById("toolLineBtn").onclick = function () { setActiveTool("line", "toolLineBtn"); };
            document.getElementById("toolEraserBtn").onclick = function () { setActiveTool("eraser", "toolEraserBtn"); };

            document.querySelectorAll(".color-dot").forEach(function (dot) {
                dot.onclick = function () {
                    drawColor = this.dataset.color;
                    if (drawTool === "eraser") setActiveTool("pen", "toolPenBtn");
                    document.querySelectorAll(".color-dot").forEach(function (d) { d.classList.remove("active"); });
                    this.classList.add("active");
                };
            });

            function applyStrokeStyle() {
                dCtx.lineCap = "round"; dCtx.lineJoin = "round";
                if (drawTool === "eraser") {
                    dCtx.globalCompositeOperation = "destination-out";
                    dCtx.lineWidth = 22; dCtx.shadowBlur = 0; dCtx.globalAlpha = 1;
                    return;
                }
                dCtx.globalCompositeOperation = "source-over";
                dCtx.strokeStyle = drawColor;
                dCtx.shadowColor = isWhiteBoard ? "transparent" : drawColor;
                dCtx.shadowBlur = isWhiteBoard ? 0 : (drawTool === "marker" ? 4 : 2);
                dCtx.lineWidth = drawTool === "marker" ? 4.5 : 2.3;
                dCtx.globalAlpha = drawTool === "marker" ? 0.55 : 0.98;
            }

            function getCanvasPos(e) {
                var rect = drawCanvas.getBoundingClientRect(), t = e.touches ? e.touches[0] : e;
                return { x: t.clientX - rect.left, y: t.clientY - rect.top };
            }
            drawCanvas.addEventListener("pointerdown", function (e) {
                if (!drawEnabled) return;
                isDrawing = true; var p = getCanvasPos(e); applyStrokeStyle();
                if (drawTool === "line") { lineStart = p; lineSnapshot = dCtx.getImageData(0, 0, drawCanvas.width, drawCanvas.height); }
                else { dCtx.beginPath(); dCtx.moveTo(p.x, p.y); }
            });
            drawCanvas.addEventListener("pointermove", function (e) {
                if (!isDrawing || !drawEnabled) return;
                var p = getCanvasPos(e); applyStrokeStyle();
                if (drawTool === "line" && lineStart && lineSnapshot) {
                    dCtx.putImageData(lineSnapshot, 0, 0); dCtx.beginPath(); dCtx.moveTo(lineStart.x, lineStart.y); dCtx.lineTo(p.x, p.y); dCtx.stroke();
                } else { dCtx.lineTo(p.x, p.y); dCtx.stroke(); }
            });
            window.addEventListener("pointerup", function () {
                isDrawing = false; lineStart = null; lineSnapshot = null;
                dCtx.globalCompositeOperation = "source-over"; dCtx.shadowBlur = 0;
            });

            function getHighContrastBoardSnapshot() {
                var tmp = document.createElement("canvas");
                tmp.width = drawCanvas.width || 780;
                tmp.height = drawCanvas.height || 500;
                var tCtx = tmp.getContext("2d");
                tCtx.fillStyle = "#FFFFFF";
                tCtx.fillRect(0, 0, tmp.width, tmp.height);
                if (boardContent.innerText.trim()) {
                    tCtx.fillStyle = "#1E3A8A";
                    tCtx.font = "18px Segoe UI, sans-serif";
                    boardContent.innerText.split("\n").forEach(function (line, i) {
                        tCtx.fillText(line, 20, 35 + i * 24);
                    });
                }
                tCtx.drawImage(drawCanvas, 0, 0);
                return tmp.toDataURL("image/png");
            }

            function teacherDrawShape(shapeName) {
                var w = drawCanvas.width, h = drawCanvas.height, cx = w * 0.65, cy = h * 0.52;
                dCtx.save();
                dCtx.globalCompositeOperation = "source-over";
                dCtx.strokeStyle = isWhiteBoard ? "#DC2626" : "#38BDF8";
                dCtx.lineWidth = 2.2; dCtx.beginPath();
                var s = shapeName.toLowerCase();
                if (s.indexOf("треугольник") !== -1 || s.indexOf("triangle") !== -1) {
                    dCtx.moveTo(cx, cy - 65); dCtx.lineTo(cx - 75, cy + 55); dCtx.lineTo(cx + 75, cy + 55); dCtx.closePath();
                } else if (s.indexOf("прямоугольник") !== -1 || s.indexOf("rectangle") !== -1) {
                    dCtx.rect(cx - 80, cy - 50, 160, 100);
                } else if (s.indexOf("круг") !== -1 || s.indexOf("circle") !== -1) {
                    dCtx.arc(cx, cy, 60, 0, Math.PI * 2);
                } else if (s.indexOf("оси") !== -1 || s.indexOf("axes") !== -1) {
                    dCtx.moveTo(cx - 90, cy); dCtx.lineTo(cx + 90, cy);
                    dCtx.moveTo(cx, cy + 80); dCtx.lineTo(cx, cy - 80);
                } else {
                    dCtx.moveTo(cx - 80, cy); dCtx.lineTo(cx + 80, cy);
                    dCtx.lineTo(cx + 68, cy - 10); dCtx.moveTo(cx + 80, cy); dCtx.lineTo(cx + 68, cy + 10);
                }
                dCtx.stroke();
                dCtx.restore();
            }

            function attachDraggableMagnet(card) {
                card.style.left = Math.max(20, (boardStage.clientWidth - 240)) + "px";
                card.style.top = (50 + magnetLayer.children.length * 42) + "px";
                var drag = false, ox = 0, oy = 0;
                card.addEventListener("pointerdown", function (e) { drag = true; ox = e.clientX - card.offsetLeft; oy = e.clientY - card.offsetTop; e.stopPropagation(); });
                window.addEventListener("pointermove", function (e) { if (drag) { card.style.left = (e.clientX - ox) + "px"; card.style.top = (e.clientY - oy) + "px"; } });
                window.addEventListener("pointerup", function () { drag = false; });
                magnetLayer.appendChild(card);
            }

            function spawnFormulaMagnet(formula, caption) {
                var card = document.createElement("div"); card.className = "magnet-card";
                var pin = document.createElement("div"); pin.className = "magnet-pin";
                var fEl = document.createElement("div"); fEl.className = "magnet-formula"; fEl.innerText = formula;
                var cEl = document.createElement("div"); cEl.className = "magnet-caption"; cEl.innerText = caption;
                card.appendChild(pin); card.appendChild(fEl); card.appendChild(cEl);
                attachDraggableMagnet(card);
            }

            async function spawnWikiImageMagnet(query, caption) {
                try {
                    var langSub = currentLang === "en" ? "en" : "ru";
                    var url = "https://" + langSub + ".wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=" + encodeURIComponent(query) + "&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=320";
                    var res = await fetch(url), data = await res.json();
                    var pages = data && data.query && data.query.pages;
                    if (!pages) return;
                    var thumb = pages[Object.keys(pages)[0]] && pages[Object.keys(pages)[0]].thumbnail && pages[Object.keys(pages)[0]].thumbnail.source;
                    if (!thumb) return;
                    var card = document.createElement("div"); card.className = "magnet-card";
                    var pin = document.createElement("div"); pin.className = "magnet-pin";
                    var img = document.createElement("img"); img.className = "magnet-img"; img.src = thumb;
                    var cEl = document.createElement("div"); cEl.className = "magnet-caption"; cEl.innerText = caption;
                    card.appendChild(pin); card.appendChild(img); card.appendChild(cEl);
                    attachDraggableMagnet(card);
                } catch (e) {}
            }

            document.getElementById("openNotebookBtn").onclick = function () {
                var d = new Date();
                var subjObj = SUBJECTS_LIST.find(function (s) { return s.id === currentSubjectId; }) || SUBJECTS_LIST[0];
                var dateLine = currentLang === "en"
                    ? d.toLocaleDateString("en-US", { month: "long", day: "numeric" }) + "\nClasswork • " + subjObj.en
                    : d.toLocaleDateString("ru-RU", { day: "numeric", month: "long" }) + ".\nКлассная работа.\n" + subjObj.ru;
                document.getElementById("notebookDate").innerText = dateLine;
                document.getElementById("notebookBody").innerText = boardContent.innerText || "";
                var sketchImg = document.getElementById("notebookSketch");
                sketchImg.src = drawCanvas.toDataURL("image/png");
                sketchImg.style.display = "block";
                document.getElementById("notebookModal").classList.add("active");
            };
            document.getElementById("closeNotebookBtn").onclick = function () { document.getElementById("notebookModal").classList.remove("active"); };
            document.getElementById("printSheetBtn").onclick = function () { window.print(); };

            document.getElementById("checkBoardBtn").onclick = function () {
                var snap = getHighContrastBoardSnapshot();
                var label = currentLang === "en" ? "🔍 Please check my work on the board!" : "🔍 Проверь моё решение на доске!";
                pushChatMessage(currentHero, "user", label);
                sendMessage("Student asks to check the handwritten work on the board image. Read the handwriting carefully, praise what is right, and explain any mistake clearly.", false, snap);
            };

            document.getElementById("feynmanBtn").onclick = function () {
                var label = currentLang === "en" ? "🎓 Quiz me! I'll explain the topic in my own words." : "🎓 Проверь меня! Я объясню тему своими словами.";
                pushChatMessage(currentHero, "user", label);
                sendMessage("The student wants to explain the current topic in their own words (Feynman technique). Ask them to explain it and then evaluate their understanding warmly.", false);
            };

            document.getElementById("similarBtn").onclick = function () {
                var label = currentLang === "en" ? "🔄 Show a similar example on the board" : "🔄 Покажи похожий пример на доске";
                pushChatMessage(currentHero, "user", label);
                sendMessage("Show a similar example with different numbers on the board using [ДОСКА: ...] so the student understands the method, then invite them to solve their own problem.", false);
            };

            function processTeacherReply(heroKey, rawReply) {
                var text = rawReply;
                if (text.indexOf("[СТЕРЕТЬ_ДОСКУ]") !== -1) {
                    clearBoardVisuals();
                    text = text.replace(/\[СТЕРЕТЬ_ДОСКУ\]/g, "");
                }
                var memMatch = /\[ПАМЯТЬ:\s*([^|\]]+)\|\s*([^|\]]+)\|\s*([^\]]+)\]/.exec(text);
                if (memMatch) {
                    saveLessonMemory(heroKey, memMatch[1].trim(), memMatch[2].trim(), memMatch[3].trim().toUpperCase() === "ДЗ_ДА");
                    text = text.replace(memMatch[0], "");
                }
                var boardRegex = /\[ДОСКА:\s*([^\]]+)\]/g, bm, boardAdditions = [];
                while ((bm = boardRegex.exec(text)) !== null) boardAdditions.push(bm[1].trim());
                text = text.replace(boardRegex, "");
                if (boardAdditions.length > 0 && heroKey === currentHero) {
                    var prev = boardContent.innerText.trim();
                    boardContent.innerText = (prev ? prev + "\n\n" : "") + boardAdditions.join("\n");
                }
                var drawRegex = /\[РИСУНОК:\s*([^\]]+)\]/g, dm;
                while ((dm = drawRegex.exec(text)) !== null) { if (heroKey === currentHero) teacherDrawShape(dm[1].trim()); }
                text = text.replace(drawRegex, "");

                var formulaRegex = /\[ФОРМУЛА:\s*([^|\]]+)\|\s*([^\]]+)\]/g, fm;
                while ((fm = formulaRegex.exec(text)) !== null) { if (heroKey === currentHero) spawnFormulaMagnet(fm[1].trim(), fm[2].trim()); }
                text = text.replace(formulaRegex, "");

                var imgRegex = /\[КАРТИНКА:\s*([^|\]]+)\|\s*([^\]]+)\]/g, im;
                while ((im = imgRegex.exec(text)) !== null) { if (heroKey === currentHero) spawnWikiImageMagnet(im[1].trim(), im[2].trim()); }
                text = text.replace(imgRegex, "");

                var chatReply = text.trim();
                if (chatReply) {
                    pushChatMessage(heroKey, "assistant", chatReply);
                    if (heroKey === currentHero) speakText(chatReply);
                } else if (heroKey === currentHero) {
                    onTeacherFinishSpeaking();
                }
            }

            async function sendMessage(userText, isNewTopic, imageBase64) {
                if (isSending || (!userText.trim() && !imageBase64)) return;
                isSending = true; silenceCount = 0;
                var targetHero = currentHero;
                if (isNewTopic) clearBoardVisuals();

                var h = heroes[targetHero], cond = getDailyHeroCondition(targetHero);
                var mode = document.getElementById("modeSelect").value;
                var prof = JSON.parse(localStorage.getItem("hz_profile") || "{}");
                var mem = getLessonMemory(targetHero);
                var subjObj = SUBJECTS_LIST.find(function (s) { return s.id === currentSubjectId; }) || SUBJECTS_LIST[0];
                var profHint = "\nStudent info: Name=" + (prof.name || "Student") + ", Grade=" + (prof.grade || "5") + ", UI Language=" + currentLang + ".";
                var memHint = mem ? ("\nPast lesson memory: topic=" + mem.lastTopic + ", next=" + mem.nextTopic + ", didHomework=" + mem.didHomework + ".") : "";

                setAvatarState("thinking", currentLang === "en" ? "Thinking..." : "Думает...");
                var historySlice = (perHeroChats[targetHero] || []).slice(-10);
                var sysPrompt = h.persona + getMoralCore(currentLang) + cond.promptAdd + profHint + memHint + "\nSubject: " + subjObj[currentLang] + ". Mode: " + mode + ".";

                try {
                    var res = await fetch(WORKER_URL, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ systemPrompt: sysPrompt, messages: historySlice, image: imageBase64 || null })
                    });
                    var data = await res.json();
                    var reply = (data && data.reply) ? data.reply : (currentLang === "en" ? "Let's solve this step by step!" : "Давай разберём это по шагам!");
                    processTeacherReply(targetHero, reply);
                } catch (err) {
                    var errText = currentLang === "en" ? "Connection is unstable, please try again in a second!" : "Связь нестабильна, попробуй ещё раз через пару секунд!";
                    pushChatMessage(targetHero, "assistant", errText);
                    onTeacherFinishSpeaking();
                } finally {
                    isSending = false;
                }
            }

            document.getElementById("sendTextBtn").onclick = function () {
                if (isSending) return;
                var inp = document.getElementById("textInput"), val = inp.value.trim();
                if (!val && !pendingPhotoBase64) return;
                var photoToSend = pendingPhotoBase64;
                inp.value = ""; pendingPhotoBase64 = null;
                document.getElementById("photoPreviewBar").classList.remove("active");
                pushChatMessage(currentHero, "user", val || "📎 Photo", photoToSend);
                sendMessage(val || "Help me understand this homework photo.", false, photoToSend);
            };
            document.getElementById("textInput").addEventListener("keydown", function (e) {
                if (e.key === "Enter") document.getElementById("sendTextBtn").click();
            });
            function showProp(text, durationMs) {
                propBadge.innerText = text; propBadge.classList.add("active");
                if (durationMs) setTimeout(function () { propBadge.classList.remove("active"); }, durationMs);
            }

            function resetIdleRockTimer() {
                clearTimeout(idleRockTimer);
            }

            function updateTalkButtonUI() {
                talkToggleBtn.classList.toggle("active-call", isConversationActive);
                talkToggleBtn.innerText = isConversationActive ? I18N[currentLang].talkStop : I18N[currentLang].talkStart;
            }

            function setAvatarState(state, text) {
                avatarContainer.classList.remove("state-speaking", "state-listening", "state-thinking");
                if (state) avatarContainer.classList.add("state-" + state);
                statusBadge.innerText = text;
                if (lipAnimFrame) { cancelAnimationFrame(lipAnimFrame); lipAnimFrame = null; }
                lipOverlay.style.opacity = "0";
                if (state === "speaking") {
                    if (heroVideo.style.display !== "none") { heroVideo.play().catch(function () {}); }
                    else {
                        var t = 0;
                        function smilePulse() {
                            t += 0.22; var open = Math.abs(Math.sin(t));
                            lipOverlay.style.opacity = "0.85"; lipOverlay.style.width = (20 + open * 5) + "px"; lipOverlay.style.height = (4 + open * 6) + "px";
                            lipAnimFrame = requestAnimationFrame(smilePulse);
                        }
                        smilePulse();
                    }
                } else {
                    if (heroVideo.style.display !== "none") heroVideo.pause();
                }
            }

            function getDailyHeroCondition(heroKey) {
                var dayIdx = new Date().getDay();
                var color = OUTFIT_COLORS[(dayIdx + heroKey.length) % OUTFIT_COLORS.length];
                document.getElementById("outfitTint").style.backgroundColor = color;
                var month = new Date().getMonth();
                var weatherEl = document.getElementById("weatherOverlay");
                weatherEl.className = "weather-overlay";
                if (month === 11 || month === 0 || month === 1) weatherEl.classList.add("weather-winter");
                else if (dayIdx === 3 || dayIdx === 6) weatherEl.classList.add("weather-rain");
                return { promptAdd: "" };
            }

            function drawFallbackAvatar(heroKey) {
                heroVideo.style.display = "none"; heroImg.style.display = "none"; heroCanvas.style.display = "block";
                var ctx = heroCanvas.getContext("2d");
                var labels = { astra: "✨ Astra", kai: "🌊 Kai", nova: "🔮 Nova", zet: "⚡ Zet", leo: "🧭 Leo" };
                var grad = ctx.createLinearGradient(0, 0, 176, 176);
                grad.addColorStop(0, "#1E293B"); grad.addColorStop(1, "#0284C7");
                ctx.fillStyle = grad; ctx.fillRect(0, 0, 176, 176);
                ctx.fillStyle = "#F8FAFC"; ctx.font = "bold 20px 'Segoe UI', sans-serif"; ctx.textAlign = "center";
                ctx.fillText(labels[heroKey] || "Mentor", 88, 95);
            }

            function loadHeroMedia(heroKey) {
                var h = heroes[heroKey];
                document.getElementById("heroTitle").innerText = h[currentLang].name;
                document.getElementById("heroSub").innerText = h[currentLang].sub;
                getDailyHeroCondition(heroKey);
                heroCanvas.style.display = "none";

                function tryLoadImage(baseName) {
                    var exts = ["png", "jpg", "jpeg", "webp"], idx = 0;
                    heroVideo.style.display = "none"; heroImg.style.display = "block";
                    heroImg.onerror = function () {
                        idx++;
                        if (idx < exts.length) heroImg.src = baseName + "." + exts[idx];
                        else drawFallbackAvatar(heroKey);
                    };
                    heroImg.src = h.image || (baseName + ".png");
                }

                if (h.video) {
                    heroImg.style.display = "none"; heroVideo.style.display = "block"; heroVideo.src = h.video;
                    heroVideo.onerror = function () { tryLoadImage(heroKey); };
                } else {
                    tryLoadImage(heroKey);
                }
            }

            document.getElementById("speedBtn").onclick = function () {
                speechRate = speechRate === 1.0 ? 0.85 : 1.0;
                this.innerText = speechRate === 1.0 ? "🐇 1.0x" : "🐢 0.85x";
            };

            function stopAudio() {
                if (currentAudio) { try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {} currentAudio = null; }
                if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
                setAvatarState(null, heroes[currentHero][currentLang].ready);
            }

            function onTeacherFinishSpeaking() {
                currentAudio = null;
                if (isConversationActive) startListeningCycle();
                else setAvatarState(null, heroes[currentHero][currentLang].ready);
            }

            async function speakText(text, onDoneCallback) {
                stopAudio();
                var cleanText = text.replace(/\[[^\]]+\]/g, "").replace(/[*#_`]/g, "").trim();
                var finishFn = onDoneCallback || onTeacherFinishSpeaking;
                if (!cleanText) { finishFn(); return; }
                setAvatarState("speaking", currentLang === "en" ? "Speaking..." : "Говорит...");
                try {
                    var res = await fetch(TTS_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: cleanText, voice: heroes[currentHero].voice, rate: speechRate }) });
                    if (!res.ok) throw new Error("TTS fallback");
                    var blob = await res.blob(), url = URL.createObjectURL(blob);
                    currentAudio = new Audio(url);
                    currentAudio.playbackRate = speechRate;
                    currentAudio.onended = function () { URL.revokeObjectURL(url); finishFn(); };
                    currentAudio.onerror = function () { URL.revokeObjectURL(url); finishFn(); };
                    await currentAudio.play();
                } catch (e) {
                    if ("speechSynthesis" in window) {
                        var utter = new SpeechSynthesisUtterance(cleanText);
                        utter.lang = currentLang === "en" ? "en-US" : "ru-RU";
                        utter.rate = speechRate;
                        utter.onend = finishFn; utter.onerror = finishFn;
                        window.speechSynthesis.speak(utter);
                    } else setTimeout(finishFn, Math.min(4000, cleanText.length * 45));
                }
            }
            var recognition = null, silenceTimer = null, isRec = false, heardSpeech = false;
            var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (SpeechRec) {
                recognition = new SpeechRec();
                recognition.interimResults = true; recognition.continuous = true;
                recognition.onresult = function (e) {
                    heardSpeech = true; clearTimeout(silenceTimer);
                    var transcript = "";
                    for (var i = e.resultIndex; i < e.results.length; i++) transcript += e.results[i][0].transcript;
                    document.getElementById("textInput").value = transcript;
                    silenceTimer = setTimeout(function () { if (isRec) recognition.stop(); }, 5000);
                };
                recognition.onend = function () {
                    isRec = false; clearTimeout(silenceTimer);
                    var finalVal = document.getElementById("textInput").value.trim();
                    if (heardSpeech && finalVal) {
                        silenceCount = 0; document.getElementById("textInput").value = "";
                        pushChatMessage(currentHero, "user", finalVal);
                        sendMessage(finalVal, false);
                        return;
                    }
                    if (!isConversationActive) { setAvatarState(null, heroes[currentHero][currentLang].ready); return; }
                    silenceCount++;
                    var prof = JSON.parse(localStorage.getItem("hz_profile") || "{}"), nm = prof.name ? prof.name + ", " : "";
                    if (silenceCount === 1) {
                        var callMsg = currentLang === "en"
                            ? (nm + "are you still there? Say a few words whenever you're ready!")
                            : (nm + "ты здесь? Скажи пару слов, когда будешь готов!");
                        pushChatMessage(currentHero, "assistant", callMsg);
                        speakText(callMsg);
                    } else {
                        isConversationActive = false; updateTalkButtonUI();
                        setAvatarState(null, heroes[currentHero][currentLang].ready);
                    }
                };
            }

            function startListeningCycle() {
                if (!recognition) { isConversationActive = false; updateTalkButtonUI(); return; }
                if (isRec) return;
                recognition.lang = currentLang === "en" ? "en-US" : "ru-RU";
                heardSpeech = false; isRec = true;
                setAvatarState("listening", currentLang === "en" ? "Listening..." : "Слушаю...");
                try { recognition.start(); } catch (e) {}
                silenceTimer = setTimeout(function () { if (isRec) recognition.stop(); }, 5000);
            }

            talkToggleBtn.onclick = function () {
                if (isConversationActive) {
                    isConversationActive = false; silenceCount = 0; updateTalkButtonUI();
                    if (isRec && recognition) recognition.stop();
                    stopAudio();
                } else {
                    isConversationActive = true; silenceCount = 0; updateTalkButtonUI();
                    stopAudio(); startListeningCycle();
                }
            };

            document.getElementById("fbGreatBtn").onclick = function () {
                var txt = currentLang === "en" ? "🤩 Got it! Let's move on." : "🤩 Понятно! Давай дальше.";
                pushChatMessage(currentHero, "user", txt);
                sendMessage("I understood it clearly! Let's move forward.", false);
            };
            document.getElementById("fbUnclearBtn").onclick = function () {
                var txt = currentLang === "en" ? "😕 Explain it simpler please." : "😕 Объясни, пожалуйста, проще.";
                pushChatMessage(currentHero, "user", txt);
                sendMessage("It is a bit unclear. Please explain simpler and show an example on the board.", false);
            };

            function fillGradeSelects(lang) {
                var grades = I18N[lang].grades;
                ["wGradeSelect", "pGradeSelect"].forEach(function (selId) {
                    var sel = document.getElementById(selId);
                    if (!sel) return;
                    var prevVal = sel.value;
                    sel.innerHTML = "";
                    grades.forEach(function (label, idx) {
                        var opt = document.createElement("option");
                        opt.value = String(idx + 1); opt.innerText = label;
                        sel.appendChild(opt);
                    });
                    sel.value = prevVal && Number(prevVal) <= grades.length ? prevVal : "5";
                });
            }

            function applyLanguage(lang) {
                currentLang = lang;
                var t = I18N[lang];
                document.querySelectorAll(".lang-btn").forEach(function (b) { b.classList.toggle("active", b.dataset.lang === lang); });
                document.getElementById("brandTitle").innerText = t.brand;
                document.getElementById("wTitle").innerText = t.wTitle;
                document.getElementById("wSub").innerText = t.wSub;
                document.getElementById("wNameInput").placeholder = t.namePh;
                document.getElementById("wBdayInput").placeholder = t.bdayPh;
                document.getElementById("startSessionBtn").innerText = t.startBtn;
                document.getElementById("profileBtn").innerText = t.profBtn;
                document.getElementById("bellText").innerText = t.bell;
                document.getElementById("feynmanBtn").innerText = t.feynman;
                document.getElementById("similarBtn").innerText = t.similar;
                document.getElementById("fbGreatBtn").innerText = t.great;
                document.getElementById("fbUnclearBtn").innerText = t.unclear;
                document.getElementById("boardThemeBtn").innerText = isWhiteBoard ? t.neonBoard : t.whiteBoard;
                document.getElementById("gridToggleBtn").innerText = t.grid;
                document.getElementById("checkBoardBtn").innerText = t.check;
                document.getElementById("drawToggleBtn").innerText = drawEnabled ? t.drawOn : t.drawOff;
                document.getElementById("openNotebookBtn").innerText = t.printBtn;
                document.getElementById("chatHeaderTitle").innerText = t.chatTitle;
                document.getElementById("textInput").placeholder = t.inputPh;
                document.getElementById("tabSoulBtn").innerText = t.soul;
                document.getElementById("tabChessBtn").innerText = t.chess;
                document.getElementById("tabStretchBtn").innerText = t.stretch;
                document.getElementById("endRecessBtn").innerText = t.backLesson;
                document.getElementById("bdayModalTitle").innerText = t.bdayHeading;
                document.getElementById("closeBdayModalBtn").innerText = t.bdayThanks;
                document.getElementById("profCardTitle").innerText = t.profTitle;
                document.getElementById("saveProfBtn").innerText = t.save;
                document.getElementById("replayBdayBtn").innerText = t.replayBday;
                document.getElementById("printSheetBtn").innerText = t.printSheet;
                document.getElementById("closeNotebookBtn").innerText = t.close;

                var heroNames = lang === "en"
                    ? { astra: "✨ Astra", kai: "🌊 Kai", nova: "🔮 Nova", zet: "⚡ Zet", leo: "🧭 Leo" }
                    : { astra: "✨ Астра", kai: "🌊 Кай", nova: "🔮 Нова", zet: "⚡ Зет", leo: "🧭 Лео" };
                document.querySelectorAll(".hero-tab").forEach(function (tab) { tab.innerText = heroNames[tab.dataset.hero]; });

                fillGradeSelects(lang);

                var modeSel = document.getElementById("modeSelect"), curMode = modeSel.value || "school";
                modeSel.innerHTML = "";
                Object.keys(t.modes).forEach(function (mKey) {
                    var opt = document.createElement("option");
                    opt.value = mKey; opt.innerText = t.modes[mKey];
                    modeSel.appendChild(opt);
                });
                modeSel.value = curMode;

                renderSubjectsBar();
                loadHeroMedia(currentHero);
                updateStreak();
                updateTalkButtonUI();
            }

            document.querySelectorAll(".lang-btn").forEach(function (btn) {
                btn.onclick = function () { applyLanguage(this.dataset.lang); };
            });

            function renderSubjectsBar() {
                var bar = document.getElementById("subjectsBar");
                bar.innerHTML = "";
                SUBJECTS_LIST.forEach(function (subj) {
                    var btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "subj-chip" + (subj.skill ? " life-skill" : "") + (subj.id === currentSubjectId ? " active" : "");
                    btn.innerText = subj[currentLang];
                    btn.onclick = function () {
                        currentSubjectId = subj.id;
                        renderSubjectsBar();
                        document.getElementById("boardWatermark").innerText = subj[currentLang];
                        clearBoardVisuals();
                        if (subj.hero && subj.hero !== currentHero) {
                            switchHero(subj.hero);
                        } else {
                            var ask = currentLang === "en"
                                ? ("Great, let's study " + subj.en + "! What question or homework problem do you have?")
                                : ("Отлично, разбираем «" + subj.ru + "». Какой у тебя вопрос или номер задания?");
                            pushChatMessage(currentHero, "assistant", ask);
                            if (sessionStarted) speakText(ask);
                        }
                    };
                    bar.appendChild(btn);
                });
                var curObj = SUBJECTS_LIST.find(function (s) { return s.id === currentSubjectId; }) || SUBJECTS_LIST[0];
                document.getElementById("boardWatermark").innerText = curObj[currentLang];
            }

            function switchHero(heroKey) {
                currentHero = heroKey;
                clearBoardVisuals();
                propBadge.classList.remove("active");
                document.querySelectorAll(".hero-tab").forEach(function (t) { t.classList.toggle("active", t.dataset.hero === heroKey); });
                loadHeroMedia(heroKey);
                renderActiveHeroChat();
                if (!perHeroChats[heroKey] || perHeroChats[heroKey].length === 0) {
                    var greet = buildWelcomeGreeting(heroKey);
                    pushChatMessage(heroKey, "assistant", greet);
                    if (sessionStarted) speakText(greet);
                } else {
                    setAvatarState(null, heroes[heroKey][currentLang].ready);
                }
            }
            document.querySelectorAll(".hero-tab").forEach(function (tab) { tab.onclick = function () { switchHero(this.dataset.hero); }; });

            var recessPanel = document.getElementById("recessPanel"), recessArea = document.getElementById("recessArea");
            var modeSelect = document.getElementById("modeSelect");
            modeSelect.onchange = function () {
                var isRecess = this.value === "recess";
                recessPanel.classList.toggle("active", isRecess);
                document.getElementById("lessonTimerBox").classList.toggle("hidden-recess", isRecess);
                if (isRecess) {
                    document.getElementById("bellAlert").classList.remove("active");
                    renderRecessGame(activeRecessTab);
                } else {
                    propBadge.classList.remove("active");
                    if (bellRung) {
                        bellRung = false; secLeft = LESSON_SECONDS;
                        document.getElementById("lessonTimerBox").style.display = "flex";
                    }
                }
            };
            document.getElementById("endRecessBtn").onclick = function () { modeSelect.value = "school"; modeSelect.onchange(); };
            document.querySelectorAll(".recess-btn").forEach(function (btn) {
                btn.onclick = function () {
                    document.querySelectorAll(".recess-btn").forEach(function (b) { b.classList.remove("active"); });
                    this.classList.add("active"); activeRecessTab = this.dataset.game;
                    renderRecessGame(activeRecessTab);
                };
            });

            var CHESS_GLYPHS = { r:"♜", n:"♞", b:"♝", q:"♛", k:"♚", p:"♟", R:"♖", N:"♘", B:"♗", Q:"♕", K:"♔", P:"♙" };
            var PIECE_NAMES_RU = { p:"пешкой", n:"конём", b:"слоном", r:"ладьёй", q:"ферзём", k:"королём" };
            var PIECE_NAMES_EN = { p:"pawn", n:"knight", b:"bishop", r:"rook", q:"queen", k:"king" };
            var ONLINE_PEERS = [
                { id: "peer_ru_1", name: "Артём, 6 кл. (Самара)", lang: "ru", msg: "Привет! Сыграем? Удачи!" },
                { id: "peer_en_1", name: "Emily, Grade 7 (Austin, USA)", lang: "en", msg: "Hi! Good luck in the game!" },
                { id: "peer_ru_2", name: "София, 5 кл. (Казань)", lang: "ru", msg: "Привет из Казани! Отличный ход!" },
                { id: "peer_en_2", name: "Liam, Grade 6 (Seattle, USA)", lang: "en", msg: "Hey from Seattle! Nice move!" },
                { id: "peer_ru_3", name: "Максим, 8 кл. (Новосибирск)", lang: "ru", msg: "Здорово играешь! Продолжаем!" }
            ];
            var chessGrid = null, selSq = null, chessMode = "teacher", currentPeer = null, chessStatus = "";

            function pickRandomOnlinePeer() {
                var banned = JSON.parse(localStorage.getItem("hz_chess_blacklist") || "[]");
                var pool = ONLINE_PEERS.filter(function (p) { return banned.indexOf(p.id) === -1; });
                if (!pool.length) pool = ONLINE_PEERS;
                currentPeer = pool[Math.floor(Math.random() * pool.length)];
            }
            function initChessBoard() {
                chessGrid = [
                    ["r","n","b","q","k","b","n","r"], ["p","p","p","p","p","p","p","p"],
                    ["","","","","","","",""], ["","","","","","","",""],
                    ["","","","","","","",""], ["","","","","","","",""],
                    ["P","P","P","P","P","P","P","P"], ["R","N","B","Q","K","B","N","R"]
                ];
                selSq = null;
                if (chessMode === "online") {
                    pickRandomOnlinePeer();
                    chessStatus = (currentLang === "en" ? "Opponent: " : "Соперник: ") + currentPeer.name + " — «" + currentPeer.msg + "»";
                } else {
                    chessStatus = currentLang === "en" ? "Your move (White)!" : "Твой ход (белые)!";
                }
            }
            function isWhitePiece(p) { return p && p === p.toUpperCase(); }
            function isBlackPiece(p) { return p && p === p.toLowerCase(); }
            function canChessMove(r1, c1, r2, c2) {
                if (r1 === r2 && c1 === c2) return false;
                var p = chessGrid[r1][c1], target = chessGrid[r2][c2];
                if (!p) return false;
                var white = isWhitePiece(p);
                if (target && (white ? isWhitePiece(target) : isBlackPiece(target))) return false;
                var dr = r2 - r1, dc = c2 - c1, adr = Math.abs(dr), adc = Math.abs(dc), t = p.toLowerCase();
                function pathClear() {
                    var sr = Math.sign(dr), sc = Math.sign(dc), cr = r1 + sr, cc = c1 + sc;
                    while (cr !== r2 || cc !== c2) { if (chessGrid[cr][cc]) return false; cr += sr; cc += sc; }
                    return true;
                }
                if (t === "p") {
                    var dir = white ? -1 : 1, startRow = white ? 6 : 1;
                    if (dc === 0 && !target && dr === dir) return true;
                    if (dc === 0 && !target && r1 === startRow && dr === 2 * dir && !chessGrid[r1 + dir][c1]) return true;
                    return adc === 1 && dr === dir && Boolean(target);
                }
                if (t === "n") return (adr === 2 && adc === 1) || (adr === 1 && adc === 2);
                if (t === "k") return adr <= 1 && adc <= 1;
                if (t === "r") return (dr === 0 || dc === 0) && pathClear();
                if (t === "b") return adr === adc && pathClear();
                if (t === "q") return (dr === 0 || dc === 0 || adr === adc) && pathClear();
                return false;
            }
            function makeBlackReplyMove() {
                var moves = [];
                for (var r1 = 0; r1 < 8; r1++) {
                    for (var c1 = 0; c1 < 8; c1++) {
                        if (!isBlackPiece(chessGrid[r1][c1])) continue;
                        for (var r2 = 0; r2 < 8; r2++) {
                            for (var c2 = 0; c2 < 8; c2++) {
                                if (canChessMove(r1, c1, r2, c2)) {
                                    var score = chessGrid[r2][c2] ? 10 : (r2 > r1 ? 2 : 1);
                                    moves.push({ r1: r1, c1: c1, r2: r2, c2: c2, score: score, captured: chessGrid[r2][c2] });
                                }
                            }
                        }
                    }
                }
                if (!moves.length) {
                    chessStatus = currentLang === "en" ? "Game over! Great match!" : "Партия окончена! Отличная игра!";
                    renderRecessGame("chess"); return;
                }
                moves.sort(function (a, b) { return b.score - a.score; });
                var top = moves.slice(0, Math.min(3, moves.length)), mv = top[Math.floor(Math.random() * top.length)];
                var piece = chessGrid[mv.r1][mv.c1];
                chessGrid[mv.r2][mv.c2] = (piece === "p" && mv.r2 === 7) ? "q" : piece;
                chessGrid[mv.r1][mv.c1] = "";

                if (chessMode === "teacher") {
                    var pName = (currentLang === "en" ? PIECE_NAMES_EN : PIECE_NAMES_RU)[piece.toLowerCase()];
                    var msg = currentLang === "en"
                        ? (mv.captured ? "I capture with my " + pName + "! Your turn." : "Moving my " + pName + ". Your move!")
                        : (mv.captured ? "Забираю фигуру " + pName + "! Твой ход." : "Хожу " + pName + ". Твоя очередь!");
                    chessStatus = msg; renderRecessGame("chess"); speakText(msg);
                } else if (chessMode === "online" && currentPeer) {
                    chessStatus = currentPeer.name + ": «" + currentPeer.msg + "»";
                    renderRecessGame("chess");
                } else {
                    chessStatus = currentLang === "en" ? "Your move (White)!" : "Твой ход (белые)!";
                    renderRecessGame("chess");
                }
            }

            function makeEl(tag, css, text, cls) {
                var el = document.createElement(tag);
                if (css) el.style.cssText = css;
                if (text) el.innerText = text;
                if (cls) el.className = cls;
                return el;
            }

            function renderRecessGame(tab) {
                propBadge.classList.remove("active");
                recessArea.innerHTML = "";
                if (tab === "soul") {
                    var soulTxt = currentLang === "en"
                        ? "Tell your mentor in chat how your school day went, what you dream about, or what book/game you love!"
                        : "Расскажи в чате, как прошёл день в школе, о чём мечтаешь или какую книгу/игру обсудим!";
                    recessArea.appendChild(makeEl("div", "font-size:13px;color:#CBD5E1;", soulTxt));
                } else if (tab === "chess") {
                    showProp("♟️ Chess", 2500);
                    if (!chessGrid) initChessBoard();
                    var t = I18N[currentLang];

                    var modeRow = makeEl("div", "display:flex;gap:5px;justify-content:center;flex-wrap:wrap;margin-bottom:6px;");
                    ["teacher", "bot", "online"].forEach(function (mKey) {
                        var b = makeEl("button", "", t.chessModes[mKey], "recess-btn" + (chessMode === mKey ? " active" : ""));
                        b.type = "button";
                        b.onclick = function () { chessMode = mKey; initChessBoard(); renderRecessGame("chess"); };
                        modeRow.appendChild(b);
                    });
                    recessArea.appendChild(modeRow);
                    recessArea.appendChild(makeEl("div", "text-align:center;font-size:12px;color:#38BDF8;font-weight:700;", chessStatus));

                    var boardEl = makeEl("div", "", "", "chess-board");
                    for (var r = 0; r < 8; r++) {
                        for (var c = 0; c < 8; c++) {
                            (function (rr, cc) {
                                var sq = makeEl("div", "", "", "chess-sq " + ((rr + cc) % 2 === 0 ? "light" : "dark"));
                                if (selSq && selSq.r === rr && selSq.c === cc) sq.classList.add("selected");
                                else if (selSq && canChessMove(selSq.r, selSq.c, rr, cc)) sq.classList.add("hint");
                                var p = chessGrid[rr][cc];
                                sq.innerText = p ? CHESS_GLYPHS[p] : "";
                                sq.onclick = function () {
                                    if (selSq && canChessMove(selSq.r, selSq.c, rr, cc)) {
                                        var mp = chessGrid[selSq.r][selSq.c], captured = chessGrid[rr][cc];
                                        chessGrid[rr][cc] = (mp === "P" && rr === 0) ? "Q" : mp;
                                        chessGrid[selSq.r][selSq.c] = ""; selSq = null;
                                        chessStatus = currentLang === "en" ? "Opponent is thinking..." : "Соперник думает...";
                                        renderRecessGame("chess");
                                        if (chessMode === "teacher" && captured) speakText(currentLang === "en" ? "Nice capture!" : "Отличный ход!");
                                        setTimeout(makeBlackReplyMove, 500);
                                    } else if (isWhitePiece(p)) {
                                        selSq = { r: rr, c: cc }; renderRecessGame("chess");
                                    } else {
                                        selSq = null; renderRecessGame("chess");
                                    }
                                };
                                boardEl.appendChild(sq);
                            })(r, c);
                        }
                    }
                    recessArea.appendChild(boardEl);

                    var footRow = makeEl("div", "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:6px;");
                    var resetBtn = makeEl("button", "font-size:11px;padding:4px 10px;", "🔄 New Game");
                    resetBtn.type = "button";
                    resetBtn.onclick = function () { initChessBoard(); renderRecessGame("chess"); };
                    footRow.appendChild(resetBtn);

                    if (chessMode === "online" && currentPeer) {
                        var goodBtn = makeEl("button", "font-size:11px;padding:4px 10px;background:#059669;", t.goodGame);
                        goodBtn.type = "button";
                        goodBtn.onclick = function () {
                            chessStatus = currentLang === "en" ? "Thanks for rating! Starting new match..." : "Спасибо за оценку! Ищем нового соперника...";
                            setTimeout(function () { initChessBoard(); renderRecessGame("chess"); }, 900);
                        };
            function startSequentialBirthdayCard(forceReplay) {
                var prof = JSON.parse(localStorage.getItem("hz_profile") || "null");
                if (!prof || !prof.bday) return;
                var now = new Date();
                var todayStr = String(now.getDate()).padStart(2, "0") + "." + String(now.getMonth() + 1).padStart(2, "0");
                if (prof.bday !== todayStr) return;

                var thisYear = String(now.getFullYear());
                if (!forceReplay && localStorage.getItem("hz_bday_celebrated_year") === thisYear) return;
                localStorage.setItem("hz_bday_celebrated_year", thisYear);

                var modal = document.getElementById("bdayModal");
                var collage = document.getElementById("heroesCollage");
                var speechBox = document.getElementById("bdaySpeechBox");
                collage.innerHTML = "";
                var order = ["astra", "kai", "nova", "zet", "leo"];

                order.forEach(function (k) {
                    var item = makeEl("div", "", "", "collage-item");
                    item.id = "col_" + k;
                    var img = makeEl("img", "", "", "collage-avatar");
                    img.src = heroes[k].image || (k + ".png");
                    img.onerror = function () { this.style.display = "none"; };
                    var nm = makeEl("div", "", heroes[k][currentLang].name.split(" ")[0], "collage-name");
                    item.appendChild(img); item.appendChild(nm);
                    collage.appendChild(item);
                });

                modal.classList.remove("hidden");
                var idx = 0;
                function nextHeroWish() {
                    if (modal.classList.contains("hidden") || idx >= order.length) return;
                    var key = order[idx];
                    document.querySelectorAll(".collage-item").forEach(function (el) { el.classList.remove("speaking-now"); });
                    var activeCard = document.getElementById("col_" + key);
                    if (activeCard) activeCard.classList.add("speaking-now");

                    var hName = heroes[key][currentLang].name.split(" ")[0];
                    var userName = prof.name ? (prof.name + "! ") : "";
                    speechBox.innerText = hName + ": " + userName + heroes[key][currentLang].wish;

                    var prevHero = currentHero;
                    currentHero = key;
                    speakText(userName + heroes[key][currentLang].wish, function () {
                        currentHero = prevHero;
                        idx++;
                        setTimeout(nextHeroWish, 400);
                    });
                }
                nextHeroWish();
            }

            document.getElementById("closeBdayModalBtn").onclick = function () {
                stopAudio();
                document.getElementById("bdayModal").classList.add("hidden");
            };
            document.getElementById("replayBdayBtn").onclick = function () {
                document.getElementById("profileCard").classList.remove("active");
                startSequentialBirthdayCard(true);
            };
            function renderDiaryLog() {
                var all = JSON.parse(localStorage.getItem("hz_memory") || "{}");
                var box = document.getElementById("diaryLog");
                var keys = Object.keys(all);
                if (!keys.length) {
                    box.innerText = currentLang === "en" ? "No completed topics yet — let's start your first lesson!" : "Пройденных тем пока нет — начнём первый урок!";
                    return;
                }
                box.innerText = keys.map(function (k) {
                    var hTitle = heroes[k] ? heroes[k][currentLang].name.split(" ")[0] : k;
                    return "• " + hTitle + ": " + all[k].lastTopic + " (" + all[k].date + ")";
                }).join("\n");
            }

            document.getElementById("profileBtn").onclick = function () {
                renderDiaryLog();
                document.getElementById("profileCard").classList.toggle("active");
            };
            document.getElementById("streakBadge").onclick = function () {
                renderDiaryLog();
                document.getElementById("profileCard").classList.toggle("active");
            };
            document.getElementById("closeProfCardBtn").onclick = function () {
                document.getElementById("profileCard").classList.remove("active");
            };

            function syncProfileFields() {
                var prof = JSON.parse(localStorage.getItem("hz_profile") || "null");
                if (!prof) return;
                if (prof.name) {
                    document.getElementById("wNameInput").value = prof.name;
                    document.getElementById("pNameInput").value = prof.name;
                }
                if (prof.bday) {
                    document.getElementById("wBdayInput").value = prof.bday;
                    document.getElementById("pBdayInput").value = prof.bday;
                }
                if (prof.grade) {
                    document.getElementById("wGradeSelect").value = prof.grade;
                    document.getElementById("pGradeSelect").value = prof.grade;
                }
            }

            document.getElementById("saveProfBtn").onclick = function () {
                var name = (document.getElementById("pNameInput").value || "").trim();
                var bday = (document.getElementById("pBdayInput").value || "").trim();
                var grade = document.getElementById("pGradeSelect").value || "5";
                localStorage.setItem("hz_profile", JSON.stringify({ name: name, bday: bday, grade: grade }));
                syncProfileFields();
                document.getElementById("profSavedHint").innerText = currentLang === "en" ? "Saved!" : "Сохранено!";
            };

            document.getElementById("startSessionBtn").onclick = function () {
                var name = (document.getElementById("wNameInput").value || "").trim();
                var bday = (document.getElementById("wBdayInput").value || "").trim();
                var grade = document.getElementById("wGradeSelect").value || "5";
                localStorage.setItem("hz_profile", JSON.stringify({ name: name, bday: bday, grade: grade }));
                syncProfileFields();

                sessionStarted = true;
                document.getElementById("welcomeOverlay").classList.add("hidden");
                resizeDrawCanvas();
                updateStreak();

                var todayNow = new Date();
                var todayStr = String(todayNow.getDate()).padStart(2, "0") + "." + String(todayNow.getMonth() + 1).padStart(2, "0");
                var celebYear = localStorage.getItem("hz_bday_celebrated_year");

                if (bday && bday === todayStr && celebYear !== String(todayNow.getFullYear())) {
                    startSequentialBirthdayCard(false);
                } else {
                    renderActiveHeroChat();
                    if (!perHeroChats[currentHero] || perHeroChats[currentHero].length === 0) {
                        var intro = buildWelcomeGreeting(currentHero);
                        pushChatMessage(currentHero, "assistant", intro);
                        speakText(intro);
                    }
                }
            };

            fillGradeSelects("ru");
            applyLanguage("ru");
            syncProfileFields();
        })();
    </script>
</body>
</html>
