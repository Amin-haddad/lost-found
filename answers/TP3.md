# TP3 – Answers

## Question 1
`package.json` lists:
- `expo-image-picker`: **~57.0.20**
- `expo-location`: **~57.0.20**
- `@react-native-async-storage/async-storage`: **2.2.0**

(`node_modules` contains expo-image-picker 57.0.22, expo-location 57.0.24 and async-storage 2.2.0, as `~` allows the latest patch.) `npx expo install` chose these versions because they are the ones that match the project's Expo SDK 57: the `57.x` numbers of the Expo libraries follow the SDK, and async-storage is pinned to the exact version tested with this SDK.

