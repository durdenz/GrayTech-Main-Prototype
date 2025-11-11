
import * as THREE from 'three';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Setup Global CSS Variable for Random Delay (0s -> 5s)

const root = document.documentElement;
root.style.setProperty('--random-delay', Math.random() * 5 + 's');
const variableValue = window.getComputedStyle(root).getPropertyValue('--random-delay');
console.log(`--random-delay: ${variableValue}`);

// *******************************
// Begin ThreeJS Animation Section
let model, renderer, camera, controls, clock;
const canvas = document.getElementById('heroCanvas');
const scene = new THREE.Scene();

init();

function init() {
    // Initialize Clock
    clock = new THREE.Clock();

    // Initialize Renderer
    renderer = new THREE.WebGLRenderer( { 
        antialias: true,
        canvas: canvas
    } );
    renderer.setPixelRatio( window.devicePixelRatio );
    renderer.setSize( window.innerWidth, window.innerHeight );
    renderer.setAnimationLoop( render );

    // Initialize Camera
    camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.25, 2000);
    camera.position.set(  0, 25, 10 );

    // Initialize Orbit Controls
    controls = new OrbitControls( camera, renderer.domElement );
    controls.enableDamping = true;
    controls.enableZoom = false;
    controls.minDistance = 2;
    controls.maxDistance = 10;
    controls.target.set( 0, 0, 0 );
    controls.update();

    // load the model
    const loader = new GLTFLoader();
    loader.load(
        'img/GrayTech_Logo_3DMetallic.glb',
        function (gltf) {
            model = gltf.scene;
            scene.add(model);
            render(); //render the scene for the first time
        }
    );

    // SetUp Lights
    scene.add( new THREE.AmbientLight( 0xFFFFFF, 1 ) );

    const dirLight1 = new THREE.DirectionalLight( 0xffddcc, 10 );
    dirLight1.position.set( 1, 0.75, 0.5 );
    scene.add( dirLight1 );

    const dirLight2 = new THREE.DirectionalLight( 0xccccff, 10 );
    dirLight2.position.set( - 1, 0.75, 0.5 );
    scene.add( dirLight2 );


    const dirLight3 = new THREE.DirectionalLight( 0xccccff, 10 );
    dirLight2.position.set( 0, - 0.75, 0.5 );
    scene.add( dirLight3 );

    // Initial Render
    render();

    // Set Handler for Window Rsize Events
    window.addEventListener( 'resize', onWindowResize );

}

// Handle Window Resize Events
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize( window.innerWidth, window.innerHeight );
    render();
}

// Function for Render and Animation Loop
function render() {
    if (model) model.rotation.z += 0.001;

    controls.update();
    renderer.render( scene, camera );
}

// End ThreeJS Section
// ***************************

// ***************************
// Start GSAP Section
//document.addEventListener("DOMContentLoaded", (event) => {
//     gsap.to(".halo2", {
//     rotation : 360,
//     duration : 2,
//     repeat: -1,
//     ease: "none",
//     repeatDelay: 0,
//     })
//  });

// ***************************
// Start Dynamic Content Section

// SetUp references to Dynamic content selector buttons
const dcBtn1 = document.getElementById('dcBtn1');
const dcBtn2 = document.getElementById('dcBtn2');
const dcBtn3 = document.getElementById('dcBtn3');
const dcBtn4 = document.getElementById('dcBtn4');
const dcBtn5 = document.getElementById('dcBtn5');

// On Page Load - Show Initial Dynamic Content
document.addEventListener("DOMContentLoaded", () => {
    hideAllDynamicContent();
    dcBtn1.style.color = 'red';
    document.getElementById('dcText1').style.display = 'block'; // Make Selected Content Visible
});

// Handlers for Selected Content
dcBtn1.addEventListener('click', () => {
    hideAllDynamicContent();
    dcBtn1.style.color = 'red';
    document.getElementById('dcText1').style.display = 'block'; // Make Selected Content Visible
});

dcBtn2.addEventListener('click', () => {
    hideAllDynamicContent();
    dcBtn2.style.color = 'red';
    document.getElementById('dcText2').style.display = 'block'; // Make Selected Content Visible
});

dcBtn3.addEventListener('click', () => {
    hideAllDynamicContent();
    dcBtn3.style.color = 'red';
    document.getElementById('dcText3').style.display = 'block'; // Make Selected Content Visible
});

dcBtn4.addEventListener('click', () => {
    hideAllDynamicContent();
    dcBtn4.style.color = 'red';
    document.getElementById('dcText4').style.display = 'block'; // Make Selected Content Visible
});

dcBtn5.addEventListener('click', () => {
    hideAllDynamicContent();
    dcBtn5.style.color = 'red';
    document.getElementById('dcText5').style.display = 'block'; // Make Selected Content Visible
});

// Function to hide all Dynamic Content
function hideAllDynamicContent() {
    document.querySelectorAll('.dcText').forEach( el => {
        el.style.display = 'none';
    });
    document.querySelectorAll('.dcBtn').forEach( el => {
        el.style.color = 'lightgray';
    });
}
 