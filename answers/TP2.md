# TP2 – Answers

## Question 1
Message shown on `STARTER_ITEMS` in `index.tsx`:

> Property 'claimed' is missing in type '{ id: string; title: string; place: string; }' but required in type 'Item'.

`Item` now has a required `claimed: boolean` field (added in `src/types.ts`), but the objects in the old `STARTER_ITEMS` array of `index.tsx` only have `id`, `title` and `place`. TypeScript checks every object of the `Item[]` array against the type, so each one is reported as incomplete. The same error appears on `newItem` in `addItem`. The app still runs because TypeScript errors are only checked by the editor, not by Metro when it bundles the app.

## Question 2
The counter line shows **3 items reported · 2 still waiting for their owner**: `items.length` counts all items of the context, and `waiting` counts the ones with `claimed: false` (the USB-C charger starts as claimed).
The footer shows **Running on android** on the emulator (and **Running on web** in the browser). The word comes from `Platform.OS`, a constant from `react-native` that tells which platform the code is running on (`'android'`, `'ios'` or `'web'`).

## Question 3
The add screen calls `addItem()` from the context. `addItem` updates the `items` state that lives in `ItemsProvider`, above all the screens (in `_layout.tsx`). When that state changes, React re-renders every component that reads it with `useItems()`, including the home screen. So after `router.back()`, the home screen already shows the new item: both screens read and write the same shared state, nothing has to be passed between them.

## Question 4
The id is part of the address: the card links to `{ pathname: '/item/[id]', params: { id: item.id } }`, so tapping the second card opens `/item/2`. Because the file is named `[id].tsx`, Expo Router puts that part of the URL in a parameter called `id`. The screen reads it with the hook **`useLocalSearchParams`** (`const { id } = useLocalSearchParams<{ id: string }>()`), then finds the matching item in the context with `items.find((candidate) => candidate.id === id)`.

## Question 5
On the card, the green **✓ Claimed** badge appears and the whole card becomes faded (`opacity: 0.6`, style `cardClaimed`). In the counter line, the total stays the same but the "still waiting" number goes down by one (e.g. **4 items reported · 3 still waiting** becomes **4 items reported · 2 still waiting**). Both come from `toggleClaimed()` changing `claimed` in the context.
`Switch` is a native component: React Native draws the platform's own control. On Android it is the Material switch (a small thumb on a track). A classmate with the same code on an iPhone would see the iOS switch: a larger rounded pill that turns green when on, with a round white thumb. No code change is needed.

## Question 6
For `/item/999`, the browser shows the item screen with the header **Item** and the text **"This item does not exist (anymore)."** with a **Back to the list** link. No item has the id `999`, so `items.find(...)` returns `undefined` and the `if (!item)` branch is shown instead of crashing.
No, the confirmation dialog does **not** appear in the browser: pressing **Remove this item** does nothing. `Alert.alert` is a native dialog that only works on Android/iOS; on the web (react-native-web) it is not implemented, so the item is not removed there. On the emulator, the dialog appears and **Remove** deletes the item and goes back to the list.

## Navigation map

```
                        ┌──────────────────────────────────┐
                        │        ItemsProvider             │
                        │  items, addItem, toggleClaimed,  │
                        │  removeItem   (_layout.tsx)      │
                        └──────────────────────────────────┘
                                       │ useItems()
         ┌─────────────────────────────┼─────────────────────────────┐
         ▼                             ▼                             ▼
┌──────────────────┐          ┌──────────────────┐          ┌──────────────────────┐
│  /add            │          │  / (index)       │          │  /item/[id]          │
│  "Report an item"│          │  "Lost & Found"  │          │  title = item.title  │
│  (modal)         │          │                  │          │                      │
│ uses: addItem    │          │ uses: items      │          │ uses: items,         │
│                  │          │ (read only)      │          │ toggleClaimed,       │
│                  │          │                  │          │ removeItem           │
└──────────────────┘          └──────────────────┘          └──────────────────────┘

   / ──── tap "+ Report an item" (Link href="/add") ─────────────▶ /add
   /add ── tap "Save" → addItem() then router.back() ────────────▶ /
   /add ── back / close the modal ───────────────────────────────▶ /

   / ──── tap a card (Link to /item/[id] with params.id) ─────────▶ /item/[id]
   /item/[id] ── Switch → toggleClaimed(id), stays on the screen
   /item/[id] ── "Remove this item" → Alert → removeItem(id) + router.back() ──▶ /
   /item/[id] ── back button ────────────────────────────────────▶ /
   /item/999 (unknown id) ── "Back to the list" (Link href="/") ─▶ /
```

## Final questions

### 1. Why did the list have to move from index.tsx into a context?
State created with `useState` inside a screen belongs to that screen only: other screens cannot read or change it. With three screens (`/`, `/add`, `/item/[id]`) that all need the same list, the data must live above them. `ItemsProvider` wraps the whole `Stack` in `_layout.tsx`, so every screen can call `useItems()` to read `items` or call `addItem`, `toggleClaimed` and `removeItem`, and all of them re-render when the list changes. Without a context we would have to pass the list and its functions through route params, which only carry strings and would not stay in sync.

### 2. What do the square brackets in item/[id].tsx mean?
They make a **dynamic route**: `[id]` is a placeholder that matches any value in that part of the URL. `/item/1`, `/item/42` or `/item/999` all open the same screen `item/[id].tsx`, and the matching part of the URL is given to the screen as the parameter `id`, read with `useLocalSearchParams()`. One file therefore serves a page for every item.

### 3. What does router.back() do to the stack?
It removes (pops) the current screen from the top of the stack and goes back to the screen under it, like pressing the back button. After saving on `/add`, the modal is closed and the home screen is visible again. After removing an item, the detail screen is closed and we are back on the list. The screen under it is not recreated: it keeps its state, and it already shows the new data because it reads the context.

## Bonus
A `TextInput` above the list filters the items by title. The typed text is kept in `useState` (`search`), and the `FlatList` gets a filtered array instead of `items`:
```ts
const visibleItems = items.filter((item) =>
  item.title.toLowerCase().includes(search.trim().toLowerCase()),
);
```
Both sides are lowercased, so the search ignores upper/lower case ("CARD" finds "Student card"). The counter line still counts all items. When the search matches nothing, the list shows "No item matches your search." instead of "Nothing reported yet."
