// content.js

// content.js

// Configuration
const DEBOUNCE_TIME_MS = 2000; // Time to wait after last mutation to consider generation complete
const SELECTOR_CHAT_TURN = 'ms-chat-turn';
const SELECTOR_PROMPT_CHUNK = 'ms-prompt-chunk';

// ChatGPT SVG Paths
const CHATGPT_LIKE_ICON_PATH = "M10.9153 1.83987L11.2942 1.88772L11.4749 1.91507C13.2633 2.24201 14.4107 4.01717 13.9749 5.78225L13.9261 5.95901L13.3987 7.6719C13.7708 7.67575 14.0961 7.68389 14.3792 7.70608C14.8737 7.74486 15.3109 7.82759 15.7015 8.03323L15.8528 8.11819C16.5966 8.56353 17.1278 9.29625 17.3167 10.1475L17.347 10.3096C17.403 10.69 17.3647 11.0832 17.2835 11.5098C17.2375 11.7517 17.1735 12.0212 17.096 12.3233L16.8255 13.3321L16.4456 14.7276C16.2076 15.6001 16.0438 16.2356 15.7366 16.7305L15.595 16.9346C15.2989 17.318 14.9197 17.628 14.4866 17.8408L14.2982 17.9258C13.6885 18.1774 12.9785 18.1651 11.9446 18.1651H7.33331C6.64422 18.1651 6.08726 18.1657 5.63702 18.1289C5.23638 18.0962 4.87565 18.031 4.53936 17.8867L4.39679 17.8203C3.87576 17.5549 3.43916 17.151 3.13507 16.6553L3.013 16.4366C2.82119 16.0599 2.74182 15.6541 2.7044 15.1963C2.66762 14.7461 2.66827 14.1891 2.66827 13.5V11.667C2.66827 10.9349 2.66214 10.4375 2.77569 10.0137L2.83722 9.81253C3.17599 8.81768 3.99001 8.05084 5.01397 7.77639L5.17706 7.73928C5.56592 7.66435 6.02595 7.66799 6.66632 7.66799C6.9429 7.66799 7.19894 7.52038 7.33624 7.2803L10.2562 2.16995L10.3118 2.08792C10.4544 1.90739 10.6824 1.81092 10.9153 1.83987ZM7.33136 14.167C7.33136 14.9841 7.33714 15.2627 7.39386 15.4746L7.42999 15.5918C7.62644 16.1686 8.09802 16.6134 8.69171 16.7725L8.87042 16.8067C9.07652 16.8323 9.38687 16.835 10.0003 16.835H11.9446C13.099 16.835 13.4838 16.8228 13.7903 16.6963L13.8997 16.6465C14.1508 16.5231 14.3716 16.3444 14.5433 16.1221L14.6155 16.0166C14.7769 15.7552 14.8968 15.3517 15.1624 14.378L15.5433 12.9824L15.8079 11.9922C15.8804 11.7102 15.9368 11.4711 15.9769 11.2608C16.0364 10.948 16.0517 10.7375 16.0394 10.5791L16.0179 10.4356C15.9156 9.97497 15.641 9.57381 15.2542 9.31253L15.0814 9.20999C14.9253 9.12785 14.6982 9.06544 14.2747 9.03225C13.8477 8.99881 13.2923 8.99807 12.5003 8.99807C12.2893 8.99807 12.0905 8.89822 11.9651 8.72854C11.8398 8.55879 11.8025 8.33942 11.8646 8.13772L12.6556 5.56741L12.7054 5.36331C12.8941 4.35953 12.216 3.37956 11.1878 3.2178L8.49054 7.93948C8.23033 8.39484 7.81431 8.72848 7.33136 8.88967V14.167ZM3.99835 13.5C3.99835 14.2111 3.99924 14.7044 4.03058 15.0879C4.06128 15.4636 4.11804 15.675 4.19854 15.833L4.26886 15.959C4.44517 16.2466 4.69805 16.4808 5.0003 16.6348L5.13019 16.6905C5.27397 16.7419 5.46337 16.7797 5.74542 16.8028C5.97772 16.8217 6.25037 16.828 6.58722 16.8311C6.41249 16.585 6.27075 16.3136 6.1712 16.0215L6.10968 15.8194C5.99614 15.3956 6.00128 14.899 6.00128 14.167V9.00296C5.79386 9.0067 5.65011 9.01339 5.53741 9.02737L5.3587 9.06057C4.76502 9.21965 4.29247 9.66448 4.09601 10.2412L4.06085 10.3584C4.00404 10.5705 3.99835 10.8493 3.99835 11.667V13.5Z";
const CHATGPT_SHARE_ICON_PATH = "M2.66821 12.6663V12.5003C2.66821 12.1331 2.96598 11.8353 3.33325 11.8353C3.70052 11.8353 3.99829 12.1331 3.99829 12.5003V12.6663C3.99829 13.3772 3.9992 13.8707 4.03052 14.2542C4.0612 14.6298 4.11803 14.8413 4.19849 14.9993L4.2688 15.1263C4.44511 15.4137 4.69813 15.6481 5.00024 15.8021L5.13013 15.8577C5.2739 15.9092 5.46341 15.947 5.74536 15.97C6.12888 16.0014 6.62221 16.0013 7.33325 16.0013H12.6663C13.3771 16.0013 13.8707 16.0014 14.2542 15.97C14.6295 15.9394 14.8413 15.8825 14.9993 15.8021L15.1262 15.7308C15.4136 15.5545 15.6481 15.3014 15.802 14.9993L15.8577 14.8695C15.9091 14.7257 15.9469 14.536 15.97 14.2542C16.0013 13.8707 16.0012 13.3772 16.0012 12.6663V12.5003C16.0012 12.1332 16.2991 11.8355 16.6663 11.8353C17.0335 11.8353 17.3313 12.1331 17.3313 12.5003V12.6663C17.3313 13.3553 17.3319 13.9124 17.2952 14.3626C17.2624 14.7636 17.1974 15.1247 17.053 15.4613L16.9866 15.6038C16.7211 16.1248 16.3172 16.5605 15.8215 16.8646L15.6038 16.9866C15.227 17.1786 14.8206 17.2578 14.3625 17.2952C13.9123 17.332 13.3553 17.3314 12.6663 17.3314H7.33325C6.64416 17.3314 6.0872 17.332 5.63696 17.2952C5.23642 17.2625 4.87552 17.1982 4.53931 17.054L4.39673 16.9866C3.87561 16.7211 3.43911 16.3174 3.13501 15.8216L3.01294 15.6038C2.82097 15.2271 2.74177 14.8206 2.70435 14.3626C2.66758 13.9124 2.66821 13.3553 2.66821 12.6663ZM9.33521 12.5003V4.9388L7.13696 7.13704C6.87732 7.39668 6.45625 7.39657 6.19653 7.13704C5.93684 6.87734 5.93684 6.45631 6.19653 6.19661L9.52954 2.86263L9.6311 2.77962C9.73949 2.70742 9.86809 2.66829 10.0002 2.66829C10.1763 2.66838 10.3454 2.73819 10.47 2.86263L13.804 6.19661C14.0633 6.45628 14.0634 6.87744 13.804 7.13704C13.5443 7.39674 13.1222 7.39674 12.8625 7.13704L10.6653 4.93977V12.5003C10.6651 12.8673 10.3673 13.1652 10.0002 13.1654C9.63308 13.1654 9.33538 12.8674 9.33521 12.5003Z";

const SITE_AI_STUDIO = 'ai_studio';
const SITE_CHATGPT = 'chatgpt';

function getSite() {
    if (window.location.hostname.includes('aistudio.google.com')) return SITE_AI_STUDIO;
    if (window.location.hostname.includes('chatgpt.com') || window.location.hostname.includes('openai.com')) return SITE_CHATGPT;
    return null;
}

const currentSite = getSite();

let mutationTimer = null;
let isGenerating = false;
let audioContext = null;

// State
let isMuted = false;
let volume = 1.0;
let selectedSound = 'spirit_orb'; // 'spirit_orb', 'achievement', 'custom'
let customSoundData = null; // Base64 string

// Load settings from storage
function loadSettings() {
    if (!chrome.runtime?.id) return;
    chrome.storage.local.get(['volume', 'customSound', 'isMuted', 'selectedSound'], (result) => {
        if (result.volume !== undefined) volume = result.volume;
        if (result.customSound) customSoundData = result.customSound;
        if (result.isMuted !== undefined) isMuted = result.isMuted;
        if (result.selectedSound) selectedSound = result.selectedSound;
        updateButtonIcon();
    });
}

// Save settings
function saveSettings() {
    if (!chrome.runtime?.id) return;
    chrome.storage.local.set({
        volume: volume,
        customSound: customSoundData,
        isMuted: isMuted,
        selectedSound: selectedSound
    });
}

// SVG Icons
const ICON_VOLUME_UP = '<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24" fill="currentColor"><path d="M560-131v-82q90-26 145-100t55-168q0-94-55-168T560-749v-82q124 28 202 125.5T840-481q0 127-78 224.5T560-131ZM120-360v-240h160l200-200v640L280-360H120Zm440 40v-322q47 22 73.5 66t26.5 96q0 51-26.5 94.5T560-320ZM400-606l-86 86H200v80h114l86 86v-252ZM300-480Z"/></svg>';
const ICON_VOLUME_OFF = '<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24" fill="currentColor"><path d="M792-56 671-177q-25 16-53 27.5T560-131v-82q14-5 27.5-10t25.5-12L480-368v208L280-360H120v-240h128L56-792l56-56 736 736-56 56Zm-8-232-58-58q17-31 25.5-65t8.5-70q0-94-55-168T560-749v-82q124 28 202 125.5T840-481q0 53-14.5 102T784-288ZM650-422l-90-90v-130q47 22 73.5 66t26.5 96q0 15-2.5 29.5T650-422ZM480-592 376-696l104-104v208Zm-80 238v-94l-72-72H200v80h114l86 86Zm-36-130Z"/></svg>';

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
            console.log("[StudioBell] Audio unlocked successfully.");
            audio.pause();
            audioUnlockDone = true;
            // Remove listeners
            document.removeEventListener('click', unlockAudio);
            document.removeEventListener('keydown', unlockAudio);
            document.removeEventListener('touchstart', unlockAudio);
            document.removeEventListener('focus', unlockAudio);
        }).catch((e) => {
            console.log("[StudioBell] Audio unlock attempt failed (expected if no interaction yet):", e);
        });
    }
}

// Listen for interaction to unlock audio
document.addEventListener('click', unlockAudio);
document.addEventListener('keydown', unlockAudio);
document.addEventListener('touchstart', unlockAudio);
document.addEventListener('focus', unlockAudio, true);

function playNotificationSound() {
    if (isMuted) {
        console.log("[StudioBell] Muted. Skipping sound.");
        return;
    }

    try {
        let audio;

        if (selectedSound === 'custom' && customSoundData) {
            console.log("[StudioBell] Playing custom sound.");
            audio = new Audio(customSoundData);
        } else if (selectedSound === 'achievement') {
            const soundUrl = chrome.runtime.getURL("AchievmentSound1.ogg");
            console.log("[StudioBell] Playing Achievement sound.");
            audio = new Audio(soundUrl);
        } else {
            // Default to spirit orb
            const soundUrl = chrome.runtime.getURL("spirit_orb.mp3");
            console.log("[StudioBell] Playing default Spirit Orb MP3.");
            audio = new Audio(soundUrl);
        }

        audio.volume = volume;

        const playPromise = audio.play();

        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.error("[StudioBell] Audio playback failed details:", {
                    name: error.name,
                    message: error.message,
                    code: error.code
                });

                if (error.name === 'NotAllowedError') {
                    console.warn("[StudioBell] Autoplay blocked. User interaction required. Please click somewhere on the page.");
                } else if (error.name === 'NotSupportedError') {
                    console.error("[StudioBell] Audio format not supported or file not found.");
                }
            });
        }
    } catch (e) {
        if (e.message && e.message.includes('Extension context invalidated')) {
            console.log("[StudioBell] Extension context invalidated. Please refresh the page.");
        } else {
            console.error("[StudioBell] Error playing sound:", e);
        }
    }
}

function updateButtonIcon() {
    const btn = document.getElementById('ai-studio-sound-settings-btn');
    if (btn) {
        // Use SVG for the main button too if needed, but for now let's stick to text if it works on AI Studio, 
        // but for ChatGPT we might need SVG. 
        // Actually, let's check if we are on ChatGPT.
        if (currentSite === SITE_CHATGPT) {
            btn.innerHTML = isMuted ?
                '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>' :
                '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';
        } else {
            btn.innerHTML = isMuted ? 'volume_off' : 'volume_up';
        }

        btn.style.color = isMuted ? '#9aa0a6' : '#1a73e8';
        if (currentSite === SITE_CHATGPT) btn.style.color = '#8e8ea0';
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
    modal.style.textAlign = 'left'; // Reset text align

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
    header.style.alignItems = 'center';
    header.innerText = 'Sound Settings';

    const closeBtn = document.createElement('span');
    closeBtn.innerText = '✕';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.fontSize = '16px';
    closeBtn.onclick = () => modal.remove();
    header.appendChild(closeBtn);
    modal.appendChild(header);

    // Volume & Mute Row
    const volMuteRow = document.createElement('div');
    volMuteRow.style.marginBottom = '15px';
    volMuteRow.style.display = 'flex';
    volMuteRow.style.alignItems = 'center';
    volMuteRow.style.gap = '10px';
    volMuteRow.style.backgroundColor = '#f8f9fa';
    volMuteRow.style.padding = '8px 12px';
    volMuteRow.style.borderRadius = '20px'; // More rounded like the screenshot
    volMuteRow.style.border = '1px solid #dadce0';

    // Mute Button (Icon) - Now on the left
    const muteBtn = document.createElement('span');
    // muteBtn.className = 'material-symbols-outlined notranslate'; // Removed class to avoid font dependency
    muteBtn.innerHTML = isMuted ? ICON_VOLUME_OFF : ICON_VOLUME_UP;
    muteBtn.style.cursor = 'pointer';
    muteBtn.style.color = '#5f6368';
    muteBtn.style.display = 'flex'; // Ensure SVG centers
    muteBtn.style.alignItems = 'center';
    muteBtn.style.justifyContent = 'center';
    // muteBtn.style.fontSize = '24px'; // Not needed for SVG
    muteBtn.style.userSelect = 'none';
    muteBtn.title = isMuted ? 'Unmute' : 'Mute';

    muteBtn.onclick = () => {
        if (isMuted) {
            // Unmute
            isMuted = false;
            if (volume <= 0) volume = 1.0; // Restore to default if it was 0
            volSlider.value = volume;
            muteBtn.innerHTML = ICON_VOLUME_UP;
        } else {
            // Mute
            isMuted = true;
            volSlider.value = 0; // Visually set to 0
            muteBtn.innerHTML = ICON_VOLUME_OFF;
        }
        updateButtonIcon();
        saveSettings();
    };

    // Volume Slider Container
    const volContainer = document.createElement('div');
    volContainer.style.flex = '1';
    volContainer.style.display = 'flex';
    volContainer.style.alignItems = 'center';

    const volSlider = document.createElement('input');
    volSlider.type = 'range';
    volSlider.min = '0';
    volSlider.max = '1';
    volSlider.step = '0.1';
    volSlider.value = isMuted ? 0 : volume;
    volSlider.style.width = '100%';
    volSlider.style.cursor = 'pointer';
    volSlider.style.height = '4px';
    volSlider.style.accentColor = '#1a73e8'; // Blue accent

    volSlider.oninput = (e) => {
        const newVol = parseFloat(e.target.value);

        if (newVol === 0) {
            isMuted = true;
            muteBtn.innerHTML = ICON_VOLUME_OFF;
        } else {
            volume = newVol; // Only update volume if > 0
            if (isMuted) {
                isMuted = false;
                muteBtn.innerHTML = ICON_VOLUME_UP;
            }
        }
        saveSettings();
    };

    volContainer.appendChild(volSlider);

    volMuteRow.appendChild(muteBtn);
    volMuteRow.appendChild(volContainer);

    modal.appendChild(volMuteRow);

    // Sound Selection
    const soundRow = document.createElement('div');
    soundRow.style.marginBottom = '10px';
    soundRow.innerText = 'Sound:';

    const soundSelect = document.createElement('select');
    soundSelect.style.width = '100%';
    soundSelect.style.marginTop = '5px';
    soundSelect.style.padding = '8px';
    soundSelect.style.borderRadius = '4px';
    soundSelect.style.border = '1px solid #dadce0';
    soundSelect.style.backgroundColor = '#fff';
    soundSelect.style.fontSize = '14px';
    soundSelect.style.color = '#333';
    soundSelect.style.outline = 'none';

    soundSelect.onfocus = () => soundSelect.style.borderColor = '#1a73e8';
    soundSelect.onblur = () => soundSelect.style.borderColor = '#dadce0';

    const options = [
        { value: 'spirit_orb', text: 'Spirit Orb (Default)' },
        { value: 'achievement', text: 'Achievement Sound' },
        { value: 'custom', text: 'Custom Sound' }
    ];

    options.forEach(opt => {
        const option = document.createElement('option');
        option.value = opt.value;
        option.text = opt.text;
        if (selectedSound === opt.value) option.selected = true;
        soundSelect.appendChild(option);
    });

    soundSelect.onchange = (e) => {
        selectedSound = e.target.value;
        saveSettings();

        // Show/Hide file input based on selection
        fileRow.style.display = selectedSound === 'custom' ? 'block' : 'none';
    };
    soundRow.appendChild(soundSelect);
    modal.appendChild(soundRow);

    // File Upload (Conditional)
    const fileRow = document.createElement('div');
    fileRow.style.marginBottom = '10px';
    fileRow.style.display = selectedSound === 'custom' ? 'block' : 'none';
    fileRow.innerText = 'Upload Custom Sound (MP3/WAV):';
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'audio/*';
    fileInput.style.marginTop = '5px';
    fileInput.style.width = '100%';
    fileInput.style.padding = '5px';
    fileInput.style.fontSize = '13px';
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
    resetBtn.style.width = '100%';
    resetBtn.style.padding = '8px 16px';
    resetBtn.style.marginTop = '10px';
    resetBtn.style.cursor = 'pointer';
    resetBtn.style.backgroundColor = '#ffffff';
    resetBtn.style.border = '1px solid #dadce0';
    resetBtn.style.borderRadius = '4px';
    resetBtn.style.color = '#1a73e8';
    resetBtn.style.fontWeight = '500';
    resetBtn.style.fontSize = '14px';
    resetBtn.style.transition = 'background-color 0.2s';

    resetBtn.onmouseover = () => {
        resetBtn.style.backgroundColor = '#f8f9fa';
        resetBtn.style.borderColor = '#d2e3fc';
    };
    resetBtn.onmouseout = () => {
        resetBtn.style.backgroundColor = '#ffffff';
        resetBtn.style.borderColor = '#dadce0';
    };

    resetBtn.onclick = () => {
        customSoundData = null;
        volume = 1.0;
        isMuted = false;
        selectedSound = 'spirit_orb';

        volSlider.value = 1.0;
        // Update mute button state
        muteBtn.innerHTML = ICON_VOLUME_UP;
        muteBtn.style.color = '#5f6368';
        muteBtn.title = 'Mute';

        soundSelect.value = 'spirit_orb';
        fileRow.style.display = 'none';
        fileInput.value = '';
        updateButtonIcon();
        saveSettings();
        // alert('Reset to default sound.'); // Optional: remove alert for smoother UX? User kept it in previous versions. I'll keep it or maybe remove it if it's annoying. Let's keep it for now but maybe make it less intrusive? No, let's just keep the logic working.
        // Actually, let's remove the alert as it's a bit jarring, but the user didn't ask to remove it. I'll stick to the previous behavior to be safe.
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

    if (currentSite === SITE_AI_STUDIO) {
        injectMuteButtonAIStudio();
    } else if (currentSite === SITE_CHATGPT) {
        // Sound Logic
        let audioUnlockDone = false;

        function unlockAudio() {
            if (audioUnlockDone) return;
            if (!chrome.runtime?.id) return; // Fix: Check for valid context

            // Try to play a silent sound to unlock the audio engine
            const soundUrl = chrome.runtime.getURL("spirit_orb.mp3");
            const audio = new Audio(soundUrl);
            audio.volume = 0;

            const p = audio.play();
            if (p !== undefined) {
                p.then(() => {
                    console.log("[StudioBell] Audio unlocked successfully.");
                    audio.pause();
                    audioUnlockDone = true;
                    // Remove listeners
                    document.removeEventListener('click', unlockAudio);
                    document.removeEventListener('keydown', unlockAudio);
                    document.removeEventListener('touchstart', unlockAudio);
                    document.removeEventListener('focus', unlockAudio);
                }).catch((e) => {
                    console.log("[StudioBell] Audio unlock attempt failed (expected if no interaction yet):", e);
                });
            }
        }
        // Add event listeners to attempt audio unlock on user interaction
        document.addEventListener('click', unlockAudio, { once: true });
        document.addEventListener('keydown', unlockAudio, { once: true });
        document.addEventListener('touchstart', unlockAudio, { once: true });
        document.addEventListener('focus', unlockAudio, { once: true });

        injectMuteButtonChatGPT();
    }
}

function injectMuteButtonAIStudio() {
    // Find the "compare_arrows" icon
    const spans = document.querySelectorAll('span.material-symbols-outlined, span.ms-button-icon-symbol');
    let targetSpan = null;

    for (const span of spans) {
        if (span.textContent.trim() === 'compare_arrows' || span.innerText.trim() === 'compare_arrows') {
            targetSpan = span;
            break;
        }
    }

    if (targetSpan) {
        const container = targetSpan.parentElement;
        if (container) {
            if (container.parentElement && container.parentElement.querySelector('#ai-studio-sound-settings-btn')) return;
            createAndInjectButton(container, 'afterend');
        }
    }
}

function injectMuteButtonChatGPT() {
    // Look for the Share icon SVG
    // The path is very specific, so we can search for it directly
    const paths = document.querySelectorAll(`path[d="${CHATGPT_SHARE_ICON_PATH}"]`);

    for (const path of paths) {
        const svg = path.closest('svg');
        if (svg) {
            // The share button is likely a button or a div wrapping the SVG
            // Usually in ChatGPT: button > div > svg OR button > svg
            const button = svg.closest('button');
            if (button) {
                // Check if we already injected in this container (parent of button)
                // We want to inject BEFORE the share button.
                // The button is usually in a flex container.
                if (button.parentElement && button.parentElement.querySelector('#ai-studio-sound-settings-btn')) return;

                // Inject BEFORE the share button
                createAndInjectButton(button, 'beforebegin', true);
                return; // Only inject once
            }
        }
    }
}

function createAndInjectButton(targetElement, position = 'afterend', isChatGPT = false) {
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
    settingsBtn.style.color = isMuted ? '#5f6368' : '#1a73e8';

    if (isChatGPT) {
        // Adjust styles for ChatGPT to look native
        settingsBtn.className = ''; // Remove AI Studio classes
        settingsBtn.style.marginLeft = '0px'; // Reset margin
        settingsBtn.style.marginRight = '8px'; // Add right margin since we are on the left
        settingsBtn.style.display = 'flex';
        settingsBtn.style.alignItems = 'center';
        settingsBtn.style.justifyContent = 'center';
        settingsBtn.style.color = 'currentColor'; // Inherit color to match siblings
        settingsBtn.style.borderRadius = '8px'; // More rounded corners
        settingsBtn.style.padding = '6px 12px'; // Larger horizontal padding
        settingsBtn.style.transition = 'background-color 0.2s, color 0.2s';

        // Fixed height to match siblings, but flexible width
        settingsBtn.style.height = '32px';
        settingsBtn.style.boxSizing = 'border-box';

        // Color logic: Always grey/white, no blue.
        settingsBtn.style.color = '#b4b4b4';

        // Hover effect
        settingsBtn.onmouseenter = () => {
            settingsBtn.style.backgroundColor = 'rgba(236, 236, 241, 0.1)'; // Light hover effect
            settingsBtn.style.color = '#ececf1'; // Brighter text on hover
        };
        settingsBtn.onmouseleave = () => {
            settingsBtn.style.backgroundColor = 'transparent';
            settingsBtn.style.color = '#b4b4b4'; // Back to normal
        };

        settingsBtn.innerHTML = isMuted ?
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>' :
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';
    }

    settingsBtn.onclick = (e) => {
        e.stopPropagation();
        e.preventDefault();
        createSettingsModal();
    };

    if (position === 'afterend') {
        targetElement.insertAdjacentElement('afterend', settingsBtn);
    } else if (position === 'beforebegin') {
        targetElement.insertAdjacentElement('beforebegin', settingsBtn);
    } else {
        targetElement.appendChild(settingsBtn);
    }

    console.log(`[StudioBell] Settings button injected successfully (${currentSite}).`);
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

    if (currentSite === SITE_AI_STUDIO) {
        handleMutationAIStudio(mutations);
    } else if (currentSite === SITE_CHATGPT) {
        handleMutationChatGPT(mutations);
    }
}

function handleMutationAIStudio(mutations) {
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
                    triggerSound();
                    return; // Stop processing this batch
                }
            }
        }
    }
}

function handleMutationChatGPT(mutations) {
    for (const mutation of mutations) {
        if (mutation.type === 'childList') {
            for (const node of mutation.addedNodes) {
                if (node.nodeType !== Node.ELEMENT_NODE) continue;

                // Look for the Like icon SVG
                const hasLikeIcon = node.querySelector && node.querySelector(`path[d="${CHATGPT_LIKE_ICON_PATH}"]`);
                // Or if the node itself is the path (unlikely but possible)
                const isLikeIcon = node.matches && node.matches(`path[d="${CHATGPT_LIKE_ICON_PATH}"]`);

                if (hasLikeIcon || isLikeIcon) {
                    console.log("[StudioBell] ChatGPT Like icon detected.");
                    triggerSound();
                    return;
                }
            }
        }
    }
}

function triggerSound() {
    const now = Date.now();
    if (now - lastPlayedTime > COOLDOWN_MS) {
        console.log("[StudioBell] Detected completion.");
        playNotificationSound();
        lastPlayedTime = now;
    }
}

// Start observing
function init() {
    console.log(`[StudioBell] Initializing observer for ${currentSite}...`);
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
