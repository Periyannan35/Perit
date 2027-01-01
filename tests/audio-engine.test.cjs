"use strict";

const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { runInNewContext } = require("node:vm");

const AudioEngine = require("../studio/audio-engine.js");
const audioEngineSource = readFileSync(
    path.join(__dirname, "..", "studio", "audio-engine.js"),
    "utf8"
);

const presetExpectations = {
    earphone: {
        name: "Wired Earphones",
        eq: [6, 3, 4],
        clarity: false,
        earphone: true,
        bass: false,
        spatial: false,
        reverbMix: 70,
        stereoWidth: 100,
        compressor: true,
        limiter: false,
        hpf: false
    },
    bass: {
        name: "Bass Boost",
        eq: [8, -1, 2],
        clarity: true,
        earphone: false,
        bass: true,
        spatial: false,
        reverbMix: 0,
        stereoWidth: 100,
        compressor: false,
        limiter: true,
        hpf: false
    },
    vocal: {
        name: "Vocal Clarity",
        eq: [-2, 4, 3],
        clarity: true,
        earphone: true,
        bass: false,
        spatial: false,
        reverbMix: 0,
        stereoWidth: 100,
        compressor: false,
        limiter: true,
        hpf: true
    },
    flat: {
        name: "Flat",
        eq: [0, 0, 0],
        clarity: false,
        earphone: false,
        bass: false,
        spatial: false,
        reverbMix: 0,
        stereoWidth: 100,
        compressor: false,
        limiter: false,
        hpf: false
    }
};

test("browser script still registers AudioEngine on window", () => {
    const window = {};

    runInNewContext(audioEngineSource, { window });

    assert.equal(typeof window.AudioEngine, "function");
    assert.deepEqual(
        Array.from(window.AudioEngine.getDefaultSettings().eq),
        [6, 3, 4]
    );
});

test("presets map to their expected EQ and effect settings", () => {
    const presets = AudioEngine.getPresets();

    for (const [key, expected] of Object.entries(presetExpectations)) {
        const preset = presets[key];

        assert.deepEqual(
            Object.fromEntries(
                Object.keys(expected).map(name => [name, preset[name]])
            ),
            expected,
            `${key} preset`
        );
    }
});

test("settings sanitizer clamps EQ bands and reverb mix", () => {
    const engine = new AudioEngine();
    const settings = engine._sanitizeSettings({
        eq: [-25, 6.5, 25],
        reverbMix: 125
    });

    assert.deepEqual(settings.eq, [-20, 6.5, 20]);
    assert.equal(settings.reverbMix, 100);

    const lowerBounds = engine._sanitizeSettings({
        eq: [-20, 0, 20],
        reverbMix: -10
    });

    assert.deepEqual(lowerBounds.eq, [-20, 0, 20]);
    assert.equal(lowerBounds.reverbMix, 0);
});

test("settings sanitizer replaces non-finite EQ and reverb values", () => {
    const engine = new AudioEngine();
    const settings = engine._sanitizeSettings({
        eq: [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY],
        reverbMix: Number.NaN
    });

    assert.deepEqual(settings.eq, [6, 3, 4]);
    assert.equal(settings.reverbMix, 0);
});

test("WAV encoder writes a valid 16-bit PCM header and exact data length", async () => {
    const channels = [
        Float32Array.from([0, -1, 0.5]),
        Float32Array.from([1, -0.5, -1])
    ];
    const audioBuffer = {
        numberOfChannels: channels.length,
        sampleRate: 48000,
        length: channels[0].length,
        getChannelData(channel) {
            return channels[channel];
        }
    };

    const blob = await new AudioEngine()._encodeWAV(
        audioBuffer,
        undefined,
        () => {}
    );
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const view = new DataView(bytes.buffer);
    const readText = (offset, length) => {
        return String.fromCharCode(...bytes.subarray(offset, offset + length));
    };
    const expectedDataSize =
        audioBuffer.length * audioBuffer.numberOfChannels * 2;

    assert.equal(blob.type, "audio/wav");
    assert.equal(bytes.byteLength, 44 + expectedDataSize);
    assert.equal(readText(0, 4), "RIFF");
    assert.equal(view.getUint32(4, true), bytes.byteLength - 8);
    assert.equal(readText(8, 4), "WAVE");
    assert.equal(readText(12, 4), "fmt ");
    assert.equal(view.getUint32(16, true), 16);
    assert.equal(view.getUint16(20, true), 1);
    assert.equal(view.getUint16(22, true), 2);
    assert.equal(view.getUint32(24, true), 48000);
    assert.equal(view.getUint32(28, true), 192000);
    assert.equal(view.getUint16(32, true), 4);
    assert.equal(view.getUint16(34, true), 16);
    assert.equal(readText(36, 4), "data");
    assert.equal(view.getUint32(40, true), expectedDataSize);
    assert.deepEqual(
        Array.from({ length: 6 }, (_, index) =>
            view.getInt16(44 + index * 2, true)
        ),
        [0, 32767, -32768, -16384, 16384, -32768]
    );
});
