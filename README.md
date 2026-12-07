# CampusStore

CampusStore is a mobile campus-essentials browsing app built with Expo + React Native (Expo Router). Students can browse categories such as Stationery, Snacks, Study Gear, Bottles, and Room Essentials, and view the products in each category.

Theme: indigo + cream, tagline *"Ready for your next class"*, location *Greenfield University Campus*.

This is a browsing interface only — there is no checkout, cart state, payments, authentication, or backend. Tapping ADD shows a product-specific placeholder alert ("cart is coming soon").

## Milestones

| Assignment | Tag | Focus |
|---|---|---|
| A1 | `assignment-1` | Static home shell: SafeAreaView, header row, search TextInput, ScrollView category section |
| A2 | `assignment-2` | Controlled search, `Category` data model, reusable `CategoryCard`, data-driven grid, Alert on tap |
| A3 | `assignment-3` | Root Stack + native tabs, dynamic `category/[id]` route, `router.push`, `useLocalSearchParams`, `find`, invalid-ID handling |
| A4 | `assignment-4` | `Product` data model, `categoryId` relationship, reusable `ProductCard`, `filter`, product-specific ADD alert |
| A5 | `assignment-5` | `FlatList` (`numColumns={2}`, `keyExtractor`, `renderItem`), `ListHeaderComponent`, `ListEmptyComponent`, distinct unknown-category view, final polish |

Each tag builds on the previous one in the same repository.

## Navigation flow

```
Home  (src/app/(tabs)/index.tsx)  ── tap category card ──►  category/[id]  (src/app/category/[id].tsx)
      │                                                            │
      └── bottom tabs (Home / Explore)        Stack back ── returns to Home
                                            (header title: category name)
```

- Root layout `src/app/_layout.tsx` is a Stack.
- `src/app/(tabs)/_layout.tsx` is the native bottom tab navigator with Home and Explore tabs.
- `category/[id]` opens inside the root Stack (pushed on top of the tabs); the header back button returns to Home.
- Home calls `router.push({ pathname: "/category/[id]", params: { id } })` on category card press.
- An unknown id (for example `/category/999`) shows a dedicated "Category not found" view instead of crashing.

## Folder tree

```
campus-mart/
├── app.json                      # Expo config: name CampusStore, expo-router plugin
├── package.json                  # expo, expo-router, react-native, react-native-safe-area-context, …
├── README.md
├── src/
│   ├── app/
│   │   ├── _layout.tsx           # Root Stack
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx       # Native bottom tabs: Home + Explore
│   │   │   ├── index.tsx         # Home screen (search + category grid)
│   │   │   └── explore.tsx       # Explore stub screen
│   │   └── category/
│   │       └── [id].tsx          # Dynamic category detail (FlatList catalog)
│   ├── components/
│   │   ├── CategoryCard.tsx      # category + onPress props, image with error fallback
│   │   └── ProductCard.tsx       # product + onAdd props, ADD Pressable
│   └── data/
│       ├── categories.ts         # Category type + campus category list
│       └── products.ts           # Product type + campus product list
```

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // refers to a real Category.id
  name: string;
  price: number;      // numeric; currency ₹ added in UI
  quantity: string;   // pack size
  image: string;
};
```

`product.categoryId` links products to their category so `category/[id]` shows only inventory for that category (`PRODUCTS.filter(p => p.categoryId === id)`). Every `categoryId` refers to a real `Category.id`; the "Books" category has no products and is used to exercise the empty-state UI.

## Test scenarios

1. App opens on the Home tab: header (app name, tagline, campus location), search input, "Shop by Category" section all visible.
2. Type in search: the input is controlled; a clear button appears only when nonempty; "Searching for: …" preview shows when `trim()` is nonempty (data is not filtered yet).
3. Tap any category card: category detail opens with the right title and id-driven content.
4. Tab bar (Home / Explore) stays available on tab screens; category detail lives in the root Stack and the header back button returns to Home.
5. Open `/category/999` (or any unknown id): distinct "Category not found" view, no crash.
6. Open a populated category: exactly that category's products show (two per row via FlatList, `numColumns={2}`, stable `keyExtractor` returning `item.id`).
7. Tap ADD: alert names the correct product; no cart state, counters, or storage.
8. Open "Books": `ListEmptyComponent` explains the valid category has zero products — distinct from the unknown-category view.
9. List header shows category name and item count; cards stay readable on a phone viewport.
10. `npx tsc --noEmit` passes; `npx expo lint` passes.

## Screenshots

Screenshots were captured from the EAS iOS simulator:

| Screen | Screenshot |
|---|---|
| Home (location permission allowed) | ![Home](./screenshots/home-screen-allowed.png) |
| Home screen / app icon | ![Home icon](./screenshots/home-screen-app-icon.png) |
| Category detail (Stationery) | ![Category](./screenshots/category-stationery.png) |
| Empty category (Books) | ![Empty](./screenshots/category-empty.png) |
| Unknown category | ![Not found](./screenshots/category-unknown-debug.png) |

To regenerate: `npx expo start --web`, open the dev server, navigate each route, and save screenshots into `./screenshots/`.

## Running

```bash
npm install        # or: bun install
npx expo start     # or: bunx expo start
npx tsc --noEmit   # typecheck
npx expo lint      # lint
```

Tags: `assignment-1` … `assignment-5` on `main`.
