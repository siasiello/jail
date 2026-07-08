# RoomVision

A mobile app (Expo / React Native) that takes a photo of a room or wall and turns it
into concrete design direction: matched styles, color palettes, furniture and decor
suggestions, and a tinted mood-board preview — built to run on iOS and Android from a
single codebase.

## Core flow

1. **Capture** — take a photo with the in-app camera or pick one from your library.
2. **Context** — pick a room type and, optionally, up to 3 styles you're drawn to.
3. **Analyze** — the photo is sent to Claude's vision model, which reads the room's
   lighting, existing colors, and layout, and returns 3 distinct design directions.
4. **Visualize** — each direction gets a tinted preview of your actual photo (wall
   color wash), a full color palette, furniture/decor picks with placement notes, and
   lighting/layout tips.
5. **Save & share** — favorite directions persist locally and can be exported as a
   shareable mood-board image.

## Running it

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (iOS/Android), or press `i` / `a` for a simulator.

### Enabling AI-generated results

The app works out of the box in **Demo Mode**: it shows generic, well-curated style
suggestions from a local dataset so the whole flow is explorable with zero setup.

To get suggestions generated from your actual photo:

1. Get an API key from [console.anthropic.com](https://console.anthropic.com).
2. Open the app's **Settings** tab and paste it in.

The key is stored in the device Keychain/Keystore (`expo-secure-store`) and is sent
directly from the device to Anthropic's API — this project has no backend server.
That's a reasonable tradeoff for a personal/demo build; for App Store distribution
you'd want to proxy the request through your own backend so the key never ships
inside the client binary.

## Architecture

```
app/                      expo-router file-based routes
  (tabs)/                 Home, Saved, Settings
  capture.tsx              camera screen
  preview.tsx              room type + style picker
  analyzing.tsx             AI request + loading state
  results.tsx               list of generated design directions
  design/[id].tsx           full detail for one direction (palette, decor, share)
src/
  components/              Button, Card, Chip, PaletteRow, TintedPhoto
  store/                   zustand: session (in-memory), saved designs (AsyncStorage),
                           settings/API key (SecureStore)
  services/                anthropicClient (vision API call), designAnalysisService
                           (prompt + validation), demoAnalysis (offline fallback)
  data/                    curated style presets (10 design styles) used by demo mode
                           and as defaults/fallback content
  types/                   shared domain types (DesignOption, RoomAnalysis, ...)
```

Key decisions:

- **Structured output, validated.** The AI is asked for one strict JSON object; the
  response is parsed and validated against a Zod schema before it ever reaches a
  screen, so a malformed model response fails loudly with a retry option instead of
  crashing the UI.
- **Visualization is a tint, not a generative render.** Rather than depending on an
  image-generation API (extra cost, extra key, harder to get right without live
  testing), each design direction tints your real photo with its suggested wall
  color. Combined with the precise hex palette and specific decor picks, this gives
  an honest, immediately useful "before/after" feel without overclaiming
  photorealism. Swapping in a real image-edit model later is a contained change
  (one new service in `src/services/`).
- **Demo mode as a first-class path**, not just an error fallback — the app is fully
  usable and demonstrable with no API key at all.

## Known caveats

- `assets/*.png` are still the default Expo placeholder icons — replace before any
  store submission.
- Not tested against a live Anthropic API call in this environment (no network
  egress to `api.anthropic.com` from the sandbox this was built in); the request
  shape follows the public Messages API vision format and the response is validated
  defensively, but verify end-to-end on a real device with a real key before
  shipping.
- No automated test suite yet.
