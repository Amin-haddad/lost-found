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

## Final questions

### 1. What is the difference between npx expo install and npm install?
`npm install <package>` installs the **latest** version published on npm, whatever SDK the project uses. For a library with native code, that version may not match the native code inside Expo Go / SDK 57, and the app can crash ("Cannot find native module", version warnings).
`npx expo install <package>` first looks up the version that is **compatible with the project's Expo SDK** (from the list of versions tested with that SDK) and then calls npm with that exact version. Here it gave `expo-image-picker ~57.0.20`, `expo-location ~57.0.20` and `async-storage 2.2.0`. It also writes the right range in `package.json`.

### 2. Why does the app ask for a permission before using the camera or the location?
The camera and the location are private data: an app could film the user or track where they go without them knowing. Android and iOS therefore protect them: an app cannot use them until the user has said yes in a system dialog, and the user can take that permission back at any time in Settings. The app must ask at the moment it needs it (`requestCameraPermissionsAsync`, `requestForegroundPermissionsAsync`), and must handle a refusal without crashing (Question 7). The texts in `app.json` explain *why* the permission is needed, which the stores require.

### 3. Name two things this app can do that a website on the same phone could not do as easily.
- **Use the device's hardware and system features directly:** open the native camera and photo picker, get the GPS position with a permission dialog, use Android's own share sheet (`Share.share`) to send the item to WhatsApp, Gmail…, and open the Maps app with `Linking`. A website only has limited browser APIs, which ask again often and behave differently in each browser.
- **Keep data and files on the device:** the list is saved with AsyncStorage and the photos are copied into the app's own folder (bonus), so everything is still there offline and after closing the app. A website's storage can be cleared by the browser at any time.
- (Also: the app has an icon on the home screen and native controls, like the Android `Switch` and alert dialogs.)

## Bonus
The gallery and camera return a temporary file (in the cache folder), which the system may delete. With `expo-file-system` (installed with `npx expo install expo-file-system`, version `~57.0.7`), the new file `src/utils/photos.ts` copies each photo into the app's own folder before its address is saved:

```ts
const PHOTOS_DIR = new Directory(Paths.document, 'photos');

export function keepPhoto(tempUri: string): string {
  PHOTOS_DIR.create({ idempotent: true });          // create the folder once
  const source = new File(tempUri);
  const copy = new File(PHOTOS_DIR, `${Date.now()}${source.extension || '.jpg'}`);
  source.copySync(copy);                            // copy the temporary file
  return copy.uri;                                  // the lasting address
}
```

- `add.tsx` calls `keepPhoto(photoUri)` in `save()`, so only the photos of saved items are copied, not every photo the user tries.
- `Paths.document` is the app's document folder: the system never cleans it, and it is deleted only when the app is uninstalled.
- When an item is removed, `removeItem` in the context calls `deletePhoto()` to delete its copied photo, so old photos do not take space forever.
- On the web there is no file system, so the original address is kept. If the copy fails, the app keeps the temporary address instead of crashing.
