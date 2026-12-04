import * as THREE from 'three';
    import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);

    const camera = new THREE.PerspectiveCamera(
      55, window.innerWidth / window.innerHeight, 0.1, 1000
    );
    camera.position.set(9, 8, 12);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.body.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);

    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.enablePan = true;

    controls.target.set(0, 0.5, 0);
    controls.maxPolarAngle = Math.PI / 2.05;
    controls.update();

    // Materials
    const green = new THREE.MeshStandardMaterial({ color: 0x65b84c });
    const darkGreen = new THREE.MeshStandardMaterial({ color: 0x25843d });
    const brown = new THREE.MeshStandardMaterial({ color: 0x8b542e });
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

    // Water
    addMesh(
      new THREE.CylinderGeometry(5.5, 5.5, 0.4, 12),
      water, 0, -0.75, 0
    );

    // Island
    addMesh(
      new THREE.CylinderGeometry(5, 5.3, 0.8, 10),
      green, 0, -0.25, 0
    );

    // House
    const house = addMesh(
      new THREE.BoxGeometry(2, 1.5, 2),
      new THREE.MeshStandardMaterial({ color: 0xffd19a }),
      0, 0.85, 0
    );

    // Roof
    const roof = addMesh(
      new THREE.ConeGeometry(1.65, 1.3, 4),
      new THREE.MeshStandardMaterial({ color: 0xc74737 }),
      0, 2.2, 0
    );
    roof.rotation.y = Math.PI / 4;

    // Door
    addMesh(
      new THREE.BoxGeometry(0.45, 0.85, 0.08),
      brown, 0, 0.45, 1.04
    );

    // Windows
    const windowMaterial = new THREE.MeshStandardMaterial({
      color: 0x64c9ee
    });

    addMesh(
      new THREE.BoxGeometry(0.4, 0.4, 0.08),
      windowMaterial, -0.6, 1, 1.04
    );

    addMesh(
      new THREE.BoxGeometry(0.4, 0.4, 0.08),
      windowMaterial, 0.6, 1, 1.04
    );

    // Trees
    for (let i = 0; i < 9; i++) {
      const angle = i * Math.PI * 2 / 9;
      const x = Math.cos(angle) * 3.6;
      const z = Math.sin(angle) * 3.6;

      addMesh(
        new THREE.CylinderGeometry(0.12, 0.18, 0.8, 6),
        brown, x, 0.5, z
      );

      addMesh(
        new THREE.ConeGeometry(0.65, 1.8, 6),
        darkGreen, x, 1.65, z
      );
    }

    // Mountains
    for (let i = 0; i < 3; i++) {
      const mountain = addMesh(
        new THREE.ConeGeometry(1.1, 2.7 + i * 0.3, 5),
        new THREE.MeshStandardMaterial({ color: 0x78918c }),
        -3 + i * 2.5, 1.45, -2.7
      );
      mountain.rotation.y = i * 0.5;
    }

    // Flowers
    const flowerColors = [0xff4b8b, 0xffe34d, 0xffffff];

    for (let i = 0; i < 18; i++) {
      const angle = i * 2.4;
      const x = Math.cos(angle) * (1.8 + (i % 3) * 0.35);
      const z = Math.sin(angle) * (1.8 + (i % 3) * 0.35);

      addMesh(
        new THREE.SphereGeometry(0.13, 6, 6),
        new THREE.MeshStandardMaterial({
          color: flowerColors[i % 3]
        }),
        x, 0.25, z
      );
    }

    // Sun
    const sun = addMesh(
      new THREE.SphereGeometry(0.8, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffdf70 }),
      -7, 7, -7
    );

    // Clouds
    const clouds = [];

    for (let i = 0; i < 4; i++) {
      const cloud = new THREE.Group();

      for (let j = 0; j < 3; j++) {
        const part = new THREE.Mesh(
          new THREE.SphereGeometry(0.6, 8, 8),
          new THREE.MeshStandardMaterial({ color: 0xffffff })
        );

        part.position.set(j * 0.65, j % 2 * 0.2, 0);
        cloud.add(part);
      }

      cloud.position.set(-7 + i * 4, 6 + (i % 2), -4);
      scene.add(cloud);
      clouds.push(cloud);
    }

    // Lighting

// Stone Path
const stoneMaterial = new THREE.MeshStandardMaterial({
  color: 0xb9b5a5
});

for (let i = 0; i < 5; i++) {
  const stone = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.3, 0.12, 6),
    stoneMaterial
  );

  stone.position.set(0, 0.2, 1.5 + i * 0.55);
  scene.add(stone);
}

// Waterfall
const waterfall = new THREE.Mesh(
  new THREE.BoxGeometry(0.7, 1.7, 0.15),
  new THREE.MeshStandardMaterial({
    color: 0x55ccff,
    transparent: true,
    opacity: 0.75
  })
);

waterfall.position.set(4.7, -0.5, 0);
scene.add(waterfall);

// Boat
const boat = new THREE.Group();

const boatBody = new THREE.Mesh(
  new THREE.BoxGeometry(1.3, 0.25, 0.7),
  new THREE.MeshStandardMaterial({ color: 0x9b542b })
);
boatBody.position.y = 0;
boat.add(boatBody);

const sail = new THREE.Mesh(
  new THREE.ConeGeometry(0.5, 1.2, 4),
  new THREE.MeshStandardMaterial({ color: 0xffffff })
);
sail.position.set(0, 0.7, 0);
sail.rotation.z = Math.PI / 2;
boat.add(sail);

boat.position.set(6, -0.3, 2);
scene.add(boat);

// Extra Trees
for (let i = 0; i < 5; i++) {
  const x = -3 + i * 1.3;
  const z = -4;

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.15, 0.8, 6),
    brown
  );
  trunk.position.set(x, 0.4, z);
  scene.add(trunk);

  const leaves = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 7, 6),
    darkGreen
  );
  leaves.position.set(x, 1.2, z);
  scene.add(leaves);
}

    scene.add(new THREE.AmbientLight(0xffffff, 1.3));

    const sunlight = new THREE.DirectionalLight(0xffffff, 2.5);
    sunlight.position.set(5, 10, 5);
    sunlight.castShadow = true;
    scene.add(sunlight);

    // HOUSE LIGHTING

    const houseLight = new THREE.PointLight(
      0xffaa55,
      3,
      5
    );

    houseLight.position.set(0, 1.3, 1.5);
    scene.add(houseLight);

    // Warm window glow
    const windowGlow = new THREE.MeshBasicMaterial({
      color: 0xffe6a3
    });

    const glowingWindow = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.3, 0.04),
      windowGlow
    );

    glowingWindow.position.set(0, 1, 1.1);
    scene.add(glowingWindow);

    // Sun glow
    const sunGlow = new THREE.Mesh(
      new THREE.SphereGeometry(1.05, 16, 16),
      new THREE.MeshBasicMaterial({
        color: 0xffd66b,
        transparent: true,
        opacity: 0.2
      })
    );

    sun.add(sunGlow);
    sunGlow.position.set(0, 0, 0);

    // DAY AND NIGHT SYSTEM

    let isNight = false;

    // Moon
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.65, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xf5f3d5 })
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
      new THREE.Float32BufferAttribute(starPositions, 3)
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

    // Night lighting
    const nightLight = new THREE.AmbientLight(0x536b99, 0);
    scene.add(nightLight);

    // Control panel
    const panel = document.createElement('div');
    panel.id = 'controls-panel';
    panel.innerHTML = `
      <button id="dayNightBtn">🌙 Night Mode</button>
      <button id="resetBtn">📷 Reset Camera</button>
    `;

    document.body.appendChild(panel);

    // Day and night button
    document.getElementById('dayNightBtn').addEventListener('click', () => {
      isNight = !isNight;

      if (isNight) {
        scene.background.set(0x101b3d);
        sunlight.intensity = 0.15;
        nightLight.intensity = 1.5;
        houseLight.intensity = 3;
        glowingWindow.visible = true;
        sun.visible = false;
        moon.visible = true;
        stars.visible = true;

        document.getElementById('dayNightBtn').textContent =
          '☀️ Day Mode';
      } else {
        scene.background.set(0x87ceeb);
        sunlight.intensity = 2.5;
        nightLight.intensity = 0;
        houseLight.intensity = 0.5;
        glowingWindow.visible = false;
        sun.visible = true;
        moon.visible = false;
        stars.visible = false;

        document.getElementById('dayNightBtn').textContent =
          '🌙 Night Mode';
      }
    });

    // Reset camera
    document.getElementById('resetBtn').addEventListener('click', () => {
      controls.reset();

      camera.position.set(9, 8, 12);
      controls.target.set(0, 0.5, 0);
      controls.update();
    });

    // BIRDS SYSTEM

    const birds = [];

    for (let i = 0; i < 5; i++) {
      const bird = new THREE.Group();

      // Bird body
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0x333344 })
      );
      body.scale.set(1.5, 0.7, 0.7);
      bird.add(body);

      // Wings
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

      bird.position.set(
        -5 + i * 2,
        4 + Math.random() * 2,
        -3
      );

      scene.add(bird);

      birds.push({
        bird,
        leftWing,
        rightWing,
        offset: i
      });
    }

    // BUTTERFLIES SYSTEM

    const butterflies = [];

    const butterflyColors = [
      0xff66aa,
      0xffdd44,
      0x66ccff,
      0xaa77ff
    ];

    for (let i = 0; i < 7; i++) {
      const butterfly = new THREE.Group();

      const color = butterflyColors[i % butterflyColors.length];

      const wingMaterial = new THREE.MeshStandardMaterial({
        color: color,
        side: THREE.DoubleSide
      });

      // Left wing
      const left = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 8, 8),
        wingMaterial
      );

      left.scale.set(1, 0.8, 0.35);
      left.position.x = -0.2;

      // Right wing
      const right = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 8, 8),
        wingMaterial
      );

      right.scale.set(1, 0.8, 0.35);
      right.position.x = 0.2;

      // Body
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 0.4, 6),
        new THREE.MeshStandardMaterial({ color: 0x333333 })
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
        offset: i
      });
    }

    // WATER EFFECTS

    const waterRings = [];

    for (let i = 0; i < 5; i++) {
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x9beaff,
        transparent: true,
        opacity: 0.5
      });

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.35 + i * 0.12, 0.025, 8, 48),
        ringMaterial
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
      new THREE.Float32BufferAttribute(sparklePositions, 3)
    );

    const sparkles = new THREE.Points(
      sparkleGeometry,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.06
      })
    );

    scene.add(sparkles);

    // Animation
    function animate() {
      requestAnimationFrame(animate);

      const time = performance.now() * 0.001;

      // Animate water rings
      waterRings.forEach((ring, i) => {
        const scale = 1 + Math.sin(time * 2 + i) * 0.08;

        ring.scale.set(scale, scale, scale);
        ring.material.opacity =
          0.3 + Math.sin(time * 3 + i) * 0.15;
      });

      // Animate water sparkles
      sparkles.rotation.y = Math.sin(time * 0.3) * 0.08;

      // Animate house light
      houseLight.intensity = isNight
        ? 3 + Math.sin(time * 2) * 0.4
        : 0.5;

      // Window glow
      glowingWindow.visible = isNight;

      // Animate birds
      birds.forEach((item) => {
        const t = time * 5 + item.offset;

        item.bird.position.x += 0.008;

        item.bird.position.y += Math.sin(t) * 0.003;

        item.leftWing.rotation.z = Math.sin(t) * 0.6;
        item.rightWing.rotation.z = -Math.sin(t) * 0.6;

        if (item.bird.position.x > 10) {
          item.bird.position.x = -10;
        }
      });

      // Animate butterflies
      butterflies.forEach((item) => {
        const t = time * 2 + item.offset;

        item.butterfly.position.x += Math.sin(t) * 0.006;
        item.butterfly.position.y += Math.sin(t * 2) * 0.008;
        item.butterfly.position.z += Math.cos(t) * 0.006;

        item.butterfly.rotation.y = Math.sin(t) * 0.5;

        item.left.rotation.y = Math.sin(t * 8) * 0.7;
        item.right.rotation.y = -Math.sin(t * 8) * 0.7;
      });

      // Boat floating
      boat.position.y = -0.3 + Math.sin(time * 2) * 0.08;
      boat.rotation.z = Math.sin(time) * 0.025;
      

      // Waterfall animation
      waterfall.position.y = -0.5 + Math.sin(time * 3) * 0.04;

      // Clouds movement
      clouds.forEach((cloud) => {
        cloud.position.x += 0.003;
        if (cloud.position.x > 10) cloud.position.x = -10;
      });

      controls.update();
      renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const welcomeScreen = document.getElementById('welcomeScreen');
    const startBtn = document.getElementById('startBtn');

    startBtn.addEventListener('click', () => {
      welcomeScreen.style.opacity = '0';

      setTimeout(() => {
        welcomeScreen.style.display = 'none';
      }, 1000);
    });

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const infoBox = document.getElementById('infoBox');
    const infoTitle = document.getElementById('infoTitle');
    const infoText = document.getElementById('infoText');

    const interactiveObjects = [];

    function makeInteractive(object, title, description) {
      object.userData.title = title;
      object.userData.description = description;
      interactiveObjects.push(object);
    }

    makeInteractive(house, 'My House', 'A cozy little house on the island!');
    makeInteractive(boat, 'My Boat', 'A little boat exploring the ocean!');

    window.addEventListener('click', (event) => {
      if (event.target.closest('button, #aboutBox, #infoBox') ||
          welcomeScreen.style.display !== 'none') {
        return;
      }

      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      const hits = raycaster.intersectObjects(interactiveObjects, true);

      if (hits.length > 0) {
        let object = hits[0].object;

        while (object && !object.userData.title) {
          object = object.parent;
        }

        if (object && object.userData.title) {
          infoTitle.textContent = object.userData.title;
          infoText.textContent = object.userData.description;
          infoBox.style.display = 'block';
        }
      }
    });

    document.getElementById('closeInfo').addEventListener('click', () => {
      infoBox.style.display = 'none';
    });

    const soundBtn = document.getElementById('soundBtn');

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

    const aboutBox = document.getElementById('aboutBox');

    document.getElementById('aboutBtn').addEventListener('click', () => {
      aboutBox.style.display = 'block';
    });

    document.getElementById('closeAbout').addEventListener('click', () => {
      aboutBox.style.display = 'none';
    });