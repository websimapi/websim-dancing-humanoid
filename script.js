import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

let scene, camera, renderer, clock, mixer;
let model;

init();
animate();

function init() {
  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf0f0f0);
  scene.fog = new THREE.Fog(0xf0f0f0, 10, 50);

  // Camera
  camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 1, 100);
  camera.position.set(0, 2, 5);

  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  document.body.appendChild(renderer.domElement);

  // Clock
  clock = new THREE.Clock();

  // Lights
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
  hemiLight.position.set(0, 20, 0);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1);
  dirLight.position.set(3, 10, 10);
  dirLight.castShadow = true;
  dirLight.shadow.camera.top = 4;
  dirLight.shadow.camera.bottom = -4;
  dirLight.shadow.camera.left = -4;
  dirLight.shadow.camera.right = 4;
  dirLight.shadow.camera.near = 0.1;
  dirLight.shadow.camera.far = 40;
  scene.add(dirLight);

  // Ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshPhongMaterial({ color: 0x999999, depthWrite: false })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Grid Helper
  const grid = new THREE.GridHelper(100, 100, 0x000000, 0x000000);
  grid.material.opacity = 0.2;
  grid.material.transparent = true;
  scene.add(grid);


  // Load Model
  const loader = new GLTFLoader();
  // Using a freely available animated humanoid model from Mixamo via Sketchfab
  // Model: "X Bot By Mixamo" (https://sketchfab.com/3d-models/x-bot-by-mixamo-0f9d5d4973554b4b9ffa99b86b4383a9)
  // Animation: "Samba Dancing By Mixamo" (https://sketchfab.com/3d-models/samba-dancing-by-mixamo-458d70f6d8094df6995c4c2d99b8f5f1)
  // Note: These models are just placeholders. Ideally, the user would provide a model.
  // For this example, I'll use a generic placeholder URL which might not work long-term.
  // It's best practice to host your own models.
  // Let's simulate the loading process with basic geometry for now,
  // as directly loading external complex models is prone to CORS issues and availability problems.

  // Instead of loading an external model, let's create a simple placeholder humanoid
  createPlaceholderHumanoid();


  // Handle window resize
  window.addEventListener('resize', onWindowResize);
}

function createPlaceholderHumanoid() {
    // Simple box-based humanoid placeholder
    const material = new THREE.MeshPhongMaterial({ color: 0x00ffff });

    // Torso
    const torsoGeometry = new THREE.BoxGeometry(0.8, 1.2, 0.4);
    const torso = new THREE.Mesh(torsoGeometry, material);
    torso.position.y = 1.6;
    torso.castShadow = true;
    torso.name = "Torso";

    // Head
    const headGeometry = new THREE.SphereGeometry(0.3, 32, 16);
    const head = new THREE.Mesh(headGeometry, material);
    head.position.y = 0.9; // Relative to torso
    head.castShadow = true;
    head.name = "Head";
    torso.add(head); // Attach head to torso

    // Limbs (simplified as boxes)
    const limbMaterial = new THREE.MeshPhongMaterial({ color: 0xff00ff });
    const armGeometry = new THREE.BoxGeometry(0.2, 1.0, 0.2);
    const legGeometry = new THREE.BoxGeometry(0.25, 1.2, 0.25);

    // Left Arm
    const leftArm = new THREE.Mesh(armGeometry, limbMaterial);
    leftArm.position.set(-0.6, 0.0, 0); // Relative to torso
    leftArm.castShadow = true;
    leftArm.name = "LeftArm";
    torso.add(leftArm);

    // Right Arm
    const rightArm = new THREE.Mesh(armGeometry, limbMaterial);
    rightArm.position.set(0.6, 0.0, 0); // Relative to torso
    rightArm.castShadow = true;
    rightArm.name = "RightArm";
    torso.add(rightArm);

    // Left Leg
    const leftLeg = new THREE.Mesh(legGeometry, limbMaterial);
    leftLeg.position.set(-0.25, -1.2, 0); // Relative to torso
    leftLeg.castShadow = true;
    leftLeg.name = "LeftLeg";
    torso.add(leftLeg);

    // Right Leg
    const rightLeg = new THREE.Mesh(legGeometry, limbMaterial);
    rightLeg.position.set(0.25, -1.2, 0); // Relative to torso
    rightLeg.castShadow = true;
    rightLeg.name = "RightLeg";
    torso.add(rightLeg);

    model = torso; // The main part of our model is the torso
    scene.add(model);

    // Basic Animation (procedural placeholder for "dance")
    mixer = new THREE.AnimationMixer(model); // Use model (torso) as the root

    // Create rotation keyframes for different body parts
    const times = [0, 0.5, 1, 1.5, 2]; // Keyframe times in seconds

    // Head nodding
    const head = model.getObjectByName('Head');
    const headRotValues = [
        0, 0, 0, // time 0
        0, 0.2, 0, // time 0.5
        0, 0, 0, // time 1
        0, -0.2, 0, // time 1.5
        0, 0, 0 // time 2
    ];
    const headRotationKF = new THREE.NumberKeyframeTrack('.children[0].rotation[y]', times, headRotValues); // Head is child 0

    // Arm waving (simple rotation)
    const leftArm = model.getObjectByName('LeftArm');
    const rightArm = model.getObjectByName('RightArm');
    const leftArmRotValues = [
        0, 0, 0,       // time 0
        0, 0, Math.PI / 4, // time 0.5
        0, 0, 0,       // time 1
        0, 0, 0,       // time 1.5
        0, 0, 0        // time 2
    ];
    const rightArmRotValues = [
        0, 0, 0,       // time 0
        0, 0, 0,       // time 0.5
        0, 0, 0,       // time 1
        0, 0, -Math.PI / 4, // time 1.5
        0, 0, 0        // time 2
    ];
    const leftArmRotationKF = new THREE.NumberKeyframeTrack('.children[1].rotation[z]', times, leftArmRotValues); // Left arm is child 1
    const rightArmRotationKF = new THREE.NumberKeyframeTrack('.children[2].rotation[z]', times, rightArmRotValues); // Right arm is child 2


    // Leg movement (simple rotation)
    const leftLeg = model.getObjectByName('LeftLeg');
    const rightLeg = model.getObjectByName('RightLeg');
     const leftLegRotValues = [
        0, 0, 0,       // time 0
        Math.PI/8, 0, 0, // time 0.5
        0, 0, 0,       // time 1
       -Math.PI/8, 0, 0, // time 1.5
        0, 0, 0        // time 2
    ];
    const rightLegRotValues = [
        0, 0, 0,       // time 0
       -Math.PI/8, 0, 0, // time 0.5
        0, 0, 0,       // time 1
        Math.PI/8, 0, 0, // time 1.5
        0, 0, 0        // time 2
    ];
    const leftLegRotationKF = new THREE.NumberKeyframeTrack('.children[3].rotation[x]', times, leftLegRotValues); // Left leg is child 3
    const rightLegRotationKF = new THREE.NumberKeyframeTrack('.children[4].rotation[x]', times, rightLegRotValues); // Right leg is child 4


    // Combine keyframes into a clip
    const clip = new THREE.AnimationClip('Dance', 2, [
        headRotationKF,
        leftArmRotationKF,
        rightArmRotationKF,
        leftLegRotationKF,
        rightLegRotationKF
    ]);

    // Play the animation
    const action = mixer.clipAction(clip);
    action.play();
}


function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();

  if (mixer) {
    mixer.update(delta);
  }

  // Optional: Add some camera movement or interaction here
  // camera.position.x = Math.sin(Date.now() * 0.0005) * 5;
  // camera.lookAt(scene.position); // Keep looking at the center

  renderer.render(scene, camera);
}

