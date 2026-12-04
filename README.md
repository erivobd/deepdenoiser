<p align="center">
  <img src="./assets/images/icon.png" alt="ERIVO AI Voice Cleaner logo" width="120" />
</p>

<h1 align="center">ERIVO AI Voice Cleaner</h1>

<p align="center">
  <strong>Offline AI noise reduction for Android</strong><br />
  Clean voice recordings on your device. Your audio stays yours.
</p>

<p align="center">
  <a href="https://github.com/erivobd/deepdenoiser/actions/workflows/android.yml">
    <img src="https://img.shields.io/badge/Build-GitHub%20Actions-blue" alt="GitHub Actions build" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-GPL--3.0-green" alt="GPL-3.0 license" />
  </a>
  <img src="https://img.shields.io/badge/Platform-Android-brightgreen" alt="Android" />
</p>

ERIVO AI Voice Cleaner is an Android app based on the open-source DeepDenoiser project. It is designed to reduce unwanted background noise from voice recordings with on-device AI processing.

## Features inherited from the upstream project

- AI noise reduction using bundled DeepFilterNet3 and optional GTCRN models.
- High-quality DPDFNet model options.
- Audio and video file processing.
- Live audio recording with noise reduction.
- On-device processing designed to keep recordings on your phone.

Model availability and processing speed depend on the selected model and device hardware.

## Build an APK

1. Open the **Actions** tab in this repository.
2. Select **ERIVO AI Voice Cleaner Android APK**.
3. Tap **Run workflow**.
4. Wait for the workflow to finish successfully.
5. Open the completed run and download the `erivo-ai-voice-cleaner-debug` artifact.

The workflow builds an installable debug APK. A separately signed release APK can be configured when a release-signing key is ready.

## Upstream project and license

This project is a modified fork of [DeepDenoiser](https://github.com/sayampy/deepdenoiser) by its original author and contributors.

The upstream project is licensed under **GNU GPL-3.0**. This fork retains that license. Modifications must be identified as such, and corresponding source code must remain available under the GPL-3.0 terms. See [LICENSE](LICENSE) for the full license text.

This project is not affiliated with or endorsed by the original DeepDenoiser author.
