# Dancing Humanoid (Placeholder)

This project displays a simple, placeholder humanoid figure performing a basic procedural "dance" animation using Three.js.

## Setup

1.  You need a local web server to run this due to browser security restrictions (CORS) when loading modules directly from the file system.
2.  Serve the `index.html` file using your web server.
3.  Open the served `index.html` in your web browser.

## Description

*   **`index.html`**: Sets up the basic HTML structure, includes an import map for Three.js, and loads the main JavaScript file (`script.js`).
*   **`script.js`**:
    *   Initializes a Three.js scene, camera, renderer, and lighting.
    *   Creates a simple ground plane and grid helper.
    *   **Creates a Placeholder Humanoid**: Instead of loading an external GLTF model (which is complex and requires hosting), this version programmatically creates a simple humanoid shape using basic Three.js geometries (boxes and spheres).
    *   **Creates a Placeholder Animation**: A simple procedural animation is created using `THREE.AnimationClip` and `THREE.KeyframeTrack`. It involves basic rotations for the head, arms, and legs to simulate a dance-like movement.
    *   Sets up an animation loop (`animate`) using `requestAnimationFrame` to update the animation mixer and render the scene.
    *   Includes a window resize handler to keep the aspect ratio correct.

## Limitations & Future Improvements

*   **Placeholder Model**: The humanoid is very basic. Ideally, a properly rigged and skinned 3D model (like a GLTF file) would be loaded. This requires hosting the model file and using `GLTFLoader`.
*   **Placeholder Animation**: The "dance" is a simple, repetitive procedural animation. Loading an actual animation clip (e.g., from a GLTF file containing animations or a separate animation file) would provide a much more realistic and complex dance.
*   **No External Files**: This version avoids loading external `.gltf` or `.glb` files to ensure it runs easily without needing specific model files hosted somewhere. To use a real model, you would replace `createPlaceholderHumanoid()` with code using `GLTFLoader` to load your model and its animations.

