# AI Studio Sound Notification

This Chrome extension plays a sound notification when Google AI Studio finishes generating a response.

## Installation

1.  Open Chrome and navigate to `chrome://extensions`.
2.  Enable **Developer mode** in the top right corner.
3.  Click **Load unpacked**.
4.  Select the `Aistudio` directory (where this README is located).

## Usage

1.  Go to [https://aistudio.google.com/](https://aistudio.google.com/).
2.  Run a prompt.
3.  When the AI finishes generating (detected by a pause in updates), you will hear a notification sound.

## Troubleshooting

-   **No sound?** Ensure you have interacted with the page (clicked somewhere) at least once, as browsers block autoplaying audio until user interaction.
-   **Sound plays too early/late?** The extension uses a 2-second "silence" timer to decide when generation is done. If the AI pauses for long periods, it might trigger early.
