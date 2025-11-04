
# Todo Expo Convex (React Native + TypeScript + Tailwind via Nativewind)

This project is a scaffold for the pixel-perfect Todo application requested. It includes:

- Theme switching (light/dark) persisted with AsyncStorage
- Real-time CRUD operations using Convex (placeholder included; see instructions)
- Search, filters, empty states, loading indicators
- Drag & sort (react-native-draggable-flatlist)
- Smooth transitions & accessibility considerations

## Quick start (recommended: using Expo)

1. Install dependencies
```bash
npm install
# or
yarn
```

2. Start Expo
```bash
expo start
```

3. Run on Android / iOS / web via Expo Dev Tools.

## Convex setup (server / realtime)
1. Create a Convex project: `npx convex dev` or follow Convex docs.
2. Note your Convex deployment URL / client key and put it in `app/.env` or Expo secrets:
```
CONVEX_URL=your_convex_deployment_url
```
3. This project uses `convex/react` to connect. If Convex is not configured, the app will fall back to a local mock provider for offline testing.

## Files of interest
- `App.tsx` — App entry, theme provider, routing
- `src/screens/Home.tsx` — Main todo UI
- `src/components/TodoCard.tsx` — Todo item card
- `src/convex/convexClient.ts` — Convex client wrapper (placeholder)
- `README.md` — this file

## Build & Submission
- Produce an APK using EAS or `expo run:android` (requires native setup)
- Record a video demonstrating features, host APK & video in Drive and share the link.

## Acceptance checklist
- [ ] Pixel-perfect styling
- [ ] Theme switching persists across restarts
- [ ] CRUD operations in real-time (Convex)
- [ ] Drag & sort
- [ ] Search, filter, empty states, loading
