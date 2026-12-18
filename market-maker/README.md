# PopUp frontend

First frontend milestone: merchant event discovery screen using local mock data.

## Run locally

```sh
npm start
```

Scan the QR code with Expo Go on the same Wi-Fi network, or press `a`/`i` to open a running Android Emulator/iOS Simulator. Xcode is required for the iOS Simulator. The screen works without Supabase configured.

## Current interactions

- Search event name, organizer, or location.
- Filter by merchant category.
- Save/unsave an event in local screen state.

Data currently lives in `App.tsx`; the next step is to extract event types and mock data, then create the Supabase schema and connect the discovery query.
