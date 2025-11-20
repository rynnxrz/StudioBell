// content.js

// Configuration
const DEBOUNCE_TIME_MS = 2000; // Time to wait after last mutation to consider generation complete
const SELECTOR_CHAT_TURN = 'ms-chat-turn';
const SELECTOR_PROMPT_CHUNK = 'ms-prompt-chunk';

let mutationTimer = null;
let isGenerating = false;
let audioContext = null;

// State
let isMuted = false;
let volume = 1.0;
let customSoundData = null; // Base64 string

// Load settings from storage
function loadSettings() {
    if (!chrome.runtime?.id) return;
    chrome.storage.local.get(['volume', 'customSound', 'isMuted'], (result) => {
        if (result.volume !== undefined) volume = result.volume;
        if (result.customSound) customSoundData = result.customSound;
        if (result.isMuted !== undefined) isMuted = result.isMuted;
        updateButtonIcon();
    });
}

// Save settings
function saveSettings() {
    if (!chrome.runtime?.id) return;
    chrome.storage.local.set({
        volume: volume,
        customSound: customSoundData,
        isMuted: isMuted
    });
}

// Sound Logic
let audioUnlockDone = false;

function unlockAudio() {
    if (audioUnlockDone) return;

    // Try to play a silent sound to unlock the audio engine
    const soundUrl = chrome.runtime.getURL("spirit_orb.mp3");
    const audio = new Audio(soundUrl);
    audio.volume = 0;

    const p = audio.play();
    if (p !== undefined) {
        p.then(() => {
            console.log("[AI Studio Sound] Audio unlocked successfully.");
            audio.pause();
            audioUnlockDone = true;
            // Remove listener
            document.removeEventListener('click', unlockAudio);
            document.removeEventListener('keydown', unlockAudio);
        }).catch((e) => {
            console.log("[AI Studio Sound] Audio unlock attempt failed (expected if no interaction yet):", e);
        });
    }
}

// Listen for interaction to unlock audio
document.addEventListener('click', unlockAudio);
document.addEventListener('keydown', unlockAudio);

function playNotificationSound() {
    if (isMuted) {
        console.log("[AI Studio Sound] Muted. Skipping sound.");
        return;
    }

    try {
        let audio;
        if (customSoundData) {
            console.log("[AI Studio Sound] Playing custom sound.");
            audio = new Audio(customSoundData);
        } else {
            const soundUrl = chrome.runtime.getURL("spirit_orb.mp3");
            console.log("[AI Studio Sound] Playing default Spirit Orb MP3.");
            audio = new Audio(soundUrl);
        }

        audio.volume = volume;

        const playPromise = audio.play();

        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.error("[AI Studio Sound] Audio playback failed details:", {
                    name: error.name,
                    message: error.message,
                    code: error.code
                });

                if (error.name === 'NotAllowedError') {
                    console.warn("[AI Studio Sound] Autoplay blocked. User interaction required. Please click somewhere on the page.");
                } else if (error.name === 'NotSupportedError') {
                    console.error("[AI Studio Sound] Audio format not supported or file not found.");
                }
            });
        }
    } catch (e) {
        if (e.message && e.message.includes('Extension context invalidated')) {
            console.log("[AI Studio Sound] Extension context invalidated. Please refresh the page.");
        } else {
            console.error("[AI Studio Sound] Error playing sound:", e);
        }
    }
}

function updateButtonIcon() {
    const btn = document.getElementById('ai-studio-sound-settings-btn');
    if (btn) {
        btn.innerHTML = isMuted ? 'volume_off' : 'volume_up';
        btn.style.color = isMuted ? '#9aa0a6' : '#1a73e8';
        btn.title = "Sound Settings";
    }
}

function createSettingsModal() {
    if (document.getElementById('ai-studio-sound-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'ai-studio-sound-modal';
    modal.style.position = 'absolute';
    modal.style.zIndex = '9999';
    modal.style.backgroundColor = '#fff';
    modal.style.border = '1px solid #ccc';
    modal.style.borderRadius = '8px';
    modal.style.padding = '15px';
    modal.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    modal.style.width = '250px';
    modal.style.fontFamily = 'Google Sans, Roboto, sans-serif';
    modal.style.fontSize = '14px';
    modal.style.color = '#333';

    // Position relative to button
    const btn = document.getElementById('ai-studio-sound-settings-btn');
    if (btn) {
        const rect = btn.getBoundingClientRect();
        modal.style.top = (rect.bottom + window.scrollY + 10) + 'px';
        modal.style.left = (rect.left + window.scrollX - 200) + 'px'; // Align somewhat to the left
    }

    // Header
    const header = document.createElement('div');
    header.style.fontWeight = 'bold';
    header.style.marginBottom = '10px';
    header.style.display = 'flex';
    header.style.justifyContent = 'space-between';
    header.innerText = 'Sound Settings';

    const closeBtn = document.createElement('span');
    closeBtn.innerText = '✕';
    closeBtn.style.cursor = 'pointer';
    closeBtn.onclick = () => modal.remove();
    header.appendChild(closeBtn);
    modal.appendChild(header);

    // Mute Toggle
    const muteRow = document.createElement('div');
    muteRow.style.marginBottom = '10px';
    const muteLabel = document.createElement('label');
    muteLabel.style.display = 'flex';
    muteLabel.style.alignItems = 'center';
    const muteCheckbox = document.createElement('input');
    muteCheckbox.type = 'checkbox';
    muteCheckbox.checked = isMuted;
    muteCheckbox.onchange = (e) => {
        isMuted = e.target.checked;
        updateButtonIcon();
        saveSettings();
    };
    muteLabel.appendChild(muteCheckbox);
    muteLabel.appendChild(document.createTextNode(' Mute Sound'));
    muteRow.appendChild(muteLabel);
    modal.appendChild(muteRow);

    // Volume Slider
    const volRow = document.createElement('div');
    volRow.style.marginBottom = '10px';
    volRow.innerText = 'Volume: ';
    const volSlider = document.createElement('input');
    volSlider.type = 'range';
    volSlider.min = '0';
    volSlider.max = '1';
    volSlider.step = '0.1';
    volSlider.value = volume;
    volSlider.style.width = '100%';
    volSlider.oninput = (e) => {
        volume = parseFloat(e.target.value);
        saveSettings();
    };
    volRow.appendChild(volSlider);
    modal.appendChild(volRow);

    // File Upload
    const fileRow = document.createElement('div');
    fileRow.style.marginBottom = '10px';
    fileRow.innerText = 'Custom Sound (MP3/WAV):';
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'audio/*';
    fileInput.style.marginTop = '5px';
    fileInput.style.width = '100%';
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (evt) => {
                customSoundData = evt.target.result;
                saveSettings();
                alert('Custom sound loaded!');
            };
            reader.readAsDataURL(file);
        }
    };
    fileRow.appendChild(fileInput);
    modal.appendChild(fileRow);

    // Reset Button
    const resetBtn = document.createElement('button');
    resetBtn.innerText = 'Reset to Default';
    resetBtn.style.padding = '5px 10px';
    resetBtn.style.cursor = 'pointer';
    resetBtn.style.backgroundColor = '#f1f3f4';
    resetBtn.style.border = 'none';
    resetBtn.style.borderRadius = '4px';
    resetBtn.onclick = () => {
        customSoundData = null;
        volume = 1.0;
        isMuted = false;
        volSlider.value = 1.0;
        muteCheckbox.checked = false;
        fileInput.value = '';
        updateButtonIcon();
        saveSettings();
        alert('Reset to default sound.');
    };
    modal.appendChild(resetBtn);

    document.body.appendChild(modal);

    // Close on click outside
    const clickOutsideHandler = (e) => {
        if (!modal.contains(e.target) && e.target.id !== 'ai-studio-sound-settings-btn') {
            modal.remove();
            document.removeEventListener('click', clickOutsideHandler);
        }
    };
    setTimeout(() => document.addEventListener('click', clickOutsideHandler), 0);
}

function injectMuteButton() {
    if (document.getElementById('ai-studio-sound-settings-btn')) return;

    // Find the "compare_arrows" icon
    // Strategy: Look for span with specific class and text content
    // Also try searching all spans for text 'compare_arrows'
    const spans = document.querySelectorAll('span.material-symbols-outlined, span.ms-button-icon-symbol');
    let targetSpan = null;

    for (const span of spans) {
        if (span.textContent.trim() === 'compare_arrows' || span.innerText.trim() === 'compare_arrows') {
            targetSpan = span;
            break;
        }
    }

    if (targetSpan) {
        const container = targetSpan.parentElement; // Likely a button or a wrapper

        if (container) {
            // Check if we already injected (double check)
            if (container.parentElement && container.parentElement.querySelector('#ai-studio-sound-settings-btn')) return;

            const settingsBtn = document.createElement('span');
            settingsBtn.id = 'ai-studio-sound-settings-btn';
            settingsBtn.className = 'material-symbols-outlined notranslate ms-button-icon-symbol';
            settingsBtn.style.cursor = 'pointer';
            settingsBtn.style.marginLeft = '12px';
            settingsBtn.style.userSelect = 'none';
            settingsBtn.style.verticalAlign = 'middle';
            settingsBtn.style.fontSize = '20px';
            settingsBtn.innerHTML = isMuted ? 'volume_off' : 'volume_up';
            settingsBtn.title = 'Sound Settings';
            settingsBtn.style.color = isMuted ? '#9aa0a6' : '#1a73e8';

            settingsBtn.onclick = (e) => {
                e.stopPropagation();
                e.preventDefault();
                createSettingsModal();
            };

            // Try to insert after the button containing the icon
            if (container.tagName.toLowerCase() === 'button') {
                container.insertAdjacentElement('afterend', settingsBtn);
            } else {
                container.appendChild(settingsBtn);
            }

            console.log("[AI Studio Sound] Settings button injected successfully.");
        }
    } else {
        // console.log("[AI Studio Sound] compare_arrows icon not found yet.");
    }
}

// Fallback interval to ensure button is injected if mutation misses it
setInterval(injectMuteButton, 2000);
// Load settings on start
loadSettings();

// Cooldown to prevent double-playing if multiple mutations trigger in quick succession
let lastPlayedTime = 0;
const COOLDOWN_MS = 1000;

function handleMutation(mutations) {
    // Check if extension context is still valid
    if (!chrome.runtime?.id) {
        return;
    }

    // Try to inject button on every mutation (debounced effectively by the check inside)
    injectMuteButton();

    for (const mutation of mutations) {
        if (mutation.type === 'childList') {
            for (const node of mutation.addedNodes) {
                if (node.nodeType !== Node.ELEMENT_NODE) continue;

                // The user wants to trigger ONLY when the footer with thumb_up/thumb_down appears.
                // Structure: <div class="turn-footer ..."><button iconname="thumb_up" ...>...</div>

                // Check if the added node IS the button (thumb_up or thumb_down)
                const isThumbButton = (node.matches && (node.matches('button[iconname="thumb_up"]') || node.matches('button[iconname="thumb_down"]')));

                // Check if the added node CONTAINS the button (e.g. the footer div or a parent wrapper)
                const hasThumbButton = (node.querySelector && (node.querySelector('button[iconname="thumb_up"]') || node.querySelector('button[iconname="thumb_down"]')));

                if (isThumbButton || hasThumbButton) {
                    const now = Date.now();
                    if (now - lastPlayedTime > COOLDOWN_MS) {
                        console.log("[AI Studio Sound] Detected completion (Footer/Thumb buttons appeared).");
                        playNotificationSound();
                        lastPlayedTime = now;
                    }
                    return; // Stop processing this batch
                }
            }
        }
    }
}

// Start observing
function init() {
    console.log("[AI Studio Sound] Initializing observer with specific element detection...");
    const observer = new MutationObserver(handleMutation);

    // Observe the body for added nodes (deep watch)
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// Wait for page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
