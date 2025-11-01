const canvas = document.getElementById("gamewindow");
const ctx = canvas.getContext("2d");
main_size = 32
let speed = 3
const frameWidth = main_size;
const frameHeight = main_size;


const walksound1 = new Audio("walk1.mp3");
const walksound2 = new Audio("walk2.mp3");
walksound1.volume = 0.1
walksound2.volume = 0.1

let current_walk_name = 1
const spritesheet = new Image();
spritesheet.src = "pixil-frame-0 (10).png";




function walksound() {
    if (current_walk_name === "walksound1") {walksound1.play(),current_walk_name = "walksound2"} else {current_walk_name = "walksound1", walksound2.play()}
}

let player = {
    x: 100,
    y: 100,
    width: main_size,
    height: main_size,
    frameX: 0,
    frameY: 0,
};
// keys
let keys = {};
document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);







function gameloop() {
    ctx.clearRect(0,0,canvas.width, canvas.height);






    if (keys["w"]) {player.y -= speed; player.frameX = 1; player.frameY = (player.frameY + 1) % 3; walksound()}
    if (keys["s"]) {player.y += speed; player.frameX = 0; player.frameY = (player.frameY + 1) % 3; walksound()}
    if (keys["a"]) {player.x -= speed; player.frameX = 3; player.frameY = (player.frameY + 1) % 3; walksound()}
    if (keys["d"]) {player.x += speed; player.frameX = 2; player.frameY = (player.frameY + 1) % 3; walksound()}









    ctx.drawImage(spritesheet, player.frameX * frameWidth, player.frameY * frameHeight, frameWidth, frameHeight, player.x, player.y, player.width * 3, player.height * 3,);

    
}
setInterval(gameloop, 1000/10)
gameloop();