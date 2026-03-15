This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

The app is configured to handle localhost conflicts automatically and currently runs on Port 3005. Feel free to re-configure this by modifying `package.json`.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3005](http://localhost:3005) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Features

- **Dedicated Order Page**: A fully animated and responsive dedicated order page for the iPhone 17 (located at `/order`), featuring dynamic product visuals, color variations, storage tier selections, quantity toggles, and seamless animations powered by Framer Motion. Color parameters can be pre-filled via URL query parameters like `/order?color=green`.


- **Dynamic 3D Model Integration**: Includes an interactive 3D model of the iPhone 17 loaded via Three.js, optimized to strictly render on the client-side to overcome hydration locking and enhance visual performance.
- **Scroll-Linked Image Sequences**: Features a fluid, high-performance scroll-linked visual introduction system where a sequence of pre-rendered frames animates relative to the user's scroll position. This is heavily optimized using `requestAnimationFrame` and smart HTML5 Canvas re-rendering to prevent stuttering and lag.
- **Hydration Resilient**: Incorporates deep UI component resilience to Next.js SSR and strict mode hydration lifecycle rendering, dynamically mitigating UI serialization mismatches.
- **Smooth Navigation and Anchoring**: Context-aware routing and navigation. Deep-linking back anchor states.
