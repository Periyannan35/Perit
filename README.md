<div align="center">

<p>
  <img src="./assets/readme/perit-logo.svg" width="128" alt="PeRit logo">
</p>

<h1>PeRit</h1>

<p>
  <strong>Perfect Ritardando</strong><br>
  <em>Hear the details. Feel the music.</em>
</p>

<p>A browser-based audio studio for your music, your sound, and your visual style.</p>

<p>
  <a href="#how-perit-works"><img src="https://img.shields.io/badge/App-Static-1668dc.svg" alt="Static web app"></a>
  <a href="#core-capabilities"><img src="https://img.shields.io/badge/Audio-Web_Audio_API-6842c2.svg" alt="Web Audio API"></a>
  <a href="#browser-support"><img src="https://img.shields.io/badge/PWA-Supported-5A0FC8.svg" alt="Progressive Web App supported"></a>
  <a href="https://github.com/Periyannan35/Perit/actions/workflows/ci.yml"><img src="https://github.com/Periyannan35/Perit/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-Apache--2.0-D22128.svg" alt="License: Apache-2.0"></a>
</p>

<p>
  <a href="./studio/index.html"><strong>Open the Studio</strong></a>
  &nbsp;·&nbsp;
  <a href="./index.html">Explore PeRit</a>
  &nbsp;·&nbsp;
  <a href="#run-locally">Run locally</a>
</p>

</div>

<p align="center">
  <img src="./assets/readme/perit-studio-desktop.png" alt="PeRit desktop player with its audio visualizer and playback controls" width="100%">
  <br>
  <sub>PeRit Studio · desktop</sub>
</p>

## Table of contents

- [Getting started](#getting-started)
- [Overview](#overview)
- [Typical music apps vs. PeRit](#typical-music-apps-vs-perit)
- [Core capabilities](#core-capabilities)
- [Typical use cases](#typical-use-cases)
- [Showcase](#showcase)
- [How to use PeRit](#how-to-use-perit)
- [Run locally](#run-locally)
- [How PeRit works](#how-perit-works)
- [Audio engine architecture](#audio-engine-architecture)
- [Privacy and audio handling](#privacy-and-audio-handling)
- [Browser support](#browser-support)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Project structure](#project-structure)
- [Acknowledgments](#acknowledgments)
- [License](#license)

---

## Getting started

| I want to... | Go to |
| --- | --- |
| Learn what PeRit does | [Overview](#overview) |
| Start listening | [How to use PeRit](#how-to-use-perit) |
| Run PeRit on my computer | [Run locally](#run-locally) |
| Explore the code | [Project structure](#project-structure) |

PeRit is a local-first audio player and sound-shaping studio. It works with audio files you choose from your device; it is not a streaming service and does not include a music catalog.

## Overview

Bring in a track, adjust how it sounds, and choose how to visualize playback—all in one responsive browser app. Compare the processed sound with the original using A/B, then export a separate WAV copy when you are ready.

**In short:** local music in, real-time sound control and visuals during playback, optional WAV export at the end. Your original audio file is not overwritten.

## Typical music apps vs. PeRit

Music products differ, so this is a comparison of product focus—not a claim about every music player.

| Area | Typical music or streaming app | PeRit |
| --- | --- | --- |
| **Main focus** | Playing a streaming catalog or music library | Playing local files and shaping their sound |
| **Sound controls** | Vary by app, device, and subscription | Three-band EQ, listening presets, and real-time effects |
| **Visuals** | Availability and style vary | Bars, Wave, Circle, and Liquid visualizers |
| **Compare changes** | Depends on the app | A/B comparison between original and enhanced audio |
| **Processed output** | Export options vary | Render a separate 16-bit WAV file |
| **Audio handling** | Depends on the product | Selected tracks are processed in your browser, not uploaded to a PeRit audio server |

## Core capabilities

| Capability | What it does |
| --- | --- |
| **Local playback and library** | Add files from your device, drag and drop, and manage a playlist. |
| **Equalizer and presets** | Adjust Bass, Mids, and Treble, or start with Earphones, Bass Boost, Vocals, or Flat. |
| **Audio enhancements** | Tune earphone sound, clarity, bass, spatial audio, reverb, stereo width, compression, limiting, and filtering. |
| **A/B comparison** | Switch between the original and enhanced sound while listening. |
| **Four visualizer modes** | Choose Bars, Wave, Circle, or Liquid; turn the visualizer off without stopping playback. |
| **Playback controls** | Seek, change playback speed and volume, shuffle, repeat, and move through the playlist. |
| **WAV export** | Render a separate 16-bit WAV copy with your selected processing. |
| **Personal settings** | Choose a theme, save preferences in your browser, use the floating mini player on supported desktop browsers, or install PeRit as a web app where supported. |

**Starting audio defaults:** Earphone tuning and Dynamic Compressor are on, and Reverb Mix is **70%**. Clarity, Bass enhancement, Spatial audio, Output limiter, and High-pass filter are off. You can change any setting.

## Typical use cases

- **Personalize a track:** adjust the EQ and effects to suit your headphones or listening preference.
- **Listen without animation:** turn off the visualizer while keeping audio playback running.
- **Check a change:** use A/B to compare the enhanced sound with the original.
- **Keep a processed version:** export a new WAV file without changing the source track.

## Showcase

<table>
  <tr>
    <td align="center" width="36%">
      <img src="./assets/readme/perit-studio-mobile.png" width="100%" alt="PeRit Studio on a phone, showing playback controls and the local music library">
    </td>
    <td align="center" width="64%">
      <img src="./assets/readme/perit-processing.png" width="100%" alt="PeRit advanced processing controls, with Reverb Mix at 70% and Dynamic Compressor enabled">
    </td>
  </tr>
  <tr>
    <td align="center"><sub>Mobile studio</sub></td>
    <td align="center"><sub>Advanced processing</sub></td>
  </tr>
</table>

## How to use PeRit

1. **Add music.** In the Studio, select **Add music** in **Your Library**, or drag files into the library area. Supported formats depend on your browser.
2. **Start playback.** Select **Play** and use the timeline to seek. Adjust playback speed and volume with their sliders; use **Shuffle** and **Repeat** as needed.
3. **Shape the sound.** Choose a preset, adjust Bass, Mids, and Treble, and turn enhancements on or off. The starting defaults are listed above.
4. **Compare the result.** Select **A/B** in the player to switch between the original and enhanced sound.
5. **Choose a visualizer.** Select **Bars**, **Wave**, **Circle**, or **Liquid** above the visualization. To hide it, select the visualizer button in the top header. Its label changes between **Turn visualizer off** and **Turn visualizer on**; playback continues either way.
6. **Fine-tune advanced effects.** Expand **Advanced processing** to adjust Reverb Mix or Stereo width and toggle Dynamic Compressor, Output limiter, and High-pass filter.
7. **Export a copy.** Select **Export audio** in the Export panel. PeRit renders a separate 16-bit WAV file; it does not overwrite your original.

You can also change the color theme, open the floating mini player on supported desktop browsers, use fullscreen visualization, or open the keyboard-shortcuts dialog from the header.

### Install as an app (PWA)

PeRit works as a **Progressive Web App** on HTTPS or `localhost` (`studio/manifest.webmanifest` and `studio/sw.js`). On supported browsers such as Chrome and Edge (desktop or Android), use the **Install** button in the Studio header to install PeRit as a standalone app.

- **Same sound quality:** the installed app runs on the exact same browser engine and **Web Audio API**, so EQ, effects, stereo processing, and 16-bit WAV export are identical to the web version.
- **No extra download or backend:** it opens in its own window without browser tabs and keeps all audio processing local on your device.

## Run locally

### Requirements

- A current browser with Web Audio and Canvas support.
- Python 3 or another local HTTP server.
- HTTPS or `localhost` for service workers and installable PWA features.

### Windows (PowerShell)

```powershell
git clone https://github.com/Periyannan35/Perit.git
Set-Location Perit
python -m http.server 8080
```

Then open:

- **Studio:** [http://localhost:8080/studio/index.html](http://localhost:8080/studio/index.html)
- **Landing page:** [http://localhost:8080/](http://localhost:8080/)

The production app is static and does not require npm installation, a build step, or a backend. Use a local server rather than opening the HTML files directly so browser features work as expected.

### Development checks

Node.js is needed only to run the development checks:

```powershell
npm ci
npm test
npm run lint
```

These tools are development-only; they do not add runtime dependencies or change the vanilla browser deployment.

## How PeRit works

- **HTML, CSS, and JavaScript** provide the landing page and studio interface.
- The **Web Audio API** handles playback, EQ, effects, and WAV rendering.
- **Canvas** draws the visualizer modes; **WebGL** powers Liquid.
- **Local browser storage** saves listening preferences.
- A **service worker** can cache the app shell for return visits and supported offline use.

The studio loads GSAP for interface animation and Three.js for the Liquid visualizer from cdnjs. These library requests may need an internet connection until the dependencies are available in the browser cache.

## Audio engine architecture

Playback and offline export use separate `AudioBufferSourceNode`s connected to the same graph design. The original signal has a dry A/B path; the processed path applies headroom, optional high-pass filtering, EQ and enhancements, reverb, mid/side stereo processing, compression, and optional limiting. Real-time analysis taps the final output; offline rendering feeds an `OfflineAudioContext` before WAV encoding.

```mermaid
flowchart TD
    Source["AudioBufferSourceNode<br/>playback or export"] --> Input["Input gain"]
    Input --> Dry["Dry gain<br/>original / A-B path"]
    Input --> Headroom["Automatic headroom gain"]

    Headroom --> HPFDry["High-pass dry"]
    Headroom --> HPF["High-pass BiquadFilter"]
    HPF --> HPFWet["High-pass wet"]
    HPFDry --> HPFMix["High-pass mix"]
    HPFWet --> HPFMix

    HPFMix --> EQ1["Low-shelf EQ"]
    EQ1 --> EQ2["Peaking EQ"]
    EQ2 --> EQ3["High-shelf EQ"]
    EQ3 --> Enhancements["Bass, clarity, and earphone filters"]

    Enhancements --> ReverbDry["Reverb dry"]
    Enhancements --> Convolver["ConvolverNode"]
    Convolver --> ReverbWet["Reverb wet"]
    ReverbDry --> ReverbMix["Reverb mix"]
    ReverbWet --> ReverbMix

    ReverbMix --> StereoIn["Mid/side stereo processor"]
    StereoIn --> Splitter["ChannelSplitterNode"]
    Splitter --> MidSide["Mid/side width and spatial crossfeed"]
    MidSide --> Merger["ChannelMergerNode"]

    Merger --> CompressorDry["Compressor dry"]
    Merger --> Compressor["DynamicsCompressorNode"]
    Compressor --> CompressorWet["Compressor wet"]
    CompressorDry --> CompressorMix["Compressor mix"]
    CompressorWet --> CompressorMix

    CompressorMix --> Processed["Processed gain<br/>A/B path"]
    Processed --> OutputMix["Original / processed mix"]
    Dry --> OutputMix

    OutputMix --> Master["Master gain"]
    Master --> LimiterDry["Limiter dry"]
    Master --> LimiterInput["Limiter input gain"]
    LimiterInput --> WaveShaper["WaveShaperNode"]
    WaveShaper --> LimiterWet["Limiter wet"]
    LimiterDry --> Output["Output gain"]
    LimiterWet --> Output

    Output --> Realtime["AudioContext.destination"]
    Output --> Analyser["Real-time analyser and stereo meters"]
    Analyser --> Visualizer["Canvas / Liquid visualizer"]
    Output --> Offline["OfflineAudioContext.destination"]
    Offline --> WAV["16-bit PCM WAV encoder"]
```

## Privacy and audio handling

Selected tracks are decoded, processed, and exported locally in your browser. PeRit does not upload your music to an audio-processing backend, and your source files remain unchanged. Listening preferences are stored in your browser.

The app does request optional JavaScript libraries from cdnjs. Those requests are separate from your music files.

## Browser support

- Audio format support depends on your browser and operating system. MP3 and WAV are common; other formats vary.
- Liquid requires WebGL. If it is unavailable or performs poorly, switch to Bars, Wave, or Circle—or turn the visualizer off.
- PWA installation and service-worker features require HTTPS or `localhost`.
- The floating mini player is available only in supported desktop browsers.
- Audio enhancement changes playback and export; it cannot restore information lost through compression.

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
| [`assets/readme/`](./assets/readme/) | PeRit logo and README screenshots |
| [`LICENSE`](./LICENSE) | Apache License 2.0 |

## Acknowledgments

PeRit uses [GSAP](https://gsap.com/) for interface animation and [Three.js](https://threejs.org/) for the Liquid visualizer. Both are loaded from cdnjs; see their upstream projects for license details.

## Credits & Contact

- **Designed by:** Vaelqir ([vaelqir.designs@gmail.com](mailto:vaelqir.designs@gmail.com))
- **Contact:** [periyannanmarch@gmail.com](mailto:periyannanmarch@gmail.com)

## License

PeRit is licensed under the [Apache License, Version 2.0](./LICENSE).
Third-party dependencies remain under their respective licenses; see [Acknowledgments](#acknowledgments).
