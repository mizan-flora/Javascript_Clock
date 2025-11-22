let width = 500;
let height = width;
let radius  = width/2;

let canvas;
let context;

window.onload = function(){
    canvas = document.getElementById("clock");
    canvas.width = width;
    canvas.height = height;
    context = canvas.getContext("2d");

    context.translate(radius, radius);
    radius = radius * 0.90;
    drawClock();
}

function drawClock(){
    drawFace();
    drawNumbers();
    drawTime();
    setTimeout(drawClock,1000);
}

function drawFace(){
    context.beginPath();
    context.arc(0, 0, radius, 0, 2*Math.PI);

    context.strokeStyle = "black";
    context.lineWidth = radius * 0.1; //10 percent of the radius
    context.stroke();

    context.fillStyle = "whiteSmoke";
    context.fill();
}
function drawNumbers(){
    context.font = `${radius * 0.20}px times new roman`;
    context.textBaseLine = "middle";
    context.textAlign = "center";
    context.fillStyle = "black";

    for(let num = 1; num <= 12; num++){
        let angle = num * Math.PI / 6;
        context.rotate(angle);
        context.translate(0,-radius*0.85);

        context.fillText(num.toString(), 0, 0);

        // context.rotate(angle);
        context.translate(0, radius *0.85)
        context.rotate(-angle);

    }
}

function drawTime(){
    let now = new Date();
    let hour = now.getHours() % 12;
    let minute = now.getMinutes();
    let second = now.getSeconds();

    console.log(hour,minute,second);
    let secondAngle = second * Math.PI / 30;
    context.strokeStyle = "red";
    drawHand(secondAngle, radius * 0.75, radius * 0.01);

    let minuteAngle = minute * Math.PI/30;
    context.strokeStyle = "black";
    drawHand(minuteAngle, radius * 0.70, radius * 0.02);

    let hourAngle = hour * Math.PI/6;
    hourAngle += minuteAngle/12;
    context.strokeStyle = "black";
    drawHand(hourAngle, radius * 0.50, radius * 0.03);

    context.beginPath();
    context.arc(0,0, radius*0.05, 0, 2*Math.PI);
    context.fillStyle = "black";
    context.fill();
}

function drawHand(angle, length, width){
    context.beginPath();
    context.lineWidth = width;
    context.lineCap = "round";

    context.moveTo(0,0);
    context.rotate(angle);
    context.lineTo(0, -length);
    context.stroke();
    console.log(angle);
    context.rotate(-angle);
}