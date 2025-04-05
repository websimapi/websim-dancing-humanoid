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
  createPlaceholderHumanoid();

  // Handle window resize
  window.addEventListener('resize', onWindowResize);
}

function createPlaceholderHumanoid() {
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
  head.position.y = 0.9; 
  head.castShadow = true;
  head.name = "Head";
  torso.add(head); 

  // Limbs (simplified as boxes)
  const limbMaterial = new THREE.MeshPhongMaterial({ color: 0xff00ff });
  const armGeometry = new THREE.BoxGeometry(0.2, 1.0, 0.2);
  const legGeometry = new THREE.BoxGeometry(0.25, 1.2, 0.25);

  // Left Arm
  const leftArm = new THREE.Mesh(armGeometry, limbMaterial);
  leftArm.position.set(-0.6, 0.0, 0); 
  leftArm.castShadow = true;
  leftArm.name = "LeftArm";
  torso.add(leftArm);

  // Right Arm
  const rightArm = new THREE.Mesh(armGeometry, limbMaterial);
  rightArm.position.set(0.6, 0.0, 0); 
  rightArm.castShadow = true;
  rightArm.name = "RightArm";
  torso.add(rightArm);

  // Left Leg
  const leftLeg = new THREE.Mesh(legGeometry, limbMaterial);
  leftLeg.position.set(-0.25, -1.2, 0); 
  leftLeg.castShadow = true;
  leftLeg.name = "LeftLeg";
  torso.add(leftLeg);

  // Right Leg
  const rightLeg = new THREE.Mesh(legGeometry, limbMaterial);
  rightLeg.position.set(0.25, -1.2, 0); 
  rightLeg.castShadow = true;
  rightLeg.name = "RightLeg";
  torso.add(rightLeg);

  model = torso; 
  scene.add(model);

  // Basic Animation (procedural placeholder for "dance")
  mixer = new THREE.AnimationMixer(model); 

  // Create rotation keyframes for different body parts
  const times = [0, 0.5, 1, 1.5, 2]; 

  // Head nodding
  const headNode = model.getObjectByName('Head'); 
  if (!headNode) { console.error("Head node not found!"); return; }
  const headRotValues = [
      0, 0, 0, 
      0, 0.2, 0, 
      0, 0, 0, 
      0, -0.2, 0, 
      0, 0, 0 
  ];
  const headRotationKF = new THREE.NumberKeyframeTrack(`${headNode.name}.rotation[y]`, times, headRotValues.map(v => headNode.rotation.y + v)); 


  // Arm waving (simple rotation)
  const leftArmNode = model.getObjectByName('LeftArm');
  const rightArmNode = model.getObjectByName('RightArm');
  if (!leftArmNode || !rightArmNode) { console.error("Arm nodes not found!"); return; }
  const leftArmRotValues = [
      0, 0, 0,       
      0, 0, Math.PI / 4, 
      0, 0, 0,       
      0, 0, 0,       
      0, 0, 0        
  ];
  const rightArmRotValues = [
      0, 0, 0,       
      0, 0, 0,       
      0, 0, 0,       
      0, 0, -Math.PI / 4, 
      0, 0, 0        
  ];
  const leftArmRotationKF = new THREE.NumberKeyframeTrack(`${leftArmNode.name}.rotation[z]`, times, leftArmRotValues.map(v => leftArmNode.rotation.z + v));
  const rightArmRotationKF = new THREE.NumberKeyframeTrack(`${rightArmNode.name}.rotation[z]`, times, rightArmRotValues.map(v => rightArmNode.rotation.z + v));


  // Leg movement (simple rotation)
  const leftLegNode = model.getObjectByName('LeftLeg');
  const rightLegNode = model.getObjectByName('RightLeg');
  if (!leftLegNode || !rightLegNode) { console.error("Leg nodes not found!"); return; }
  const leftLegRotValues = [
      0, 0, 0,       
      Math.PI/8, 0, 0, 
      0, 0, 0,       
      -Math.PI/8, 0, 0, 
      0, 0, 0        
  ];
  const rightLegRotValues = [
      0, 0, 0,       
      -Math.PI/8, 0, 0, 
      0, 0, 0,       
      Math.PI/8, 0, 0, 
      0, 0, 0        
  ];
  const leftLegRotationKF = new THREE.NumberKeyframeTrack(`${leftLegNode.name}.rotation[x]`, times, leftLegRotValues.map(v => leftLegNode.rotation.x + v));
  const rightLegRotationKF = new THREE.NumberKeyframeTrack(`${rightLegNode.name}.rotation[x]`, times, rightLegRotValues.map(v => rightLegNode.rotation.x + v));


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

  renderer.render(scene, camera);
}