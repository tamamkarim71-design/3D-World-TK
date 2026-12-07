
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { XRControllerModelFactory } from 'three/addons/webxr/XRControllerModelFactory.js';

// ==========================================
// SCENE
// ==========================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(9, 8, 12);

// ==========================================
// RENDERER
// ==========================================

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');

document.body.appendChild(renderer.domElement);

// ==========================================
// VR BUTTON
// ==========================================

const vrButton = VRButton.createButton(renderer);

document.body.appendChild(vrButton);

function updateVRButton() {
    vrButton.style.setProperty('position', 'fixed', 'important');
    vrButton.style.setProperty('top', '20px', 'important');
    vrButton.style.setProperty('right', '20px', 'important');
    vrButton.style.setProperty('left', 'auto', 'important');
    vrButton.style.setProperty('bottom', 'auto', 'important');
    vrButton.style.setProperty('width', '150px', 'important');
    vrButton.style.setProperty('z-index', '100', 'important');
}

updateVRButton();

new MutationObserver(updateVRButton).observe(vrButton, {
    childList: true,
    subtree: true
});

// ==========================================
// PLAYER
// ==========================================

const player = new THREE.Group();
scene.add(player);
player.add(camera);

// ==========================================
// ORBIT CONTROLS
// ==========================================

const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enableRotate = true;
controls.enableZoom = true;
controls.enablePan = true;
controls.target.set(0, 0.5, 0);
controls.maxPolarAngle = Math.PI / 2.05;
controls.update();

// ==========================================
// MATERIALS
// ==========================================

const green = new THREE.MeshStandardMaterial({
    color: 0x65b84c
});

const darkGreen = new THREE.MeshStandardMaterial({
    color: 0x25843d
});

const brown = new THREE.MeshStandardMaterial({
    color: 0x8b542e
});

const water = new THREE.MeshStandardMaterial({
    color: 0x269dd0,
    roughness: 0.3,
    metalness: 0.1
});

function addMesh(geometry, material, x, y, z) {
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    scene.add(mesh);

    return mesh;
}

// ==========================================
// WATER AND ISLAND
// ==========================================

addMesh(
    new THREE.CylinderGeometry(5.5, 5.5, 0.4, 12),
    water,
    0, -0.75, 0
);

addMesh(
    new THREE.CylinderGeometry(5, 5.3, 0.8, 10),
    green,
    0, -0.25, 0
);

// ==========================================
// HOUSE
// ==========================================

const house = addMesh(
    new THREE.BoxGeometry(2, 1.5, 2),
    new THREE.MeshStandardMaterial({
        color: 0xffd19a
    }),
    0, 0.85, 0
);

const roof = addMesh(
    new THREE.ConeGeometry(1.65, 1.3, 4),
    new THREE.MeshStandardMaterial({
        color: 0xc74737
    }),
    0, 2.2, 0
);

roof.rotation.y = Math.PI / 4;

// Door

addMesh(
    new THREE.BoxGeometry(0.45, 0.85, 0.08),
    brown,
    0, 0.45, 1.04
);

// Windows

const windowMaterial = new THREE.MeshStandardMaterial({
    color: 0x64c9ee
});

addMesh(
    new THREE.BoxGeometry(0.4, 0.4, 0.08),
    windowMaterial,
    -0.6, 1, 1.04
);

addMesh(
    new THREE.BoxGeometry(0.4, 0.4, 0.08),
    windowMaterial,
    0.6, 1, 1.04
);

// ==========================================
// TREES
// ==========================================

for (let i = 0; i < 9; i++) {

    const angle = i * Math.PI * 2 / 9;
    const x = Math.cos(angle) * 3.6;
    const z = Math.sin(angle) * 3.6;

    addMesh(
        new THREE.CylinderGeometry(0.12, 0.18, 0.8, 6),
        brown,
        x, 0.5, z
    );

    addMesh(
        new THREE.ConeGeometry(0.65, 1.8, 6),
        darkGreen,
        x, 1.65, z
    );
}

// Extra trees

for (let i = 0; i < 5; i++) {

    const x = -3 + i * 1.3;
    const z = -4;

    addMesh(
        new THREE.CylinderGeometry(0.1, 0.15, 0.8, 6),
        brown,
        x, 0.4, z
    );

    addMesh(
        new THREE.SphereGeometry(0.7, 7, 6),
        darkGreen,
        x, 1.2, z
    );
}

// ==========================================
// MOUNTAINS
// ==========================================

for (let i = 0; i < 3; i++) {

    const mountain = addMesh(
        new THREE.ConeGeometry(
            1.1,
            2.7 + i * 0.3,
            5
        ),
        new THREE.MeshStandardMaterial({
            color: 0x78918c
        }),
        -3 + i * 2.5,
        1.45,
        -2.7
    );

    mountain.rotation.y = i * 0.5;
}

// ==========================================
// FLOWERS
// ==========================================

const flowerColors = [
    0xff4b8b,
    0xffe34d,
    0xffffff
];

for (let i = 0; i < 18; i++) {

    const angle = i * 2.4;

    const x = Math.cos(angle) *
        (1.8 + (i % 3) * 0.35);

    const z = Math.sin(angle) *
        (1.8 + (i % 3) * 0.35);

    addMesh(
        new THREE.SphereGeometry(0.13, 6, 6),
        new THREE.MeshStandardMaterial({
            color: flowerColors[i % 3]
        }),
        x, 0.25, z
    );
}

// ==========================================
// STONE PATH
// ==========================================

const stoneMaterial = new THREE.MeshStandardMaterial({
    color: 0xb9b5a5
});

for (let i = 0; i < 5; i++) {

    addMesh(
        new THREE.CylinderGeometry(0.25, 0.3, 0.12, 6),
        stoneMaterial,
        0,
        0.2,
        1.5 + i * 0.55
    );
}

// ==========================================
// WATERFALL
// ==========================================

const waterfall = addMesh(
    new THREE.BoxGeometry(0.7, 1.7, 0.15),
    new THREE.MeshStandardMaterial({
        color: 0x55ccff,
        transparent: true,
        opacity: 0.75
    }),
    4.7, -0.5, 0
);

// ==========================================
// BOAT
// ==========================================

const boat = new THREE.Group();

const boatBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.25, 0.7),
    new THREE.MeshStandardMaterial({
        color: 0x9b542b
    })
);

boat.add(boatBody);

const sail = new THREE.Mesh(
    new THREE.ConeGeometry(0.5, 1.2, 4),
    new THREE.MeshStandardMaterial({
        color: 0xffffff
    })
);

sail.position.set(0, 0.7, 0);
sail.rotation.z = Math.PI / 2;

boat.add(sail);

boat.position.set(6, -0.3, 2);

scene.add(boat);

// ==========================================
// TABLE
// ==========================================

const table = new THREE.Group();

const tableMaterial = new THREE.MeshStandardMaterial({
    color: 0x996633,
    roughness: 0.8
});

function addPart(group, geometry, material, x, y, z) {

    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    group.add(mesh);

    return mesh;
}

addPart(
    table,
    new THREE.BoxGeometry(1.5, 0.12, 0.9),
    tableMaterial,
    0, 0.85, 0
);

for (const x of [-0.6, 0.6]) {
    for (const z of [-0.32, 0.32]) {

        addPart(
            table,
            new THREE.BoxGeometry(0.12, 0.8, 0.12),
            tableMaterial,
            x, 0.4, z
        );
    }
}

table.position.set(1.8, 0.15, 1.8);
scene.add(table);

// ==========================================
// CHAIR
// ==========================================

const chair = new THREE.Group();

addPart(
    chair,
    new THREE.BoxGeometry(0.55, 0.1, 0.55),
    tableMaterial,
    0, 0.48, 0
);

for (const x of [-0.2, 0.2]) {
    for (const z of [-0.2, 0.2]) {

        addPart(
            chair,
            new THREE.BoxGeometry(0.08, 0.45, 0.08),
            tableMaterial,
            x, 0.225, z
        );
    }
}

addPart(
    chair,
    new THREE.BoxGeometry(0.55, 0.5, 0.08),
    tableMaterial,
    0, 0.8, -0.24
);

chair.position.set(2.8, 0.15, 1.8);
chair.rotation.y = -Math.PI / 2;

scene.add(chair);

// ==========================================
// GRABBABLE OBJECTS
// ==========================================

const grabbableObjects = [];

// Red cube

const redCube = addMesh(
    new THREE.BoxGeometry(0.3, 0.3, 0.3),
    new THREE.MeshStandardMaterial({
        color: 0xff2222,
        roughness: 0.4
    }),
    1.4, 1.21, 1.8
);

redCube.name = 'Red Cube';

grabbableObjects.push(redCube);

// Blue sphere

const blueSphere = addMesh(
    new THREE.SphereGeometry(0.17, 24, 16),
    new THREE.MeshStandardMaterial({
        color: 0x2266ff,
        roughness: 0.3
    }),
    2.1, 1.23, 1.8
);

blueSphere.name = 'Blue Sphere';

grabbableObjects.push(blueSphere);

// Yellow cylinder

const yellowCylinder = addMesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.3, 16),
    new THREE.MeshStandardMaterial({
        color: 0xffdd22
    }),
    1.8, 1.21, 2.05
);

yellowCylinder.name = 'Yellow Cylinder';

grabbableObjects.push(yellowCylinder);

// ==========================================
// VR CONTROLLERS
// ==========================================

const controller1 = renderer.xr.getController(0);
const controller2 = renderer.xr.getController(1);

player.add(controller1);
player.add(controller2);

const controllerModelFactory =
    new XRControllerModelFactory();

const controllerGrip1 =
    renderer.xr.getControllerGrip(0);

controllerGrip1.add(
    controllerModelFactory.createControllerModel(
        controllerGrip1
    )
);

player.add(controllerGrip1);

const controllerGrip2 =
    renderer.xr.getControllerGrip(1);

controllerGrip2.add(
    controllerModelFactory.createControllerModel(
        controllerGrip2
    )
);

player.add(controllerGrip2);

// ==========================================
// CONTROLLER LASER RAYS
// ==========================================

const laserGeometry = new THREE.BufferGeometry()
    .setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, -1)
    ]);

function createLaser(controller) {

    const material = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.85
    });

    const laser = new THREE.Line(
        laserGeometry,
        material
    );

    laser.name = 'laser';
    laser.scale.z = 5;

    controller.add(laser);

    return laser;
}

createLaser(controller1);
createLaser(controller2);

// ==========================================
// VR GRABBING SYSTEM
// ==========================================

const vrRaycaster = new THREE.Raycaster();
const rotationMatrix = new THREE.Matrix4();

function getVRIntersections(controller) {

    scene.updateMatrixWorld(true);

    rotationMatrix.identity()
        .extractRotation(controller.matrixWorld);

    vrRaycaster.ray.origin.setFromMatrixPosition(
        controller.matrixWorld
    );

    vrRaycaster.ray.direction
        .set(0, 0, -1)
        .applyMatrix4(rotationMatrix)
        .normalize();

    vrRaycaster.far = 10;

    const availableObjects = grabbableObjects.filter(
        object => !object.userData.grabbedBy
    );

    return vrRaycaster.intersectObjects(
        availableObjects,
        false
    );
}

function onSelectStart(event) {

    const controller = event.target;

    if (controller.userData.selected) {
        return;
    }

    const intersections = getVRIntersections(controller);

    if (intersections.length === 0) {
        return;
    }

    const object = intersections[0].object;

    object.userData.grabbedBy = controller;

    // Attach object to controller while preserving position.

    controller.attach(object);

    controller.userData.selected = object;

    const laser = controller.getObjectByName('laser');

    if (laser) {
        laser.material.color.set(0x00ff88);
        laser.scale.z = intersections[0].distance;
    }
}

function onSelectEnd(event) {

    const controller = event.target;

    const object = controller.userData.selected;

    if (!object) {
        return;
    }

    // Return object to scene without changing its position.

    scene.attach(object);

    delete object.userData.grabbedBy;
    delete controller.userData.selected;

    const laser = controller.getObjectByName('laser');

    if (laser) {
        laser.material.color.set(0xffffff);
        laser.scale.z = 5;
    }
}

controller1.addEventListener(
    'selectstart',
    onSelectStart
);

controller1.addEventListener(
    'selectend',
    onSelectEnd
);

controller2.addEventListener(
    'selectstart',
    onSelectStart
);

controller2.addEventListener(
    'selectend',
    onSelectEnd
);

controller1.addEventListener(
    'disconnected',
    onSelectEnd
);

controller2.addEventListener(
    'disconnected',
    onSelectEnd
);

// ==========================================
// VR HOVER EFFECT
// ==========================================

function updateController(controller) {

    const laser = controller.getObjectByName('laser');

    if (!laser) {
        return;
    }

    if (controller.userData.selected) {
        laser.material.color.set(0x00ff88);
        return;
    }

    const intersections = getVRIntersections(controller);

    if (intersections.length > 0) {

        laser.scale.z = intersections[0].distance;
        laser.material.color.set(0x00ff88);

    } else {

        laser.scale.z = 5;
        laser.material.color.set(0xffffff);
    }
}

// ==========================================
// ENTER AND EXIT VR
// ==========================================

const savedCameraPosition = new THREE.Vector3();
const savedCameraQuaternion = new THREE.Quaternion();
const savedControlsTarget = new THREE.Vector3();

renderer.xr.addEventListener('sessionstart', () => {

    savedCameraPosition.copy(camera.position);
    savedCameraQuaternion.copy(camera.quaternion);
    savedControlsTarget.copy(controls.target);

    controls.enabled = false;

    camera.position.set(0, 0, 0);
    camera.quaternion.identity();

    // Player starts near the table, facing the house.

    player.position.set(1.8, 0.15, 3.2);
    player.rotation.set(0, 0, 0);

    renderer.shadowMap.enabled = false;

    const welcome = document.getElementById('welcomeScreen');

    if (welcome) {
        welcome.style.display = 'none';
    }

    document.getElementById('infoBox').style.display = 'none';
    document.getElementById('aboutBox').style.display = 'none';

});

renderer.xr.addEventListener('sessionend', () => {

    onSelectEnd({ target: controller1 });
    onSelectEnd({ target: controller2 });

    player.position.set(0, 0, 0);
    player.rotation.set(0, 0, 0);

    camera.position.copy(savedCameraPosition);
    camera.quaternion.copy(savedCameraQuaternion);

    controls.target.copy(savedControlsTarget);
    controls.enabled = true;
    controls.update();

    renderer.shadowMap.enabled = true;
});

// ==========================================
// DESKTOP MOUSE GRABBING
// ==========================================

const mouse = new THREE.Vector2();
const raycaster = new THREE.Raycaster();

const dragPlane = new THREE.Plane();
const dragPoint = new THREE.Vector3();
const dragOffset = new THREE.Vector3();
const cameraDirection = new THREE.Vector3();

let draggedObject = null;
let activePointerId = null;

const canvas = renderer.domElement;

function updateMouse(event) {

    const rect = canvas.getBoundingClientRect();

    mouse.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    mouse.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
}

canvas.addEventListener('pointerdown', event => {

    if (renderer.xr.isPresenting || event.button !== 0) {
        return;
    }

    if (draggedObject) {
        return;
    }

    updateMouse(event);

    const intersections = raycaster.intersectObjects(
        grabbableObjects.filter(
            object => !object.userData.grabbedBy
        ),
        false
    );

    if (intersections.length === 0) {
        return;
    }

    draggedObject = intersections[0].object;
    draggedObject.userData.grabbedBy = 'mouse';

    controls.enabled = false;

    camera.getWorldDirection(cameraDirection);

    dragPlane.setFromNormalAndCoplanarPoint(
        cameraDirection,
        draggedObject.position
    );

    if (raycaster.ray.intersectPlane(dragPlane, dragPoint)) {

        dragOffset.copy(draggedObject.position)
            .sub(dragPoint);
    }

    activePointerId = event.pointerId;

    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = 'grabbing';

    event.preventDefault();
    event.stopImmediatePropagation();

}, true);

canvas.addEventListener('pointermove', event => {

    if (renderer.xr.isPresenting) {
        return;
    }

    updateMouse(event);

    if (draggedObject) {

        if (event.pointerId !== activePointerId) {
            return;
        }

        if (raycaster.ray.intersectPlane(
            dragPlane,
            dragPoint
        )) {

            draggedObject.position.copy(dragPoint)
                .add(dragOffset);

            draggedObject.position.y = Math.max(
                0.32,
                draggedObject.position.y
            );
        }

        return;
    }

    const intersections = raycaster.intersectObjects(
        grabbableObjects,
        false
    );

    canvas.style.cursor =
        intersections.length > 0 ? 'grab' : 'default';
});

function releaseMouseObject() {

    if (!draggedObject) {
        return;
    }

    delete draggedObject.userData.grabbedBy;

    draggedObject = null;

    if (
        activePointerId !== null &&
        canvas.hasPointerCapture(activePointerId)
    ) {
        canvas.releasePointerCapture(activePointerId);
    }

    activePointerId = null;

    controls.enabled = !renderer.xr.isPresenting;

    canvas.style.cursor = 'default';
}

canvas.addEventListener(
    'pointerup',
    releaseMouseObject
);

canvas.addEventListener(
    'pointercancel',
    releaseMouseObject
);

canvas.addEventListener(
    'lostpointercapture',
    releaseMouseObject
);

window.addEventListener(
    'blur',
    releaseMouseObject
);

// ==========================================
// SUN
// ==========================================

const sun = addMesh(
    new THREE.SphereGeometry(0.8, 16, 16),
    new THREE.MeshBasicMaterial({
        color: 0xffdf70
    }),
    -7, 7, -7
);

const sunGlow = new THREE.Mesh(
    new THREE.SphereGeometry(1.05, 16, 16),
    new THREE.MeshBasicMaterial({
        color: 0xffd66b,
        transparent: true,
        opacity: 0.2
    })
);

sun.add(sunGlow);

// ==========================================
// CLOUDS
// ==========================================

const clouds = [];

for (let i = 0; i < 4; i++) {

    const cloud = new THREE.Group();

    for (let j = 0; j < 3; j++) {

        const part = new THREE.Mesh(
            new THREE.SphereGeometry(0.6, 8, 8),
            new THREE.MeshStandardMaterial({
                color: 0xffffff
            })
        );

        part.position.set(
            j * 0.65,
            j % 2 * 0.2,
            0
        );

        cloud.add(part);
    }

    cloud.position.set(
        -7 + i * 4,
        6 + (i % 2),
        -4
    );

    scene.add(cloud);

    clouds.push(cloud);
}

// ==========================================
// LIGHTING
// ==========================================

const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.3
);

scene.add(ambientLight);

const sunlight = new THREE.DirectionalLight(
    0xffffff,
    2.5
);

sunlight.position.set(5, 10, 5);
sunlight.castShadow = true;

sunlight.shadow.mapSize.set(1024, 1024);

sunlight.shadow.camera.left = -8;
sunlight.shadow.camera.right = 8;
sunlight.shadow.camera.top = 8;
sunlight.shadow.camera.bottom = -8;

scene.add(sunlight);

const houseLight = new THREE.PointLight(
    0xffaa55,
    0.5,
    5
);

houseLight.position.set(0, 1.3, 1.5);

scene.add(houseLight);

// Window glow

const glowingWindow = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.3, 0.04),
    new THREE.MeshBasicMaterial({
        color: 0xffe6a3
    })
);

glowingWindow.position.set(0, 1, 1.1);
glowingWindow.visible = false;

scene.add(glowingWindow);

// ==========================================
// DAY AND NIGHT
// ==========================================

let isNight = false;

const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.65, 16, 16),
    new THREE.MeshBasicMaterial({
        color: 0xf5f3d5
    })
);

moon.position.set(6, 7, -6);
moon.visible = false;

scene.add(moon);

// Stars

const starGeometry = new THREE.BufferGeometry();
const starPositions = [];

for (let i = 0; i < 180; i++) {

    starPositions.push(
        (Math.random() - 0.5) * 35,
        Math.random() * 12 + 3,
        (Math.random() - 0.5) * 35
    );
}

starGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
        starPositions,
        3
    )
);

const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.09
    })
);

stars.visible = false;

scene.add(stars);

const nightLight = new THREE.AmbientLight(
    0x536b99,
    0
);

scene.add(nightLight);

// ==========================================
// CONTROL PANEL
// ==========================================

const panel = document.createElement('div');

panel.id = 'controls-panel';

panel.innerHTML = `
    <button id="dayNightBtn">🌙 Night Mode</button>
    <button id="resetBtn">📷 Reset Camera</button>
    <button id="resetObjectsBtn">↻ Reset Objects</button>
`;

document.body.appendChild(panel);

document.getElementById('dayNightBtn')
    .addEventListener('click', () => {

        isNight = !isNight;

        if (isNight) {

            scene.background.set(0x101b3d);

            sunlight.intensity = 0.15;
            ambientLight.intensity = 0.2;
            nightLight.intensity = 1.5;
            houseLight.intensity = 3;

            glowingWindow.visible = true;
            sun.visible = false;
            moon.visible = true;
            stars.visible = true;

            document.getElementById(
                'dayNightBtn'
            ).textContent = '☀️ Day Mode';

        } else {

            scene.background.set(0x87ceeb);

            sunlight.intensity = 2.5;
            ambientLight.intensity = 1.3;
            nightLight.intensity = 0;
            houseLight.intensity = 0.5;

            glowingWindow.visible = false;
            sun.visible = true;
            moon.visible = false;
            stars.visible = false;

            document.getElementById(
                'dayNightBtn'
            ).textContent = '🌙 Night Mode';
        }
    });

// Reset camera

document.getElementById('resetBtn')
    .addEventListener('click', () => {

        if (renderer.xr.isPresenting) {
            return;
        }

        player.position.set(0, 0, 0);

        camera.position.set(9, 8, 12);

        controls.target.set(0, 0.5, 0);
        controls.update();
    });

// Save original object positions

const originalTransforms = grabbableObjects.map(
    object => ({
        object: object,
        position: object.position.clone(),
        quaternion: object.quaternion.clone()
    })
);

// Reset objects

document.getElementById('resetObjectsBtn')
    .addEventListener('click', () => {

        releaseMouseObject();

        onSelectEnd({ target: controller1 });
        onSelectEnd({ target: controller2 });

        originalTransforms.forEach(item => {

            scene.attach(item.object);

            item.object.position.copy(item.position);
            item.object.quaternion.copy(item.quaternion);

            delete item.object.userData.grabbedBy;
        });
    });

// ==========================================
// BIRDS
// ==========================================

const birds = [];

for (let i = 0; i < 5; i++) {

    const bird = new THREE.Group();

    const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 8, 8),
        new THREE.MeshStandardMaterial({
            color: 0x333344
        })
    );

    body.scale.set(1.5, 0.7, 0.7);

    bird.add(body);

    const wingMaterial = new THREE.MeshStandardMaterial({
        color: 0x222233,
        side: THREE.DoubleSide
    });

    const leftWing = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.04, 0.3),
        wingMaterial
    );

    const rightWing = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.04, 0.3),
        wingMaterial
    );

    leftWing.position.set(-0.2, 0.1, -0.25);
    rightWing.position.set(-0.2, 0.1, 0.25);

    bird.add(leftWing, rightWing);

    const height = 4 + Math.random() * 2;

    bird.position.set(
        -5 + i * 2,
        height,
        -3
    );

    scene.add(bird);

    birds.push({
        bird,
        leftWing,
        rightWing,
        offset: i,
        height
    });
}

// ==========================================
// BUTTERFLIES
// ==========================================

const butterflies = [];

const butterflyColors = [
    0xff66aa,
    0xffdd44,
    0x66ccff,
    0xaa77ff
];

for (let i = 0; i < 7; i++) {

    const butterfly = new THREE.Group();

    const wingMaterial = new THREE.MeshStandardMaterial({
        color: butterflyColors[
            i % butterflyColors.length
        ],
        side: THREE.DoubleSide
    });

    const left = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 8, 8),
        wingMaterial
    );

    left.scale.set(1, 0.8, 0.35);
    left.position.x = -0.2;

    const right = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 8, 8),
        wingMaterial
    );

    right.scale.set(1, 0.8, 0.35);
    right.position.x = 0.2;

    const body = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.035,
            0.035,
            0.4,
            6
        ),
        new THREE.MeshStandardMaterial({
            color: 0x333333
        })
    );

    body.rotation.x = Math.PI / 2;

    butterfly.add(left, right, body);

    butterfly.position.set(
        Math.random() * 5 - 2.5,
        1.5 + Math.random() * 2,
        Math.random() * 5 - 2.5
    );

    scene.add(butterfly);

    butterflies.push({
        butterfly,
        left,
        right,
        offset: i,
        origin: butterfly.position.clone()
    });
}

// ==========================================
// WATER EFFECTS
// ==========================================

const waterRings = [];

for (let i = 0; i < 5; i++) {

    const ring = new THREE.Mesh(
        new THREE.TorusGeometry(
            0.35 + i * 0.12,
            0.025,
            8,
            32
        ),
        new THREE.MeshBasicMaterial({
            color: 0x9beaff,
            transparent: true,
            opacity: 0.5
        })
    );

    ring.rotation.x = Math.PI / 2;

    ring.position.set(
        5.15,
        -0.53,
        Math.sin(i * 1.5) * 0.3
    );

    scene.add(ring);

    waterRings.push(ring);
}

// Water sparkles

const sparkleGeometry = new THREE.BufferGeometry();
const sparklePositions = [];

for (let i = 0; i < 100; i++) {

    const angle = Math.random() * Math.PI * 2;
    const radius = 5.2 + Math.random() * 0.2;

    sparklePositions.push(
        Math.cos(angle) * radius,
        -0.52,
        Math.sin(angle) * radius
    );
}

sparkleGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
        sparklePositions,
        3
    )
);

const sparkles = new THREE.Points(
    sparkleGeometry,
    new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.06
    })
);

scene.add(sparkles);

// ==========================================
// WELCOME SCREEN
// ==========================================

const welcomeScreen =
    document.getElementById('welcomeScreen');

const startBtn =
    document.getElementById('startBtn');

startBtn.addEventListener('click', () => {

    welcomeScreen.style.opacity = '0';

    welcomeScreen.style.pointerEvents = 'none';

    setTimeout(() => {

        welcomeScreen.style.display = 'none';

    }, 1000);
});

// ==========================================
// INFORMATION BOX
// ==========================================

const infoBox =
    document.getElementById('infoBox');

const infoTitle =
    document.getElementById('infoTitle');

const infoText =
    document.getElementById('infoText');

const interactiveObjects = [];

function makeInteractive(object, title, description) {

    object.userData.title = title;
    object.userData.description = description;

    interactiveObjects.push(object);
}

makeInteractive(
    house,
    'My House',
    'A cozy little house on the island!'
);

makeInteractive(
    boat,
    'My Boat',
    'A little boat exploring the ocean!'
);

makeInteractive(
    chair,
    'My Chair',
    'A custom 3D chair made using Three.js.'
);

makeInteractive(
    table,
    'My Table',
    'Grab the colored objects using your mouse or VR controllers.'
);

let clickStartX = 0;
let clickStartY = 0;

canvas.addEventListener('pointerdown', event => {

    clickStartX = event.clientX;
    clickStartY = event.clientY;
});

canvas.addEventListener('click', event => {

    if (
        renderer.xr.isPresenting ||
        welcomeScreen.style.display !== 'none'
    ) {
        return;
    }

    if (
        Math.abs(event.clientX - clickStartX) > 5 ||
        Math.abs(event.clientY - clickStartY) > 5
    ) {
        return;
    }

    updateMouse(event);

    const grabbedHits = raycaster.intersectObjects(
        grabbableObjects,
        false
    );

    if (grabbedHits.length > 0) {
        return;
    }

    const hits = raycaster.intersectObjects(
        interactiveObjects,
        true
    );

    if (hits.length > 0) {

        let object = hits[0].object;

        while (object && !object.userData.title) {

            object = object.parent;
        }

        if (object && object.userData.title) {

            infoTitle.textContent =
                object.userData.title;

            infoText.textContent =
                object.userData.description;

            infoBox.style.display = 'block';
        }
    }
});

document.getElementById('closeInfo')
    .addEventListener('click', () => {

        infoBox.style.display = 'none';
    });

// ==========================================
// SOUND
// ==========================================

const soundBtn =
    document.getElementById('soundBtn');

const oceanSound = new Audio('./audio/ocean.mp3');

oceanSound.loop = true;
oceanSound.volume = 0.15;

let soundEnabled = false;

soundBtn.addEventListener('click', async () => {

    if (!soundEnabled) {

        try {

            await oceanSound.play();

            soundEnabled = true;

            soundBtn.textContent = '🔊 Sound: ON';

        } catch (error) {

            console.error('Audio error:', error);
        }

    } else {

        oceanSound.pause();

        soundEnabled = false;

        soundBtn.textContent = '🔇 Sound: OFF';
    }
});

// ==========================================
// ABOUT BOX
// ==========================================

const aboutBox =
    document.getElementById('aboutBox');

document.getElementById('aboutBtn')
    .addEventListener('click', () => {

        aboutBox.style.display = 'block';
    });

document.getElementById('closeAbout')
    .addEventListener('click', () => {

        aboutBox.style.display = 'none';
    });

// ==========================================
// UPDATE HINT
// ==========================================

const hint = document.querySelector('.hint');

if (hint) {

    hint.textContent =
        'Drag objects to move • Drag background to rotate • Scroll to zoom • ENTER VR for Meta Quest 2';
}

// ==========================================
// RESIZE
// ==========================================

window.addEventListener('resize', () => {

    if (renderer.xr.isPresenting) {
        return;
    }

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});

// ==========================================
// ANIMATION LOOP
// ==========================================

let previousTime = performance.now() * 0.001;

function animate() {

    const time = performance.now() * 0.001;

    const delta = Math.min(
        time - previousTime,
        0.05
    );

    previousTime = time;

    // Water rings

    waterRings.forEach((ring, i) => {

        const scale =
            1 + Math.sin(time * 2 + i) * 0.08;

        ring.scale.setScalar(scale);

        ring.material.opacity =
            0.3 + Math.sin(time * 3 + i) * 0.15;
    });

    // Water sparkles

    sparkles.rotation.y =
        Math.sin(time * 0.3) * 0.08;

    // House lighting

    houseLight.intensity = isNight
        ? 3 + Math.sin(time * 2) * 0.4
        : 0.5;

    glowingWindow.visible = isNight;

    // Birds

    birds.forEach(item => {

        const t = time * 5 + item.offset;

        item.bird.position.x += delta * 0.5;

        item.bird.position.y =
            item.height + Math.sin(t) * 0.1;

        item.leftWing.rotation.z =
            Math.sin(t) * 0.6;

        item.rightWing.rotation.z =
            -Math.sin(t) * 0.6;

        if (item.bird.position.x > 10) {

            item.bird.position.x = -10;
        }
    });

    // Butterflies

    butterflies.forEach(item => {

        const t = time * 2 + item.offset;

        item.butterfly.position.x =
            item.origin.x + Math.sin(t) * 0.5;

        item.butterfly.position.y =
            item.origin.y + Math.sin(t * 2) * 0.2;

        item.butterfly.position.z =
            item.origin.z + Math.cos(t) * 0.5;

        item.butterfly.rotation.y =
            Math.sin(t) * 0.5;

        item.left.rotation.y =
            Math.sin(t * 8) * 0.7;

        item.right.rotation.y =
            -Math.sin(t * 8) * 0.7;
    });

    // Floating boat

    boat.position.y =
        -0.3 + Math.sin(time * 2) * 0.08;

    boat.rotation.z =
        Math.sin(time) * 0.025;

    // Waterfall

    waterfall.position.y =
        -0.5 + Math.sin(time * 3) * 0.04;

    // Clouds

    clouds.forEach(cloud => {

        cloud.position.x += delta * 0.18;

        if (cloud.position.x > 10) {

            cloud.position.x = -10;
        }
    });

    // VR or desktop controls

    if (renderer.xr.isPresenting) {

        updateController(controller1);
        updateController(controller2);

    } else {

        if (controls.enabled) {

            controls.update();
        }
    }

    renderer.render(scene, camera);
}

// Start rendering

renderer.setAnimationLoop(animate);
