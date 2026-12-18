# PopUp - Local Development Setup

This guide sets up a Mac for the PopUp stack: Expo + React Native + TypeScript with Supabase Auth, Postgres, GraphQL, Storage, and Realtime.

## Recommended first setup

Run the app locally and connect it to a separate Supabase **development** project in the cloud. This avoids Docker/container setup while you build the first screens. Later, run Supabase locally as an optional second environment.

## 1. Choose an editor

Use either VS Code or Cursor. They can both open the same project. Recommended extensions:

- ESLint
- Prettier - Code formatter
- Expo Tools (optional)
- GitLens (optional)

Do not maintain separate copies of the project for each editor.

## 2. Install the basic tools

### Node.js and npm

Install the current **Node.js LTS** release from [nodejs.org](https://nodejs.org/) or with Homebrew if Homebrew is already installed:

```sh
brew install node
```

Check that Node is at least v20 (required by the Supabase CLI installed through npm):

```sh
node --version
npm --version
```

### Git

Check whether Git is already installed:

```sh
git --version
```

If macOS offers to install Command Line Tools, accept it. Git will be useful for saving checkpoints and publishing a portfolio repository later.

### iOS simulator

Install Xcode from the Mac App Store. Then open Xcode once, accept its license, and install the iOS Simulator from Xcode's Settings > Platforms if prompted. Check the command-line tools:

```sh
xcode-select --install
xcodebuild -version
```

Xcode is required to build/run the iOS simulator locally. You do not need an Apple Developer membership just to use the simulator.

### Android emulator (optional at first)

Install Android Studio. In its setup wizard, install Android SDK, Android SDK Platform-Tools, and Android Emulator. In Device Manager, create and start a Pixel emulator with a current stable Android image. You can add Android later if you want to begin with iOS simulator only.

## 3. Start the PopUp frontend

The Expo project is already scaffolded in `market-maker`. Open that folder in VS Code or Cursor (File > Open Folder), then open its integrated terminal:

```sh
cd "/Users/jazzayas/Documents/ChatGPT/Mobile Development Goal/market-maker"
npx expo start
```

- Scan the QR code with Expo Go on a phone on the same Wi-Fi network.
- Press `a` to open an Android Emulator after installing Android Studio and starting an emulator.
- Press `i` to open the iOS Simulator after installing Xcode and an iOS Simulator runtime.

The first screen is a merchant event discovery page with mock data. Try searching, changing a category, and saving an event. Edit `App.tsx`, save, and the app should refresh. No Supabase account is needed to work on this frontend screen.

## 4. Create a Supabase development project

1. Create a Supabase account and a new project named something like `popup-dev`.
2. Choose a database password and save it in a password manager.
3. In Project Settings / Connect, copy the **Project URL** and **publishable key**.
4. Keep this as development data; create a separate production project later.
5. Open Supabase Studio > SQL Editor and create a tiny temporary table or use the GraphQL docs/GraphiQL to confirm the GraphQL API is enabled.

Use a publishable key in the mobile app. Never copy a secret key into app code or an `EXPO_PUBLIC_...` variable. The publishable key is intended to be visible in the app; **RLS policies** protect the data.

## 5. Connect the Expo app to Supabase

Install the current Expo-compatible Supabase client and URL/storage support:

```sh
npx expo install @supabase/supabase-js react-native-url-polyfill expo-sqlite
```

Create `.env` in the app root:

```env
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_REPLACE_ME
```

Create `.gitignore` if the starter does not already include these lines:

```gitignore
.env
.env.*
!.env.example
```

Create `lib/supabase.ts` to initialize the client. Follow the current [Supabase Expo quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/expo-react-native) for the exact session-storage setup for the installed Expo SDK. Restart Expo after changing `.env`:

```sh
npx expo start
```

Add a small smoke-check screen that calls a harmless query (for example, reads a public published event) and displays either the result or a readable error. Do not start building every feature before this request succeeds.

## 6. Build the database foundation

Use SQL migrations as the source of truth instead of making untracked production-only schema edits in the dashboard. Start with the MVP tables from the PRD: profiles, roles, merchant/organizer profiles, events, applications, stalls/assignments, payment entries, and event updates.

For each exposed table:

1. Add primary and foreign keys and constraints.
2. Enable RLS.
3. Add only the grants and policies needed for that table.
4. Test with a merchant and organizer account.
5. Never expose organizer-private notes or another merchant's contact/payment data.

Supabase GraphQL reflects the database schema and permissions. Use GraphiQL in Supabase Studio to inspect and try a query. In the mobile app, send the publishable key and the signed-in user's Supabase JWT. Use GraphQL for data queries/mutations; use Supabase's separate Realtime API for live row changes.

## 7. Configure Google sign-in

Do this after the app can connect to Supabase with a basic query.

1. In Google Cloud Console, create OAuth credentials for the app's Google sign-in flow.
2. In Supabase Dashboard, enable Google under Authentication > Sign In / Providers and enter the provider credentials.
3. Add the app's redirect/callback URL to Supabase Auth's allowed redirect URLs.
4. Add a stable app URL scheme (for example, `popup`) in Expo app configuration and configure the corresponding deep link.
5. Implement the Supabase OAuth redirect/callback flow using the [Supabase native mobile deep-link guide](https://supabase.com/docs/guides/auth/native-mobile-deep-linking).
6. Test the browser-to-app return on a simulator/device. Expo Go is good for the first UI prototype; use an Expo development build for native app behavior and release-like OAuth/deep-link checks.

Google OAuth setup differs a little between web, iOS, and Android credentials. Follow the current Supabase Google provider guide and Expo mobile guide instead of copying a client ID from an unrelated platform.

## 8. Manual local test checklist

Test the complete path using two accounts: one organizer and one merchant.

1. Launch the app in iOS Simulator (and Android Emulator if configured).
2. Sign in and complete an organizer profile.
3. Create and publish a test event.
4. Sign out and sign in as a merchant.
5. Confirm the published event is discoverable and its details load.
6. Apply once; confirm a second application to the same event is blocked.
7. Sign in as organizer; accept or waitlist the application and add a merchant-visible message.
8. Sign in as merchant; confirm status/message update, including live refresh if Realtime is enabled.
9. Assign a stall; confirm the merchant sees only their own assignment.
10. Record a deposit and a later payment; confirm the balance calculation.
11. Try opening another merchant's application/payment record and another organizer's event management screen. Both must be denied by RLS.
12. Upload an event layout image; confirm only allowed users can view it and unauthorized users cannot replace it.

Also check empty, loading, offline, expired-session, and error screens. Use fake names and payment references during development.

## 9. Optional: run Supabase entirely on your Mac

Do this after the cloud-development path works. A local Supabase stack uses a container runtime and several services; Supabase recommends about 7 GB of RAM for the full stack.

1. Install and start Docker Desktop or another Docker-compatible runtime (Supabase currently recommends OrbStack on macOS).
2. From the app repository root, install the CLI as a pinned dev dependency:

```sh
npm install --save-dev supabase
npx supabase init
npx supabase start
```

3. The first start downloads containers. When it finishes, note the local API URL, publishable key, GraphQL endpoint, and Studio URL printed in the terminal.
4. Open local Supabase Studio, usually `http://127.0.0.1:54323`.
5. Point `.env` at the local URL and local publishable key; restart Expo.
6. Add migrations and seed data so `npx supabase db reset` can recreate a clean local database.
7. Stop the local stack when finished:

```sh
npx supabase stop
```

The local app and local Supabase need to be on the same machine/network. Do not expose the local Supabase stack to the public internet. A hosted development project is usually simpler for Google OAuth and testing on a phone.

## 10. Quick troubleshooting

- **Expo cannot connect to phone:** keep phone and Mac on the same Wi-Fi; check VPN/firewall; try the Expo tunnel only if LAN networking is blocked.
- **`i` does not open iOS:** install Xcode and at least one iOS Simulator runtime, then open Simulator once.
- **`a` does not open Android:** start an emulator in Android Studio Device Manager first.
- **Environment values are undefined:** names must start with `EXPO_PUBLIC_`; restart Expo after changing `.env`.
- **GraphQL returns permission errors:** check the API key header, user JWT, table grants, RLS policy, and whether the table is exposed to GraphQL.
- **The app can read/write more than expected:** stop and fix RLS before adding real data. A publishable key alone is not data authorization.
- **Google login returns to a blank page:** check the URL scheme, deep-link callback, and exact redirect allowlist in Supabase Auth.

## Official references

- [Expo environment setup](https://docs.expo.dev/get-started/set-up-your-environment/)
- [Expo start developing](https://docs.expo.dev/get-started/start-developing/)
- [Supabase Expo React Native quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/expo-react-native)
- [Supabase local development](https://supabase.com/docs/guides/local-development)
- [Supabase CLI setup](https://supabase.com/docs/guides/local-development/cli/getting-started)
- [Supabase GraphQL](https://supabase.com/docs/guides/graphql)
- [Supabase Google sign-in](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)
- [Supabase native mobile deep linking](https://supabase.com/docs/guides/auth/native-mobile-deep-linking)
- [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys)
