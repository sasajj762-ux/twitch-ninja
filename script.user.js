// ==UserScript==
// @name         Twitch Ninja Ultimate (Audio Force)
// @namespace    http://tampermonkey.net/
// @version      3.1
// @description  Відео з Ninja, звук ПРИМУСОВО з Twitch
// @author       You
// @match        *://*.twitch.tv/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    const MY_NINJA_ID = "YgA6fdc";

    function init() {
        if (document.getElementById('ninja-btn')) return;

        const btn = document.createElement('button');
        btn.id = 'ninja-btn';
        btn.innerHTML = '🥷 Ninja Mode';
        btn.style = 'position:fixed; top:80px; left:20px; z-index:999999; padding:10px 15px; background:#9146FF; color:white; border-radius:8px; cursor:pointer; font-weight:bold; border:2px solid white;';
        document.body.appendChild(btn);

        btn.onclick = function() {
            let container = document.querySelector('.video-player__container');
            let video = document.querySelector('video');
            let layer = document.getElementById('ninja-layer');

            if (layer) {
                layer.remove();
                btn.style.background = '#9146FF';
                btn.innerHTML = '🥷 Ninja Mode';
            } else {
                if (!container) return;

                let ifr = document.createElement('iframe');
                ifr.id = 'ninja-layer';

                // Вимикаємо звук у Ніндзі повністю
                ifr.src = `https://vdo.ninja/?view=${MY_NINJA_ID}&autoplay=1&chromeless=1&transparent=1&mute=1&volume=0&parent=twitch.tv`;

                ifr.allow = "autoplay; fullscreen;";
                ifr.style = "position:absolute; top:0; left:0; width:100%; height:100%; z-index:9999; border:none; background:black; pointer-events:none;";

                container.appendChild(ifr);

                // ПРИМУСОВЕ ВМИКАННЯ ЗВУКУ ТВІЧА
                const forceSound = () => {
                    if (video) {
                        video.muted = false;
                        video.volume = 1.0;
                        // Якщо Твіч поставив відео на паузу при перекритті - запускаємо
                        if (video.paused) video.play();
                    }
                };

                // Запускаємо відразу і ще кілька разів через інтервал
                forceSound();
                let soundInterval = setInterval(() => {
                    if (!document.getElementById('ninja-layer')) {
                        clearInterval(soundInterval);
                        return;
                    }
                    forceSound();
                }, 1000);

                btn.style.background = '#eb0400';
                btn.innerHTML = '📺 Повернути Твіч';
            }
        };
    }

    setInterval(init, 2000);
})();
