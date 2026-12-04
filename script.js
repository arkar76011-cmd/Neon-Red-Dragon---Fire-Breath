"use strict";

const screen = document.getElementById("screen");
const canvas = document.getElementById("fireCanvas");
const ctx = canvas.getContext("2d");

const xmlns = "http://www.w3.org/2000/svg";
const xlinkns = "http://www.w3.org/1999/xlink";

let width, height;
const N = 45;
const elems = [];
const pointer = { x: 0, y: 0 };
const fireParticles = [];
let radm, rad = 0, frm = Math.random();
let breathingFire = true;

const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    radm = Math.min(width, height) / 2.5;
};

window.addEventListener("resize", resize, false);
resize();

pointer.x = width / 2;
pointer.y = height / 2;

window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    rad = 0;
}, false);

window.addEventListener("pointerdown", () => {
    breathingFire = true;
    for (let k = 0; k < 25; k++) {
        spawnFireParticle(true);
    }
});

const prepend = (use, i) => {
    const elem = document.createElementNS(xmlns, "use");
    elems[i].use = elem;
    elem.setAttributeNS(xlinkns, "xlink:href", "#" + use);
    screen.prepend(elem);
};

for (let i = 0; i < N; i++) {
    elems[i] = { use: null, x: width / 2, y: height / 2 };
}

for (let i = 1; i < N; i++) {
    if (i === 1) prepend("Cabeza", i);
    else if (i === 8 || i === 15 || i === 22) prepend("Aletas", i);
    else prepend("Espina", i);
}

const MOUTH_LOCAL_X = -30.8;
const MOUTH_LOCAL_Y = -0.35;

let mouthPos = { x: width / 2, y: height / 2, angle: 0 };

function spawnFireParticle(burst = false) {
    const spread = burst ? 0.45 : 0.18;
    const angle = mouthPos.angle + (Math.random() - 0.5) * spread;
    const speed = (burst ? 7.5 : 5.2) + Math.random() * (burst ? 7 : 4.5);

    fireParticles.push({
        x: mouthPos.x,
        y: mouthPos.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: (burst ? 6 : 3.5) + Math.random() * (burst ? 11 : 6.5),
        life: 1.0,
        decay: (burst ? 0.022 : 0.03) + Math.random() * 0.02,
        hue: Math.random() < 0.75 ? (Math.random() * 25) : (35 + Math.random() * 15)
    });
}

function updateAndDrawFire() {
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
    ctx.fillRect(0, 0, width, height);

    if (breathingFire) {
        spawnFireParticle(false);
        if (Math.random() < 0.65) spawnFireParticle(false);
    }

    ctx.globalCompositeOperation = "lighter";

    for (let i = fireParticles.length - 1; i >= 0; i--) {
        const p = fireParticles[i];

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.vy -= 0.04;
        p.radius *= 1.028;
        p.life -= p.decay;

        if (p.life <= 0 || p.radius < 0.5) {
            fireParticles.splice(i, 1);
            continue;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, `hsla(${p.hue + 20}, 100%, 75%, ${p.life})`);
        grad.addColorStop(0.4, `hsla(${p.hue}, 100%, 50%, ${p.life * 0.8})`);
        grad.addColorStop(1, `hsla(0, 100%, 20%, 0)`);

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

const run = () => {
    requestAnimationFrame(run);
    let e = elems[0];
    const ax = Math.cos(3 * frm) * rad * width / height;
    const ay = Math.sin(4 * frm) * rad * height / width;

    e.x += (ax + pointer.x - e.x) / 10;
    e.y += (ay + pointer.y - e.y) / 10;

    for (let i = 1; i < N; i++) {
        let e = elems[i];
        let ep = elems[i - 1];
        const a = Math.atan2(e.y - ep.y, e.x - ep.x);
        e.x += (ep.x - e.x + (Math.cos(a) * (100 - i)) / 5) / 4;
        e.y += (ep.y - e.y + (Math.sin(a) * (100 - i)) / 5) / 4;
        const s = (160 + 3 * (1 - i)) / 50;

        const tx = (ep.x + e.x) / 2;
        const ty = (ep.y + e.y) / 2;

        e.use.setAttributeNS(
            null,
            "transform",
            `translate(${tx},${ty}) rotate(${(180 / Math.PI) * a}) scale(${s},${s})`
        );

        if (i === 1) {
            const cosA = Math.cos(a);
            const sinA = Math.sin(a);
            const lx = MOUTH_LOCAL_X * s;
            const ly = MOUTH_LOCAL_Y * s;

            mouthPos.x = tx + (lx * cosA - ly * sinA);
            mouthPos.y = ty + (lx * sinA + ly * cosA);
            mouthPos.angle = a + Math.PI;
        }
    }

    updateAndDrawFire();

    if (rad < radm) rad++;
    frm += 0.003;

    if (rad > 60) {
        pointer.x += (width / 2 - pointer.x) * 0.05;
        pointer.y += (height / 2 - pointer.y) * 0.05;
    }
};

run();