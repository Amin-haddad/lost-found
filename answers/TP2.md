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

