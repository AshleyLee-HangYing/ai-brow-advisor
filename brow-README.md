# AI Brow Advisor

[Live Demo](https://ai-brow-advisor.vercel.app/)

I built this React app to explore how computer vision could help someone try out different eyebrow shapes. You can hover over a brow or tap it to see how it looks on the illustration.

![Four eyebrow styles in AI Brow Advisor](./brow-preview.png)

## Trying it with a photo

Choose a front-facing photo with both eyebrows visible. The app suggests a style, but you can switch between all four and compare them with your original photo. Everything runs in your browser, so your photo stays on your device.

## How I built it

I used MediaPipe Face Landmarker to find 478 points on a face. In JavaScript, I compared measurements like face length and cheek width to estimate one of seven face shapes. I then used a few simple rules to suggest a brow style.

One detail that mattered was the photo's aspect ratio. MediaPipe gives each point as a fraction of the image width and height. I converted those values to pixels before measuring distances so the proportions would make sense in both portrait and landscape photos.

I used SVG to draw the brow guides. You can switch to **Points** to see the landmarks behind the preview. Lighting and camera angle can affect the result, so the suggestion is just a starting point.

## Run locally

Use Node.js 24, npm and Git.

```bash
git clone https://github.com/AshleyLee-HangYing/ai-brow-advisor.git
cd ai-brow-advisor
npm ci
npm run dev
```

Open the local URL printed by Vite. No API key is required.

## Check and preview the production build

```bash
npm run lint
npm run build
npm run preview
```

The production build goes into `dist/`. Serve it at the site root so the browser can load the model and WebAssembly files.

## Author

[Ashley Lee](https://github.com/AshleyLee-HangYing) · Computer Science, University of Washington
