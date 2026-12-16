import * as THREE from 'three';
import { VRButton } from 'three/examples/jsm/webxr/VRButton.js';
import { XRControllerModelFactory } from 'three/examples/jsm/webxr/XRControllerModelFactory.js';

export interface WebXRRigHandle {
  playerRig: THREE.Group;
  controller1: THREE.XRTargetRaySpace;
  controller2: THREE.XRTargetRaySpace;
  vrButton: HTMLElement;
}

export function setupWebXRRig(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  stage: HTMLElement
): WebXRRigHandle {
  renderer.xr.enabled = true;

  // Player rig holds the camera and hand controllers so desktop & headset movement stay aligned
  const playerRig = new THREE.Group();
  playerRig.add(camera);
  scene.add(playerRig);

  // Create WebXR button detached from the DOM so Three.js cannot force "VR NOT SUPPORTED" onto desktop screens
  const vrButton = VRButton.createButton(renderer);
  vrButton.remove();
  vrButton.style.bottom = '24px';
  vrButton.style.zIndex = '11';

  if (typeof navigator !== 'undefined' && 'xr' in navigator && navigator.xr) {
    navigator.xr
      .isSessionSupported('immersive-vr')
      .then((supported) => {
        if (supported) {
          stage.appendChild(vrButton);
        }
      })
      .catch(() => {
        vrButton.remove();
      });
  }

  // Controller target rays + 3D controller models for Meta Quest / PCVR headsets
  const controllerModelFactory = new XRControllerModelFactory();

  const rayGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0, -4)
  ]);
  const rayMaterial = new THREE.LineBasicMaterial({
    color: 0xdfb558,
    transparent: true,
    opacity: 0.75
  });

  const controller1 = renderer.xr.getController(0);
  controller1.add(new THREE.Line(rayGeometry, rayMaterial));
  playerRig.add(controller1);

  const controller2 = renderer.xr.getController(1);
  controller2.add(new THREE.Line(rayGeometry, rayMaterial));
  playerRig.add(controller2);

  const controllerGrip1 = renderer.xr.getControllerGrip(0);
  controllerGrip1.add(controllerModelFactory.createControllerModel(controllerGrip1));
  playerRig.add(controllerGrip1);

  const controllerGrip2 = renderer.xr.getControllerGrip(1);
  controllerGrip2.add(controllerModelFactory.createControllerModel(controllerGrip2));
  playerRig.add(controllerGrip2);

  return {
    playerRig,
    controller1,
    controller2,
    vrButton
  };
}