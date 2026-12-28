<h1 align="center">PeRit</h1>

<p align="center"><strong>Hear the details. Feel the music.</strong></p>

<p align="center">
  A local-first audio studio to shape, visualize, and enjoy your music.
</p>

<p align="center">
  <a href="./studio/index.html"><strong>Open the Studio</strong></a>
  &nbsp;·&nbsp;
  <a href="./index.html">Explore PeRit</a>
  &nbsp;·&nbsp;
  <a href="#get-started">Get started</a>
</p>

<p align="center">
  <img src="./assets/readme/perit-studio-desktop.png" alt="PeRit audio studio running locally in a desktop browser" width="100%">
</p>

<p align="center"><sub>PeRit Studio · desktop view</sub></p>

---

## Contents

- [Meet PeRit](#meet-perit)
- [Explore the experience](#explore-the-experience)
- [Get started](#get-started)
- [Your first listening session](#your-first-listening-session)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Privacy by design](#privacy-by-design)
- [Browser support](#browser-support)
- [Project map](#project-map)
- [License](#license)

## Meet PeRit

PeRit is a local-first audio player and sound-shaping workspace. Bring in music from your device, adjust it with a real-time equalizer and optional processing, and listen with a music-reactive visualizer. When you are happy with the result, render it as a WAV file.

There is no account or upload flow. Playback and audio processing happen in the browser, and your listening preferences can be saved locally by that browser.

### At a glance

| | |
| --- | --- |
| **Input** | Local audio files; playable formats depend on your browser |
| **Sound** | Three-band EQ, listening presets, and optional audio effects |
| **Visuals** | Bars, Wave, Circle, and Liquid modes |
| **Output** | Live playback and uncompressed 16-bit WAV export |
| **Runtime** | Static web app; no package installation or build step |
| **Privacy** | Audio stays on the device; no PeRit upload service |

## Explore the experience

### Sound, shaped in real time

Start with a preset or build your own sound. Tune Bass, Mids, and Treble, then enable only the enhancements you want. Earphone tuning and Dynamic Compressor are enabled by default, with Reverb Mix set to 70%. Clarity, bass, spatial audio, output limiting, and high-pass filtering are opt-in.

Compare the processed signal against the original at any time with **A/B**. The visualizer can also be switched off to reduce rendering without stopping playback.

### A closer look

PeRit adapts to smaller screens, and its advanced controls stay optional until you need them.

<table>
  <tr>
    <td align="center" width="38%">
      <img src="./assets/readme/perit-studio-mobile.png" alt="PeRit Studio displayed on a mobile screen" width="300">
    </td>
    <td align="center" width="62%">
      <img src="./assets/readme/perit-processing.png" alt="PeRit advanced audio processing controls, with reverb at 70% and dynamic compressor enabled" width="600">
    </td>
  </tr>
  <tr>
    <td align="center"><sub>Responsive mobile player</sub></td>
    <td align="center"><sub>Advanced processing controls</sub></td>
  </tr>
</table>

Choose Bars, Wave, Circle, or Liquid to visualize playback. The visualizer can be turned off independently, leaving audio playback available.

### Made for your listening flow

- Build a playlist by choosing files or dragging them into the library.
- Play, pause, seek, change speed and volume, and use shuffle or repeat.
- Use A/B comparison to check your adjustments against the original signal.
- Export a processed track as an uncompressed 16-bit WAV file.
- Choose Dark, Light, or Universe themes.
- Install PeRit as a Progressive Web App in supported browsers.

## Get started

### Requirements

- A modern browser with Web Audio and Canvas support.
- Python 3 or another local HTTP server.
- HTTPS or `localhost` for service-worker and PWA features.

### Run locally

Clone the repository and start the server from its root:

```powershell
git clone https://github.com/Periyannan35/Perit.git
cd Perit
python -m http.server 8080
```

Then open:

- **Studio:** [http://localhost:8080/studio/index.html](http://localhost:8080/studio/index.html)
- **Landing page:** [http://localhost:8080/](http://localhost:8080/)

PeRit is a static app, so no `npm install`, compilation, or bundling is required. Opening the HTML files directly with `file://` may limit browser features; use localhost for local development.

## Your first listening session

1. Open the studio and choose **Add music**, or drag audio files into **Your Library**.
2. Start playback. Choose **Earphones**, **Bass Boost**, **Vocals**, or **Flat**, or adjust the EQ yourself.
3. Open **Enhancements** and enable effects individually. Your changes are applied in real time.
4. Select **A/B** to compare the enhanced sound with the original.
5. Choose a visualizer mode, or turn the visualizer off while keeping playback running.
6. Select **Export audio** to render a WAV file.

Common formats such as MP3, WAV, FLAC, and OGG are supported when the browser can decode them. Actual format support varies by browser and device.

## Keyboard shortcuts

Shortcuts are available while the page is focused and you are not typing into an input:

| Key | Action |
| --- | --- |
| `Space` | Play or pause |
| `Left` / `Right` | Seek backward or forward by 5 seconds |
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

## Privacy by design

PeRit decodes, processes, and exports audio locally in your browser. It does not upload your music to a PeRit backend. The service worker caches only the application shell and optional libraries—not personal music or exported files. Application preferences may be stored in your browser so they can be restored on your next visit.

## Browser support

PeRit uses Web Audio and Canvas. The Liquid mode uses WebGL; availability and rendering performance depend on the browser and device. If Liquid is unavailable or performs poorly, switch to Bars, Wave, or Circle. Audio playback and the other visualizer modes do not require the Liquid scene.

The app shell can be cached for offline use after it has been visited in a compatible browser. Service workers and PWA installation require HTTPS or localhost.

## Project map

| Path | What it contains |
| --- | --- |
| [`index.html`](./index.html) | Product landing page |
| [`studio/index.html`](./studio/index.html) | Audio studio interface |
| [`studio/app.js`](./studio/app.js) | App lifecycle, player controls, and saved preferences |
| [`studio/audio-engine.js`](./studio/audio-engine.js) | Web Audio graph, effects, presets, and WAV rendering |
| [`studio/visualizer.js`](./studio/visualizer.js) | Canvas visualizer modes and rendering lifecycle |
| [`studio/scene.js`](./studio/scene.js) | WebGL Liquid scene |
| [`studio/style.css`](./studio/style.css) | Responsive layout, themes, and component styling |
| [`studio/manifest.webmanifest`](./studio/manifest.webmanifest) | PWA metadata |
| [`studio/sw.js`](./studio/sw.js) | App-shell caching and service-worker updates |
| [`assets/readme/`](./assets/readme/) | README screenshots |

## License

No license file is currently included. Please contact the repository owner for permission before reusing or redistributing this code.
