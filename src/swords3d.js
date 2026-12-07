/* =========================
   HEAD TO HEAD 3D SWORDS
   Two swords (/models/sword.glb, KayKit by Kay Lousberg, CC0) drawn with three.js.
   They sway, pull back and clash in the middle with a flash, again and again,
   while a light glides over the steel. The drawn icon stays until the model is
   ready, and if 3D isn't available. One canvas is kept and moved into the page.
   ========================= */
const SW3D = {state:'idle', failed:false, raf:0};

function swordsFallback(){ document.querySelectorAll('.h2h-3d.wait3d').forEach(el=>el.classList.remove('wait3d')) }
function mountSwords3D(){
  const host = document.querySelector('.h2h-3d'); if(!host) return;
  if(SW3D.failed){ swordsFallback(); return }
  if(SW3D.state==='ready'){ attachSwords3D(host); return }
  if(SW3D.state==='loading') return;
  startSwords3D();
}
function startSwords3D(){
  if(SW3D.state!=='idle' || SW3D.failed) return;
  try{ const c = document.createElement('canvas'); if(!(c.getContext('webgl2') || c.getContext('webgl'))){ SW3D.failed = true; swordsFallback(); return } }catch{ SW3D.failed = true; swordsFallback(); return }
  SW3D.state = 'loading';
  loadSwords3D().then(()=>{ SW3D.state = 'ready'; const h = document.querySelector('.h2h-3d'); if(h) attachSwords3D(h) })
    .catch(e=>{ console.warn('3D swords not available', e); SW3D.failed = true; SW3D.state = 'idle'; swordsFallback() });
  // If it takes too long (slow connection), show the drawn swords meanwhile.
  setTimeout(()=>{ if(SW3D.state!=='ready') swordsFallback() }, 4000);
}
// Get the swords ready in the background, so Head to head shows them straight away.
(window.requestIdleCallback || (f=>setTimeout(f, 3000)))(()=>setTimeout(startSwords3D, 2500));

async function loadSwords3D(){
  const THREE = await import('/vendor/three/three.module.min.js');
  const [{GLTFLoader}, {RoomEnvironment}] = await Promise.all([import('/vendor/three/GLTFLoader.js'), import('/vendor/three/RoomEnvironment.js')]);
  const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true, powerPreference:'low-power'});
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.9;
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const fill = new THREE.DirectionalLight(0xdfe9ff, 1.2); fill.position.set(-3, 4, 5); scene.add(fill);
  const key = new THREE.PointLight(0xffffff, 0, 0, 1.6); scene.add(key);
  const flash = new THREE.PointLight(0x9cc8ff, 0, 0, 2); scene.add(flash);

  const gltf = await new GLTFLoader().loadAsync('/models/sword.glb');
  const base = gltf.scene;
  base.traverse(o=>{ if(o.isMesh && o.material){ o.material = o.material.clone(); o.material.metalness = 0.75; o.material.roughness = 0.28 } });
  const box = new THREE.Box3().setFromObject(base), size = box.getSize(new THREE.Vector3()), min = box.min.clone(), ctr = box.getCenter(new THREE.Vector3());
  // Each sword turns around its handle end, like a swing.
  const mk = () => { const m = base.clone(true); m.position.set(-ctr.x, -min.y, -ctr.z); const pivot = new THREE.Group(); pivot.add(m); return pivot };
  const L = mk(), R = mk(), H = size.y;
  L.position.set(-H*0.42, -H*0.48, 0); R.position.set(H*0.42, -H*0.48, 0);
  R.scale.x = -1;    // mirror, so the two guards face each other
  const group = new THREE.Group(); group.add(L, R); scene.add(group);

  // The spark at the crossing point.
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g2 = cv.getContext('2d'), gr = g2.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.25,'rgba(190,220,255,.9)'); gr.addColorStop(.6,'rgba(90,150,255,.25)'); gr.addColorStop(1,'rgba(90,150,255,0)');
  g2.fillStyle = gr; g2.fillRect(0,0,128,128);
  const spark = new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv), transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, opacity:0}));
  spark.scale.set(0.01,0.01,1); group.add(spark);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 100);
  const dist = (H*1.05) / Math.tan(THREE.MathUtils.degToRad(14)) * 0.62;
  camera.position.set(0, 0, dist); camera.lookAt(0, 0, 0);
  Object.assign(SW3D, {THREE, renderer, scene, camera, group, L, R, key, flash, spark, H, dist, clock:new THREE.Clock(), canvas:renderer.domElement});
  SW3D.canvas.className = 'sw3d-canvas';
  SW3D.canvas.setAttribute('aria-hidden', 'true');
}

function attachSwords3D(host){
  if(SW3D.canvas.parentElement!==host) host.appendChild(SW3D.canvas);
  host.classList.add('has-3d'); host.classList.remove('wait3d');
  const px = Math.round(host.clientWidth) || 120;
  SW3D.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
  SW3D.renderer.setSize(px, px, false);
  if(!SW3D.raf) SW3D.raf = requestAnimationFrame(tickSwords3D);
}

const swEase = {
  out: k => 1 - Math.pow(1-k, 3),
  in: k => k*k*k,
  inOut: k => k<.5 ? 4*k*k*k : 1 - Math.pow(-2*k+2, 3)/2,
};
function tickSwords3D(){
  SW3D.raf = 0;
  const c = SW3D.canvas; if(!c || !c.isConnected) return;
  if(document.hidden){ SW3D.raf = requestAnimationFrame(tickSwords3D); return }
  SW3D.clock.getDelta();
  const t = SW3D.clock.elapsedTime, P = 3.6, k = (t % P) / P, H = SW3D.H;
  // Angles from upright: crossed at 38°, pulled back to 62°, then a quick swing in.
  const cross = 0.66, back = 1.08;
  let a;
  if(k < 0.45) a = cross + (back - cross) * swEase.inOut(k / 0.45);            // pull back
  else if(k < 0.56) a = back - (back - cross + 0.06) * swEase.in((k - 0.45) / 0.11);   // swing in
  else if(k < 0.7) a = cross - 0.06 + 0.06 * swEase.out((k - 0.56) / 0.14);    // small recoil
  else a = cross;
  SW3D.L.rotation.z = -a; SW3D.R.rotation.z = a;
  // Impact: flash, spark and a tiny shake.
  const hit = k >= 0.56 ? Math.max(0, 1 - (k - 0.56) / 0.2) : 0;
  const s = 0.2 + H * 0.9 * swEase.out(1 - hit) * (hit>0 ? 1 : 0);
  SW3D.spark.material.opacity = hit * 0.95;
  SW3D.spark.scale.set(s, s, 1);
  SW3D.spark.position.set(0, -H*0.48 + H*0.42/Math.tan(cross), 0.2);   // where the blades meet
  SW3D.flash.position.set(0, SW3D.spark.position.y, H*0.6);
  SW3D.flash.intensity = hit * 6 * H * H;
  const shake = hit * 0.025;
  SW3D.group.position.set(Math.sin(t*90) * shake * H, 0, 0);
  // Slow turn, so the swords read as solid.
  SW3D.group.rotation.y = Math.sin(t * 0.7) * 0.42;
  SW3D.group.rotation.x = Math.sin(t * 0.5) * 0.08;
  // Shine: a light glides across every 3 seconds.
  const q = (t % 3) / 3;
  SW3D.key.position.set((q * 2 - 1) * H * 1.2, H * 0.3, SW3D.dist * 0.6);
  SW3D.key.intensity = Math.sin(Math.PI * Math.min(1, q * 1.25)) * 2.6 * H * H;
  SW3D.renderer.render(SW3D.scene, SW3D.camera);
  SW3D.raf = requestAnimationFrame(tickSwords3D);
}
