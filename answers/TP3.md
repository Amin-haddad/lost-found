# TP3 – Answers

## Question 1
`package.json` lists:
- `expo-image-picker`: **~57.0.20**
- `expo-location`: **~57.0.20**
- `@react-native-async-storage/async-storage`: **2.2.0**

(`node_modules` contains expo-image-picker 57.0.22, expo-location 57.0.24 and async-storage 2.2.0, as `~` allows the latest patch.) `npx expo install` chose these versions because they are the ones that match the project's Expo SDK 57: the `57.x` numbers of the Expo libraries follow the SDK, and async-storage is pinned to the exact version tested with this SDK.

## Question 2
On the first render, `items` is still the empty array `[]` and the list from the device has not been read yet (`AsyncStorage.getItem` is asynchronous). Without `if (loaded)`, the second `useEffect` would run immediately and call `AsyncStorage.setItem(STORAGE_KEY, '[]')`, overwriting the saved list with an empty one before (or while) it is being loaded.
Result: after a reload, the saved items would be lost and the list would come back empty. And because `"[]"` is a non-empty string, `json ? JSON.parse(json) : STARTER_ITEMS` would load the empty array, so even the starter items would not come back. The `loaded` flag makes sure we only save once the real data has been loaded.

## Question 3
If the gallery is closed without choosing a photo, `result.canceled` is **`true`** (and `result.assets` is `null`). That is why the code checks `if (!result.canceled)` before reading `result.assets[0].uri`: otherwise it would crash trying to read a photo that does not exist. When a photo is chosen, `canceled` is `false` and `assets` contains the chosen image.

## Question 4
Taking a photo gives the app direct access to the camera hardware: it could film the user or their surroundings, so Android/iOS treat it as a dangerous permission that the user must grant explicitly (`requestCameraPermissionsAsync()`).
The gallery picker is different: on recent Android and iOS versions it opens the **system** photo picker, which runs outside our app. The user chooses one photo themselves and the app only receives that single file, never access to the whole library. Since the user is in control of what is shared, no permission is needed.

## Question 5
The button shows: **📍 37.42200, -122.08400** (the emulator's default position, in Mountain View, California).

The **first** number is the **latitude** (37.42200: north–south position, between -90 and 90, positive = north of the equator) and the **second** is the **longitude** (-122.08400: east–west position, between -180 and 180, negative = west of Greenwich). The order comes from the code: `` `📍 ${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}` ``.

## Question 6
`Share.share()` opens Android's own share sheet, so the list depends on the apps installed on the device. On a fresh emulator it offers **Messages**, **Gmail**, **Drive** and **Copy** (and **Nearby Share / Quick Share**); on a real phone it would also show WhatsApp, Messenger, etc. The app does not choose them: it only gives the text, and the system lists every app that can receive text.

An item saved without a location has no `latitude` / `longitude` (they are optional fields, `latitude?: number`). The link is wrapped in `{item.latitude !== undefined && (...)}`, so when `latitude` is `undefined` nothing is rendered. Showing the link anyway would open Maps with `query=undefined,undefined`, which makes no sense.

## Question 7
With Location denied, pressing **Use my location** does not crash: the app shows an alert saying **"Location access was refused."** and the button keeps its text "📍 Use my location" (no coordinates are saved).

These lines of `add.tsx` handle it, in `useMyLocation()`:
```ts
const { status } = await Location.requestForegroundPermissionsAsync();
if (status !== 'granted') {
  Alert.alert('Location access was refused.');
  return;
}
```
Because the permission was denied in Settings, Android does not show the permission dialog again and `status` comes back as `'denied'`. The `return` stops the function before `getCurrentPositionAsync()`, which would otherwise throw an error. The camera has the same protection with `if (!permission.granted)` in `takePhoto()`.
The permission was restored afterwards in Settings → Apps → Expo Go → Permissions.

