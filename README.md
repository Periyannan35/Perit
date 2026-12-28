# PeRit

**Hear the details. Feel the music.**

PeRit is a browser-based audio studio for playing music you already have, shaping its sound, visualizing playback, and exporting a processed copy.

<p align="center">
  <a href="./studio/index.html"><strong>Launch the Studio</strong></a>
  &nbsp;·&nbsp;
  <a href="./index.html">Visit the Landing Page</a>
  &nbsp;·&nbsp;
  <a href="#quick-start">Run PeRit Locally</a>
</p>

<p align="center">
  <img src="./assets/readme/perit-studio-desktop.png" alt="PeRit desktop player with its audio visualizer and playback controls" width="100%">
</p>

<p align="center"><sub>PeRit Studio · desktop</sub></p>

---

## PeRit at a glance

- **Play local music** in a responsive browser-based studio.
- **Shape the sound** with EQ, presets, and real-time audio effects.
- **Visualize playback** with four modes, or turn the visualizer off.
- **Export a processed copy** as a 16-bit WAV file.
- **Keep audio on your device.** PeRit does not upload your selected music to an audio-processing server.

PeRit is not a streaming service and does not include a music catalog. Choose audio files from your device to get started.

## Typical music apps vs. PeRit

Music products vary, so this is a comparison of focus—not a claim about every player.

| | Typical music or streaming app | PeRit |
| --- | --- | --- |
| **Main focus** | Playing a catalog, library, or playlist | Playing local files and shaping their sound |
| **Sound controls** | Features vary by app and device | Three-band EQ, listening presets, and real-time effects |
| **Visuals** | Availability and style vary | Bars, Wave, Circle, and Liquid visualizers |
| **Processed output** | Export options vary | Render a separate WAV copy; the original file is not overwritten |
| **Audio handling** | Depends on the product | Selected audio is processed in your browser, not uploaded to a PeRit server |

## What you can do

### Play your music

Choose files from your device or drag them into the library. Build a playlist, then use playback controls for seeking, volume, speed, shuffle, and repeat.

### Shape the sound

Adjust Bass, Mids, and Treble; start from the Earphones, Bass Boost, Vocals, or Flat preset; and enable optional enhancements while listening. Use **A/B** to compare the enhanced sound with the original.

**Starting defaults:** Earphone tuning and Dynamic Compressor are on, and Reverb Mix is set to **70%**. Clarity, Bass enhancement, Spatial audio, Output limiter, and High-pass filter are off. Change any setting at any time.

### Watch the music

Choose **Bars**, **Wave**, **Circle**, or **Liquid**. The visualizer can be turned off independently while audio keeps playing. Liquid uses WebGL and may perform differently across devices.

### Export a new file

Render the processed audio as a 16-bit WAV file. Export creates a separate file and leaves your source track unchanged.

### Make the studio yours

Use Dark, Light, or Universe themes, save preferences in your browser, open the floating mini player on supported desktop browsers, and install PeRit as a web app where supported.

## Screenshots

<table>
  <tr>
    <td align="center" width="36%">
      <img src="./assets/readme/perit-studio-mobile.png" alt="PeRit Studio on a phone, showing playback controls and the local music library" width="100%">
    </td>
    <td align="center" width="64%">
      <img src="./assets/readme/perit-processing.png" alt="PeRit advanced processing controls, with Reverb Mix at 70% and Dynamic Compressor enabled" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center"><sub>Mobile studio</sub></td>
    <td align="center"><sub>Advanced processing</sub></td>
  </tr>
</table>

## Quick start

### Requirements

- A current browser with Web Audio and Canvas support.
- Python 3, or another local HTTP server.
- HTTPS or `localhost` for service workers and installable PWA features.

### Run on Windows

In PowerShell, clone the repository and start a local server:

```powershell
git clone https://github.com/Periyannan35/Perit.git
Set-Location Perit
python -m http.server 8080
```

Open PeRit in your browser:

- **Studio:** [http://localhost:8080/studio/index.html](http://localhost:8080/studio/index.html)
- **Landing page:** [http://localhost:8080/](http://localhost:8080/)

PeRit is a static web app. There is no package installation, build, or backend setup. Use a local server instead of opening the HTML files directly so browser features work as expected.

## How PeRit works

PeRit runs in the browser using standard web technologies:

- **HTML, CSS, and JavaScript** provide the landing page and studio UI.
- **Web Audio API** powers playback, EQ, effects, and WAV rendering.
- **Canvas** draws the visualizer modes; **WebGL** is used for Liquid.
- **Local browser storage** keeps preferences between visits.
- A **service worker** can cache the app shell for return visits and supported offline use.

The studio also loads GSAP and Three.js from cdnjs for interface animation and the Liquid visualizer. Those library requests may require an internet connection until the dependencies are available in the browser cache.

## Privacy and audio files

Selected tracks are decoded, processed, and exported locally in your browser. PeRit does not upload your music to an audio-processing backend. Your source files remain unchanged; preferences are stored in your browser.

As noted above, the studio requests optional JavaScript libraries from cdnjs. Those requests are separate from your music files.

## Browser support and limitations

- Audio format support depends on the browser and operating system. MP3 and WAV are common; other formats vary.
- Liquid requires WebGL. If it is unavailable or slow on your device, use Bars, Wave, or Circle—or turn the visualizer off.
- PWA installation and service-worker features require HTTPS or `localhost`.
- The floating mini player is available only in supported desktop browsers.
- Audio enhancement changes playback and export; it cannot restore audio information lost through compression.

## Keyboard shortcuts

Shortcuts work while the page is focused and you are not typing in a field.

| Key | Action |
| --- | --- |
| `Space` | Play or pause |
| `Left` / `Right` | Seek backward or forward 5 seconds |
| `Up` / `Down` | Increase or decrease volume |
| `M` | Mute or unmute |
| `N` / `P` | Next or previous track |
| `L` | Cycle repeat mode |
| `S` | Toggle shuffle |
| `A` | Toggle A/B comparison |
| `1`–`4` | Select Earphones, Bass Boost, Vocals, or Flat |
| `F` | Toggle fullscreen visualizer |
| `?` | Open keyboard shortcuts |
| `Esc` | Close a dialog or exit fullscreen |

## Project structure

| Path | Purpose |
| --- | --- |
| [`index.html`](./index.html) | Product landing page |
| [`studio/index.html`](./studio/index.html) | Audio studio markup and entry point |
| [`studio/app.js`](./studio/app.js) | App state, playback UI, and saved preferences |
| [`studio/audio-engine.js`](./studio/audio-engine.js) | Web Audio graph, effects, presets, and WAV export |
| [`studio/visualizer.js`](./studio/visualizer.js) | Canvas visualizers and rendering lifecycle |
| [`studio/scene.js`](./studio/scene.js) | WebGL Liquid visualizer |
| [`studio/style.css`](./studio/style.css) | Studio layout, components, and themes |
| [`studio/manifest.webmanifest`](./studio/manifest.webmanifest) | Progressive Web App metadata |
| [`studio/sw.js`](./studio/sw.js) | Service worker and app-shell caching |
| [`assets/readme/`](./assets/readme/) | README screenshots |

## License

This repository does not currently include a license file. Do not assume permission to reuse or redistribute the project until a license is added or the repository owner grants permission.
