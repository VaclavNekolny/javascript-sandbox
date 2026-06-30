const canvas = document.getElementById('my-canvas');
const ctx = canvas.getContext('2d');

canvas.width = 600;
canvas.height = 600;

const i = 0;

// Draw rectangle
ctx.fillStyle = '#dc5423';
ctx.fillRect(10, 10, 80, 80);

// Draw circle
ctx.arc(300, 300, 100, Math.PI + i, Math.PI * 2 + i, 1);
ctx.fillStyle = '#dc5423';
ctx.fill();

ctx.beginPath();
ctx.fillStyle = 'black';
ctx.arc(500, 300, 20, 0, Math.PI * 2, 1);
ctx.arc(100, 300, 20, 0, Math.PI * 2, 1);
ctx.fill();

// Draw Line
ctx.beginPath();
ctx.lineWidth = 5;
ctx.moveTo(70, 250)
ctx.lineTo(140, 260)
ctx.stroke()

ctx.beginPath();
ctx.moveTo(530, 250)
ctx.lineTo(460, 260)
ctx.stroke()

ctx.beginPath();
ctx.moveTo(300, 290)
ctx.lineTo(300, 320)
ctx.stroke()

ctx.moveTo(250, 290)
ctx.lineTo(250, 320)
ctx.stroke()

ctx.moveTo(350, 290)
ctx.lineTo(350, 320)
ctx.stroke()

ctx.moveTo(325, 290)
ctx.lineTo(325, 320)
ctx.stroke()

ctx.moveTo(275, 290)
ctx.lineTo(275, 320)
ctx.stroke()


// Draw text
ctx.beginPath()
ctx.lineWidth = 1;
ctx.font = "30px Arial"
ctx.fillStyle = "#aa9120"
ctx.fillText('Hello', 100, 550, 300)

ctx.strokeStyle = "green"
ctx.strokeText('Hello', 450, 550, 300)


const card = document.getElementById('card')
card.style.display = "none";


card.addEventListener('load', () =>{
    ctx.drawImage(card, 10, 10, 170, 130)

})