# The Serendell Synapse

React Native + Expo mobile app for the Serendell heritage energy experience — map, community impact, fleet retrofit, and business model.

## Stack

- React Native + Expo (managed)
- React Navigation (stack + bottom tabs)
- React Native Reanimated 2, react-native-svg, expo-linear-gradient
- AsyncStorage, TypeScript
- Fonts: Cinzel (display), DM Sans (body)

## Run

```bash
npm install
npm run web    # browser
npm run ios    # iOS simulator
npm run android
```

## Publish to GitHub

1. On [github.com](https://github.com/new), create a **new repository** (e.g. `serendell-synapse`). Do **not** add a README or .gitignore.
2. In this project folder, add the remote and push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/serendell-synapse.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username (or your org and repo name).
