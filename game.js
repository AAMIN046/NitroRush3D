// Scene Setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Light
const light = new THREE.DirectionalLight(0xffffff,1);
light.position.set(5,10,5);
scene.add(light);

// Road
const roadGeometry = new THREE.PlaneGeometry(10, 200);
const roadMaterial = new THREE.MeshStandardMaterial({ color: 0x222222 });
const road = new THREE.Mesh(roadGeometry, roadMaterial);
road.rotation.x = -Math.PI/2;
scene.add(road);

// Car Group
const car = new THREE.Group();

// Car Body
const body = new THREE.Mesh(
new THREE.BoxGeometry(1.5,0.5,3),
new THREE.MeshStandardMaterial({ color: 0xff0000 })
);
body.position.y = 0.5;
car.add(body);

// Wheels
for(let i=-1;i<=1;i+=2){
for(let j=-1;j<=1;j+=2){
let wheel = new THREE.Mesh(
new THREE.CylinderGeometry(0.4,0.4,0.3,32),
new THREE.MeshStandardMaterial({ color: 0x000000 })
);
wheel.rotation.z = Math.PI/2;
wheel.position.set(i*0.8,0.2,j*1.2);
car.add(wheel);
}
}

scene.add(car);

camera.position.set(0,5,8);
camera.lookAt(car.position);

// Obstacle
const obstacle = new THREE.Mesh(
new THREE.BoxGeometry(1,1,1),
new THREE.MeshStandardMaterial({ color: 0x00ffff })
);
resetObstacle();
scene.add(obstacle);

function resetObstacle(){
obstacle.position.set((Math.random()*6)-3,0.5,-50);
}

// Controls
window.addEventListener("touchstart", function(e){
let x = e.touches[0].clientX;
if(x < window.innerWidth/2){
car.position.x -= 1;
}else{
car.position.x += 1;
}
document.getElementById("engineSound").play();
});

// Nitro
let speed = 0.5;
document.getElementById("nitroBtn").addEventListener("click", function(){
speed = 1.5;
setTimeout(()=>{ speed = 0.5; },2000);
});

// Score
let score = 0;

function animate(){
requestAnimationFrame(animate);

road.position.z += speed;
if(road.position.z > 100) road.position.z = 0;

obstacle.position.z += speed;

if(obstacle.position.z > 5){
score++;
document.getElementById("score").innerText = "Score: " + score;
resetObstacle();
}

if(Math.abs(car.position.x - obstacle.position.x) < 1 &&
Math.abs(obstacle.position.z - car.position.z) < 1){
alert("Game Over! Score: " + score);
location.reload();
}

renderer.render(scene, camera);
}
animate();
