# VISION | Premium Mod Suite UI

A fully functional, 1:1 replica of the dark-themed game launcher/mod menu UI.

## How to View

Browsers block raw \`.tsx\` (TypeScript React) and ES Module files from running directly on your computer when you double-click \`index.html\` (the \`file:///\` protocol) for security reasons.

To view the UI, you have two options:

### Option 1: The Quick Way (Double-click to open)
We have pre-compiled the entire application, CSS, and assets into **one single file**.
1. Navigate to the \`dist\` folder.
2. Double-click **\`dist/index.html\`**.
3. It will open in your browser fully functional!

### Option 2: Development Mode (If you want to edit the code)
1. Ensure you have Node.js installed.
2. Open your terminal in this folder and run \`npm install\`.
3. Start the development server by running \`npm run dev\`
4. Open your browser to the localhost link that appears in your terminal.

---

## How to Edit Games and Text

Adding new games, editing existing games, or updating text information such as global news and features is very straightforward.

All the data is centralized in the `src/data/games.ts` file.

### 1. Adding a New Game

To add a new game to the hub, open `src/data/games.ts` and add a new object to the `games` array.

A game object looks like this:

```typescript
{
  id: 'my-new-game',
  name: 'MY NEW GAME',
  icon: 'Gamepad2', // Lucide React icon name
  status: 'UNDETECTED', // 'UNDETECTED' | 'DETECTED' | 'UPDATING'
  version: 'v1.0.0',
  lastUpdated: 'Just now',
  description: 'A brief description of the game script and features.',
  loadstring: 'loadstring(game:HttpGet("YOUR_LINK_HERE"))()',
  keyLink: 'https://gateway.vision/key/my-new-game', // Optional
  thumbnail: 'https://tr.rbxcdn.com/1a74d22cb434253db93cb6661ec4df6c/768/432/Image/Webp', // Optional, displays as blurred background on Honeycomb tile
  themeColor: '#00d2ff', // Dynamic color used for buttons, texts, and active states
  gradientColors: {
    from: 'from-[#10b981]',
    to: 'to-[#059669]',
    shadow: 'shadow-[0_0_30px_rgba(16,185,129,0.3)]',
  },
  features: [ ... ],
  updates: [ ... ],
  roadmap: [ ... ]
}
```

The game will automatically populate in the Honeycomb selector on the Home page.

### 2. Modifying Existing Information

- Open `src/data/games.ts`.
- Find the specific game object.
- Change `loadstring`, `status`, `lastUpdated`, or `keyLink` to reflect the current state.
- Update the `gradientColors` to modify the visual theme of the script page. Look up Tailwind gradient colors to use.
- Update `thumbnail` with a URL to an image or Roblox thumbnail. This will display behind the game tile in the Honeycomb game selector.
- Update `themeColor` to define the hex code color used for the specific game.

### 3. Editing Global News (Intel)

In the same file (`src/data/games.ts`), scroll to the bottom to find `globalNews`. You can add new announcements here, which will automatically show up in the "Latest Intel" widget and the global news modal.

```typescript
export const globalNews = [
  {
    id: 4,
    title: "NEW FEATURE RELEASED",
    date: "Just now",
    tag: "Feature",
    content: "We have just released an amazing new feature for..."
  },
  // ... existing news
];
```

### Features Implemented
- **Tabs**: Fully functional HashRouter implementation so navigation works cleanly on static hosting.
- **Honeycomb Selector**: A highly complex CSS/SVG grid mimicking a hexagonal launcher list. Features exact dotted outline styling using \`stroke-dasharray\` and Framer Motion interaction animations.
- **Discord Rich Embeds**: Added \`og:\` and \`twitter:\` meta tags.
