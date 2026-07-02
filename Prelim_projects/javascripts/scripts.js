function calc (){



const num1 = document.getElementById("num1").value;
const num2 = document.getElementById("num2").value;
const num3 = document.getElementById("num3").value;
const answer = document.getElementById("answer").value;

const number1 = parseFloat(num1)
const number2 = parseFloat(num2)
const number3 = parseFloat(num3)

const sum = number1 + number2 + number3 ;

document.getElementById("answer").textContent = sum;



}

document.getElementById("clearBtn").addEventListener("click", () => {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("num3").value = "";
    document.getElementById("answer").textContent = "Answer is shown here...";
});

const canvas = document.getElementById('fluidCanvas');
const ctx = canvas.getContext('2d');

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

let tick = 0;

function animate() {
    tick += 0.003; 
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'screen'; 

    ctx.fillStyle = 'rgba(157, 192, 139, 0.4)';
    ctx.beginPath();
    for (let x = 0; x <= canvas.width; x += 10) {
        let y = canvas.height * 0.4 + 
                Math.sin(x * 0.002 + tick) * 120 + 
                Math.sin(x * 0.005 - tick * 2) * 40;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(64, 81, 59, 0.4)';
    ctx.beginPath();
    for (let x = 0; x <= canvas.width; x += 10) {
        let y = canvas.height * 0.5 + 
                Math.sin(x * 0.003 - tick * 1.5) * 150 + 
                Math.sin(x * 0.001 + tick) * 60;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(237, 241, 214, 0.25)';
    ctx.beginPath();
    for (let x = 0; x <= canvas.width; x += 10) {
        let y = canvas.height * 0.3 + 
                Math.sin(x * 0.0015 + tick * 0.8) * 100 + 
                Math.sin(x * 0.004 + tick) * 50;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    requestAnimationFrame(animate);
}

animate();