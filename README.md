<p align="center">
  <img src="assets/icon.png" alt="Anime Diffusion AI app icon" width="96" />
</p>

<h1 align="center">Anime Diffusion AI</h1>

<p align="center">
  An Android client for generating anime art with your own Stable Diffusion WebUI Forge server.
</p>

## Features

- **Generate** from a prompt with model presets, LoRA, seeds, and aspect ratio controls. Follow progress, cancel a run, or use Hires. fix and ADetailer when available on your server.
- **Build prompts** from Danbooru post tags or import generation metadata from a PNG.
- **Browse** a local gallery grouped by date. Open an image to zoom, swipe through your work, or view its prompt, negative prompt, and seed.
- **Manage images** individually or in batches. Export to the phone's media library or delete from the app gallery with confirmation.

Forge runs inference on your server. The app keeps generated files and gallery metadata on the phone.

## Run on Android

You'll need Node.js 22 or newer, the Android SDK and a compatible JDK, an Android device or emulator, and a running [Stable Diffusion WebUI Forge](https://github.com/lllyasviel/stable-diffusion-webui-forge) instance with a model installed.

1. Start Forge with `--api`. For a phone connecting over Wi-Fi, add `--listen` and put both devices on the same trusted network. [Forge launch arguments](https://github.com/lllyasviel/stable-diffusion-webui-forge/blob/main/modules/cmd_args.py)
2. Copy [`.env.example`](.env.example) to `.env` next to `package.json`. Set the base URL to the address and port reachable from Android. The app appends `/sdapi/v1`.

   ```dotenv
   EXPO_PUBLIC_SD_HOST=http://192.168.1.100:7860
   ```

   Replace the example address with the Forge machine's LAN IP. For an Android Studio emulator running on the Forge machine, use `10.0.2.2` as the host.

3. From the repository root, install the dependencies and build the Android development client.

   ```bash
   npm ci
   npm run android
   ```

   For later development sessions, start Metro with `npm start` and open the installed development client.

## Project layout

Built with **React Native**, **Expo SDK 52**, **TypeScript**, **Zustand**, and **SQLite with Drizzle ORM**.

| Path | Purpose |
| --- | --- |
| `app/` | Expo Router routes |
| `src/screens/` and `src/components/` | Generation, gallery, settings, and shared UI |
| `src/api/` and `src/store/` | Forge and Danbooru requests, app state, and gallery actions |
| `src/database/` and `src/drizzle/` | Local database schema and migrations |
