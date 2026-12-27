
# BreathQuest — The Breathing Adventure

A camera-powered breathing adventure built with Electron, JavaScript, and the Presage SmartSpectra SDK.

BreathQuest transforms live breathing signals into an interactive forest exploration experience. As valid breathing measurements arrive, the journey progresses, the forest responds, and the Forest Guardian awakens.

## Features

- Live breathing-rate measurements using Presage SmartSpectra.
- Interactive forest exploration with two progression stages.
- Forest Guardian appearance and awakening animations.
- Breathing-responsive energy orb and character effects.
- Live breathing-rate visualization.
- Optional Cardio and Face metric modules.
- Camera preview and SDK validation feedback.
- Start, Stop, Reset, and Play Again controls.
- Reduced-motion support.

## How It Works

1. Launch BreathQuest and grant camera permission.
2. Start your journey.
3. SmartSpectra processes the live camera stream and provides breathing measurements.
4. Valid live breathing samples advance the game.
5. Breathing-rate values influence the visual energy effects.
6. At 50% progress, the Forest Guardian appears.
7. At 100%, the journey is completed and the measurement session stops.

**Gameplay note:** Progress is based on elapsed time between valid live breathing samples. Breathing rate influences visual effects; it does not directly determine progress. The displayed exploration distance is fictional game-world distance.

## Technology Stack

- Electron
- JavaScript
- HTML5 and CSS3
- Presage SmartSpectra Node.js SDK
- Chart.js
- esbuild
- Node.js and npm

## Project Structure

```text
breathquest-app/
├── build/
├── dist/
├── index.html
├── main.js
├── renderer.js
├── styles.css
├── package.json
├── package-lock.json
├── .env.example
└── README.md
```

## Prerequisites

- Windows 10/11 (currently tested platform)
- Node.js and npm
- A valid Presage SmartSpectra API key with breathing-metric access
- A working camera

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd breathquest-app
```

Install dependencies:

```bash
npm install
```

Create your local environment file:

```powershell
Copy-Item .env.example .env
```

Add your own authorized Presage API key to `.env`:

```env
PRESAGE_API_KEY=YOUR_PRESAGE_API_KEY_HERE
```

Start the application:

```bash
npm start
```

Never commit or publish `.env` or your API key.

## Build

Build the renderer:

```bash
npm run build
```

Build the Windows installer:

```bash
npm run dist:win
```

The Windows installer is generated in the `dist/` directory.

## SmartSpectra Integration

BreathQuest integrates the Presage SmartSpectra SDK through Electron's main and renderer processes.

- The main process configures the SDK IPC bridge and preload.
- The renderer initializes `SmartSpectraSDK`.
- The SDK processes the camera stream for the requested metrics.
- Processing, validation, metrics, and error events update the application.
- Metric messages are decoded using the SDK messages package.
- Live breathing measurements update the game interface.

SDK telemetry is disabled using `enableTelemetry: false`.

## Privacy and Camera Permissions

BreathQuest requires camera access to obtain live breathing measurements.

- Camera permission is required to use the breathing experience.
- Camera frames are processed through the Presage SmartSpectra SDK service.
- SDK telemetry is disabled in the application configuration.
- BreathQuest does not intentionally save camera recordings or measurement history as files.
- Consult Presage's current privacy policy and SDK terms for details about server-side processing, retention, and data handling.

Do not publish API keys, camera recordings, or personal measurement data.

## Troubleshooting

**API key unavailable**
- Confirm `.env` exists in the project root.
- Check that `PRESAGE_API_KEY` is configured correctly.
- Restart the application after changing `.env`.

**Camera unavailable**
- Check Windows camera privacy settings.
- Close other applications using the camera.
- Restart BreathQuest and grant camera permission.

**Native SDK loading error**
- Run `npm install`.
- Verify the SmartSpectra SDK and platform-specific runtime packages.
- For packaged Windows builds, verify that native runtime files exist under the application's resources directory.

## Safety Notice

BreathQuest is an experimental entertainment experience, not a medical device. It does not diagnose, monitor, or treat medical conditions. Breathe naturally and stop if you feel uncomfortable.

## Project Information

**Project:** BreathQuest - The Breathing Adventure  
**Developer:** Ekram Zafar  
**Challenge:** Presage SmartSpectra SDK Challenge

- GitHub: https://github.com/ekramzafar
- LinkedIn: https://www.linkedin.com/in/ekram-zafar-822067291/
