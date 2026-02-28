const startBtn = document.getElementById("startBtn");
const introScreen = document.getElementById("introScreen");
const proposalCard = document.getElementById("proposalCard");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const bgMusic = document.getElementById("bgMusic");

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let yesSize = 1;
let noSize = 1;

// Start proposal + music
startBtn.addEventListener("click", () => {
    introScreen.classList.add("hidden");
    proposalCard.classList.remove("hidden");
    bgMusic.play().catch(()=>{console.log("Autoplay blocked");});
});

// NO shrinks, YES grows
function moveNoButton() {
    const x = Math.random()*200 - 100;
    const y = Math.random()*200 - 100;
    noBtn.style.transform = `translate(${x}px,${y}px) scale(${noSize})`;
    yesSize += 0.25;
    yesBtn.style.transform = `scale(${yesSize})`;
    // Decrease NO button size
    noSize = Math.max(0.5, noSize - 0.1);
}
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

// YES clicked
yesBtn.addEventListener("click", () => {
    proposalCard.innerHTML = `<h1 id="typewriter"></h1>`;
    startFireworks();
    startConfetti();
    typeWriterEffect("😂 I knew it! You are mine forever ❤️ Future Mrs. Gachhadar 🙈");
});

// Fireworks
function startFireworks(){
    let particles = [];
    for(let i=0;i<100;i++){
        particles.push({
            x:canvas.width/2,
            y:canvas.height/2,
            angle:Math.random()*2*Math.PI,
            speed:Math.random()*5+2
        });
    }
    function animate(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        particles.forEach(p=>{
            p.x+=Math.cos(p.angle)*p.speed;
            p.y+=Math.sin(p.angle)*p.speed;
            ctx.beginPath();
            ctx.arc(p.x,p.y,2,0,Math.PI*2);
            ctx.fillStyle=`hsl(${Math.random()*360},100%,60%)`;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// Confetti
function startConfetti(){
    for(let i=0;i<120;i++){
        const confetti=document.createElement("div");
        confetti.classList.add("confetti-piece");
        confetti.style.left=Math.random()*100+"vw";
        confetti.style.background=`hsl(${Math.random()*360},100%,50%)`;
        confetti.style.animationDuration=(Math.random()*3+2)+"s";
        document.body.appendChild(confetti);
        setTimeout(()=>confetti.remove(),5000);
    }
}

// Typewriter
function typeWriterEffect(text){
    let i=0;
    const element=document.getElementById("typewriter");
    function type(){
        if(i<text.length){
            element.innerHTML+=text.charAt(i);
            i++;
            setTimeout(type,60);
        }
    }
    type();
}

// Floating Hearts
function createHeart(x, y){
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");
    heart.style.left = x - 10 + "px";
    heart.style.top = y - 10 + "px";
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),2000);
}
document.addEventListener("click",(e)=>{createHeart(e.clientX,e.clientY);});
document.addEventListener("touchstart",(e)=>{
    const touch = e.touches[0];
    createHeart(touch.clientX, touch.clientY);
});