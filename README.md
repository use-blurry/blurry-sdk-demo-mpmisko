# Your Blurry SDK app

This app builds on the [Blurry SDK quickstart](https://www.useblurry.com/developers/sdk) with orbit controls and two floating meshes. It renders Seven Dials using the guide’s model IDs, initial camera position, and model rotation.

The included [Blurry SDK docs skill](.agents/skills/blurry-sdk-docs/SKILL.md) directs coding agents to official SDK guides and Markdown examples. Agents that support `.agents/skills/` can discover it automatically; for other agents, copy the skill to their supported location or reference the file in your prompt.

## Run locally

Use Node.js 22.12 or newer and a browser with WebGL2 support:

```sh
npm install
npm run dev
```

Open the URL Vite prints. Drag to orbit, scroll to zoom, and right-drag to pan. On touchscreens, use one finger to orbit or two fingers to pan and pinch to zoom. Loading requires an internet connection; no Blurry account, API key, or backend setup is needed.

## Change the scene

Edit `src/App.tsx`. Keep `SplatProvider` inside `Canvas` and place your `GaussianSplat` components inside the provider.

The coral cube and teal sphere are ordinary Three.js meshes in the same scene as the splat. Edit their geometry, materials, and positions alongside the SDK component. The lights illuminate these meshes; the splat keeps its captured appearance.

Both templates use `OrbitControls` from Three.js. Change `controls.target` in Three.js or `orbit.target` in React to choose the orbit centre. The SDK renders the splat while your app controls the camera.

To try another [demo model](https://www.useblurry.com/developers/sdk-demo-models), replace both `placeId` and `modelId` from the same row. The camera and rotation suit Seven Dials; adjust them for other models. The [data loading guide](https://www.useblurry.com/developers/sdk-loading-models) covers your own files and loading callbacks.

The SDK handles model loading. In Three.js, dispose models and the runtime when you finish using them; React adapters handle cleanup when unmounted. Keep the exact SDK version in `package.json`, commit your lockfile, and run `npm run build` after changes.

`styles.css` contains the page sizing and background. You can replace it with your preferred styling approach. TypeScript and Vite are development tools; the build produces static HTML, CSS, and JavaScript.

# Deployment

This repo will be automatically deployed by the Blurry team :)

# License

The starter code is MIT licensed; see `LICENSE`. Model assets have their own usage terms.
