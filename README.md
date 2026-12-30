# AI Brow Advisor

I built this React app to explore how computer vision could help someone try out different eyebrow shapes. 
You can hover over a brow or tap it to see how it looks on the illustration.

[Live Demo](https://ai-brow-advisor.vercel.app/)

## Features

- Detect 478 facial landmarks using MediaPipe Face Landmarker.
- Estimate seven face shapes based on facial proportions.
- Recommend personalized eyebrow styles.
- Preview four eyebrow styles through interactive hover animations.
- Overlay eyebrow guides directly on uploaded photos.
- Compare original photos, eyebrow guides, and facial landmarks.
- Process images locally in the browser for user privacy.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React | Component-based user interface |
| JavaScript | Facial analysis and application logic |
| Vite | Development and build tooling |
| MediaPipe | Facial landmark detection |
| SVG | Interactive eyebrow visualization |
| CSS | Responsive design and animations |
| WebAssembly | Browser-based model execution |

## How It Works

1. The user uploads a portrait.
2. MediaPipe detects facial landmarks.
3. The application calculates facial measurements and ratios.
4. A rule-based algorithm estimates the user's face shape.
5. The application recommends an eyebrow style and displays an interactive preview.

## Supported Face Shapes

- Oval
- Round
- Square
- Heart
- Diamond
- Oblong
- Triangle

## Eyebrow Styles

- Straight
- Soft Arch
- High Arch
- Rounded

## Getting Started

### Prerequisites

- Node.js 24 (recommended)
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/AshleyLee-HangYing/ai-brow-advisor.git
cd ai-brow-advisor
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
npm run preview
```

## Privacy

All facial analysis is performed locally in the browser.
Uploaded photos are not sent to an external server or stored by the application.

## Limitations

Face shape classification uses geometric heuristics and may be affected by lighting, camera angles, and facial expressions. Recommendations are intended for styling guidance.

## Author

Ashley Lee  
Computer Science, University of Washington

[GitHub](https://github.com/AshleyLee-HangYing)
