/* =========================
   HALL OF FAME 3D TROPHY
   The trophy model (/models/trophy.glb) drawn with three.js (/vendor/three, MIT licence).
   Loaded only when the Hall of Fame page opens. It spins all the time (the model's own
   360° animation) and a moving light makes the gold shine as it turns. The drawn
   trophy stays in place until the model is ready, and if 3D isn't available.
   One canvas is kept and moved into the page each time it is drawn again.
   ========================= */
const HOF3D = {state:'idle', canvas:null, renderer:null, scene:null, camera:null, mixer:null, model:null, key:null, clock:null, raf:0, failed:false};

function mountHof3D(){
  const host = document.querySelector('.hof-emblem4:not(.has-pic)');
  if(!host || HOF3D.failed) return;
  if(HOF3D.state==='ready'){ attachHof3D(host); return }
  if(HOF3D.state==='loading') return;
  try{ const c = document.createElement('canvas'); if(!(c.getContext('webgl2') || c.getContext('webgl'))) { HOF3D.failed = true; showHofFallback(); return } }catch{ HOF3D.failed = true; showHofFallback(); return }
  HOF3D.state = 'loading';
  loadHof3D().then(()=>{
    HOF3D.state = 'ready';
    const h = document.querySelector('.hof-emblem4:not(.has-pic)');
    if(h) attachHof3D(h);
  }).catch(e=>{ console.warn('3D trophy not available', e); HOF3D.failed = true; HOF3D.state = 'idle'; showHofFallback() });
}
/* 3D can't run here: show the drawn trophy instead. */
function showHofFallback(){ document.querySelectorAll('.hof-emblem4.wait3d').forEach(el=>{ el.classList.remove('wait3d'); el.classList.add('fallback') }) }
/* Start loading the trophy as soon as the app is idle, so the Hall of Fame shows it straight away. */
function preloadHof3D(){
  if(HOF3D.state!=='idle' || HOF3D.failed) return;
  try{ const c = document.createElement('canvas'); if(!(c.getContext('webgl2') || c.getContext('webgl'))){ HOF3D.failed = true; return } }catch{ HOF3D.failed = true; return }
  HOF3D.state = 'loading';
  loadHof3D().then(()=>{ HOF3D.state = 'ready'; const h = document.querySelector('.hof-emblem4:not(.has-pic)'); if(h) attachHof3D(h) })
    .catch(e=>{ console.warn('3D trophy not available', e); HOF3D.failed = true; HOF3D.state = 'idle'; showHofFallback() });
}
(window.requestIdleCallback || (f=>setTimeout(f, 2500)))(()=>setTimeout(preloadHof3D, 1500));

async function loadHof3D(){
  const THREE = await import('/vendor/three/three.module.min.js');
  const [{GLTFLoader}, {RoomEnvironment}] = await Promise.all([import('/vendor/three/GLTFLoader.js'), import('/vendor/three/RoomEnvironment.js')]);
  const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true, powerPreference:'low-power'});
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  const scene = new THREE.Scene();
  // Reflections for the metal: a soft studio room.
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.75;
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const fill = new THREE.DirectionalLight(0xfff1d6, 1.1); fill.position.set(-3, 4, 5); scene.add(fill);
  // The shine: a warm light that sweeps across the front again and again.
  const key = new THREE.PointLight(0xfff4dc, 0, 0, 1.6); scene.add(key);
  const gltf = await new GLTFLoader().loadAsync('/models/trophy.glb');
  const model = gltf.scene;
  // Centre the trophy and fit the camera to it.
  const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()), centre = box.getCenter(new THREE.Vector3());
  model.position.sub(centre);
  const wrap = new THREE.Group(); wrap.add(model); scene.add(wrap);
  const camera = new THREE.PerspectiveCamera(26, 1, 0.01, 100);
  const fitH = Math.max(size.y, size.x * 1.05) * 0.5, dist = fitH / Math.tan(THREE.MathUtils.degToRad(26/2)) * 1.12;
  camera.position.set(0, size.y*0.06, dist); camera.lookAt(0, 0, 0);
  key.position.set(0, size.y*0.3, dist*0.6);
  let mixer = null;
  if(gltf.animations && gltf.animations.length){ mixer = new THREE.AnimationMixer(model); gltf.animations.forEach(a=>mixer.clipAction(a).play()) }
  Object.assign(HOF3D, {THREE, renderer, scene, camera, mixer, model:wrap, key, canvas:renderer.domElement, clock:new THREE.Clock(), spin:!mixer, size});
  HOF3D.canvas.className = 'he6-canvas';
  HOF3D.canvas.setAttribute('aria-hidden', 'true');
}

function attachHof3D(host){
  if(HOF3D.canvas.parentElement!==host){ host.appendChild(HOF3D.canvas) }
  host.classList.add('has-3d'); host.classList.remove('wait3d');
  const px = Math.round(host.clientWidth * 0.98) || 92;
  HOF3D.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
  HOF3D.renderer.setSize(px, px, false);
  if(!HOF3D.raf) HOF3D.raf = requestAnimationFrame(tickHof3D);
}

function tickHof3D(){
  HOF3D.raf = 0;
  const c = HOF3D.canvas;
  if(!c || !c.isConnected) return;                // left the page: stop until it is drawn again
  if(document.hidden){ HOF3D.raf = requestAnimationFrame(tickHof3D); return }
  const dt = Math.min(HOF3D.clock.getDelta(), 0.1), t = HOF3D.clock.elapsedTime;
  if(HOF3D.mixer) HOF3D.mixer.update(dt);
  if(HOF3D.spin) HOF3D.model.rotation.y += dt * 0.8;
  // Shine: the light glides from left to right across the trophy every 3 seconds, brightest in the middle.
  const k = (t % 3) / 3, s = HOF3D.size;
  HOF3D.key.position.x = (k * 2 - 1) * s.y * 1.1;
  HOF3D.key.intensity = Math.sin(Math.PI * Math.min(1, k * 1.25)) * 3.2 * s.y * s.y;
  HOF3D.renderer.render(HOF3D.scene, HOF3D.camera);
  HOF3D.raf = requestAnimationFrame(tickHof3D);
}
