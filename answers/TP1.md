# TP1 – Answers

## Question 1
`node_modules/` is listed in `.gitignore`, so it is never committed. Someone who clones the project runs `npm install` (or `npm ci`) in the project folder: npm reads `package.json` and `package-lock.json` and downloads the exact same dependency versions into a new `node_modules/`.

## Question 2
After `npm run reset-project`, `src/app` contains two files:
- `_layout.tsx` – the root layout used by Expo Router. It wraps every screen (here in a `<Stack />` navigator), so it is where shared navigation and providers go.
- `index.tsx` – the home screen, shown at the route `/`. With Expo Router each file in `src/app` becomes a route, and `index` is the default one.

## Question 3
Error shown for text placed directly inside `<View>`:

> Text strings must be rendered within a <Text> component.

Rule: in React Native, any raw string must be a child of a `<Text>` component. `<View>` is only a layout container and cannot display text. (Replacing `<View>` with `<div>` also fails, because React Native has no HTML elements.)

## Question 4
`keyExtractor` gives each row a unique, stable key (here `item.id`). FlatList uses it to know which row is which between renders, so it only re-renders, moves or removes the rows that actually changed, and keeps each row's state with the right item.
If two items have the same `id`, React logs a warning ("Encountered two children with the same key"), and rows can be mixed up: wrong item updated, duplicated or skipped when the list changes.

## Question 5
Before adding, the counter shows **3 items reported** (the starter items; 4 once the item from 5.3 was added). After adding one item, it shows one more (**4**, or **5**).
Both fields are emptied after the item is added. This is caused by:
```ts
setTitle('');
setPlace('');
```
Each `TextInput` is controlled (`value={title}` / `value={place}`), so resetting the state clears what is displayed. As both are now empty, `canAdd` becomes `false` and the button is disabled again.

## Question 6
React only re-renders when the state is replaced by a **new** value. `items.push(newItem)` mutates the existing array: the reference stays the same, so React thinks nothing changed and the screen is not updated (and the old state is silently modified). `setItems([newItem, ...items])` creates a new array (new item first, then a copy of the old ones), which React detects, so the list re-renders. State must be treated as immutable.

## Question 7
With `useState<Item[]>([])`, the counter shows **0 items reported** and the list shows the `ListEmptyComponent`: **"Nothing reported yet."**
Showing something for an empty list tells the user that the app works and that there is simply no data yet. A blank area looks like a bug or a screen that is still loading, and an empty state can also explain what to do next (here, add an item with the form).
`STARTER_ITEMS` was put back afterwards.

## Question 8
In the browser, the `TextInput` fields show a focus outline (blue/black border drawn by the browser) when you click in them, which does not appear on the Android emulator. The fonts are also different: the browser uses the system web font, while Android uses Roboto, so text width and line height are not exactly the same. The page also has no status bar and the content takes the full width of the browser window instead of a phone screen.

## Final questions

### 1. What is the difference between a prop and state?
A **prop** is a value passed to a component by its parent (like a function argument). The component reads it but must not change it, e.g. `title` and `place` in `ItemCard`.
**State** is data owned by the component itself, created with `useState`, that can change over time with its setter (`setItems`, `setTitle`…). Changing state makes the component re-render. State of a parent is often passed down to children as props (e.g. `items` → `ItemCard`'s `title`/`place`).

### 2. Why must every piece of text be inside `<Text>`?
React Native does not render to HTML: each component maps to a native view (Android `TextView`, iOS `UILabel`…). Only `<Text>` maps to a native text element that can draw strings, with its own font, size and colour. A `<View>` maps to a plain container that has no way to show text, so React Native throws an error instead of guessing.

### 3. What does FlatList do better than writing the cards one by one?
- It builds the cards from an array, so the UI follows the data automatically (adding or removing an item in state updates the list) instead of hard-coding each card.
- It is virtualized: it only renders the rows that are visible (plus a small buffer) and recycles them while scrolling, so long lists stay fast and use little memory.
- It gives scrolling and helpers for free: `keyExtractor`, `ItemSeparatorComponent`, `ListEmptyComponent`, headers/footers, pull-to-refresh, etc.

## Bonus
A long press on a card removes the item. `ItemCard` is wrapped in a `Pressable` with `onLongPress`, which calls `removeItem(id)`:
```ts
setItems(items.filter((item) => item.id !== id));
```
`filter` returns a new array without that item, so the state is replaced and the list re-renders (same immutability rule as Question 6).
