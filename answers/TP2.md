# TP2 – Answers

## Question 1
Message shown on `STARTER_ITEMS` in `index.tsx`:

> Property 'claimed' is missing in type '{ id: string; title: string; place: string; }' but required in type 'Item'.

`Item` now has a required `claimed: boolean` field (added in `src/types.ts`), but the objects in the old `STARTER_ITEMS` array of `index.tsx` only have `id`, `title` and `place`. TypeScript checks every object of the `Item[]` array against the type, so each one is reported as incomplete. The same error appears on `newItem` in `addItem`. The app still runs because TypeScript errors are only checked by the editor, not by Metro when it bundles the app.

## Question 2
The counter line shows **3 items reported · 2 still waiting for their owner**: `items.length` counts all items of the context, and `waiting` counts the ones with `claimed: false` (the USB-C charger starts as claimed).
The footer shows **Running on android** on the emulator (and **Running on web** in the browser). The word comes from `Platform.OS`, a constant from `react-native` that tells which platform the code is running on (`'android'`, `'ios'` or `'web'`).

