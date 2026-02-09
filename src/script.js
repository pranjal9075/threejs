// import * as THREE from "three";

// // Canvas
// const canvas = document.querySelector("canvas.webgl");

// // Scene
// const scene = new THREE.Scene();

// /**
//  * Objects
//  */
// const geometry = new THREE.BoxGeometry(1, 1, 1);
// const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
// const mesh = new THREE.Mesh(geometry, material);
// scene.add(mesh);

// /**
//  * Sizes
//  */
// const sizes = {
//   width: 800,
//   height: 600,
// };

// /**
//  * Camera
//  */
// const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
// camera.position.z = 3;
// scene.add(camera);

// /**
//  * Renderer
//  */
// const renderer = new THREE.WebGLRenderer({
//   canvas: canvas,
// });
// renderer.setSize(sizes.width, sizes.height);
// // renderer.render(scene, camera);
// function animate() {
//   requestAnimationFrame(animate);

//   // rotation
//   // mesh.rotation.x += 0.01;
//   mesh.rotation.y += 0.01;

//   renderer.render(scene, camera);
// }

// animate();

import * as THREE from "three";

const scene=new THREE.Scene();

// const geometry=new THREE.BoxGeometry(2,2,2);
// const material=new THREE.MeshBasicMaterial({color:"blue"});
// const cube=new THREE.Mesh(geometry,material);
// cube.position.x=0.7;
// cube.position.y=-0.6;
// cube.position.z=1;


// cube.scale.set(2,0.25,0.5);
// scene.add(cube);

const group=new THREE.Group();
scene.add(group);

const box1=new THREE.Mesh(
  new THREE.BoxGeometry(2,2,2),
  new THREE.MeshBasicMaterial({color:"red"})
);
group.add(box1);


const box2=new THREE.Mesh(
  new THREE.BoxGeometry(2,2,2),
  new THREE.MeshBasicMaterial({color:"blue"})
);
group.add(box2);
box2.position.x=-2;

const box3=new THREE.Mesh(
  new THREE.BoxGeometry(2,2,2),
  new THREE.MeshBasicMaterial({color:"green"})
);
group.add(box3);
box3.position.x=2;

const sizes={
  width:800,
  height:600,
}

const camera=new THREE.PerspectiveCamera(75,sizes.width/sizes.height);
camera.position.z=5;
scene.add(camera);


const canvas=document.querySelector("canvas.webgl");
const renderer=new THREE.WebGLRenderer({canvas:canvas});
renderer.setSize(sizes.width,sizes.height);
renderer.render(scene,camera);