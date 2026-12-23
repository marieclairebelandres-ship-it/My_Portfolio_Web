// Footer year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear() + " ";

// Highlight the current page in the menu
const page = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".new-links a").forEach(link => {
    if (link.getAttribute("href") === page) link.classList.add("active");
});

// Contact form check
const form = document.getElementById("contact-form");
if (form) {
    const fields = ["name", "email", "message"].map(id => document.getElementById(id));
    const status = document.getElementById("form-messaging");
    fields[2].value = ""; // removes the stray space so the placeholder shows

    form.addEventListener("submit", event => {
        event.preventDefault();
        fields.forEach(f => f.classList.toggle("invalid", !f.value.trim()));

        if (fields.some(f => !f.value.trim())) {
            status.textContent = "Please fill in all fields.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields[1].value.trim())) {
            fields[1].classList.add("invalid");
            status.textContent = "Please enter a valid email, like name@example.com.";
        } else {
            // No server yet, so nothing is actually sent
            status.textContent = "Your details look good, but this form can't send messages yet.";
        }
    });
}

// Animated network background, sharp on HD screens
const canvas = document.createElement("canvas");
canvas.id = "network";
canvas.setAttribute("aria-hidden", "true");
document.body.prepend(canvas);
const ctx = canvas.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let nodes = [], w, h;

function resize() {
    const ratio = window.devicePixelRatio || 1;
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    nodes = Array.from({ length: Math.min(90, Math.floor(w * h / 14000)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        dx: (Math.random() - .5) * .4,
        dy: (Math.random() - .5) * .4
    }));
    if (still) draw(0);
}

function draw(time) {
    ctx.clearRect(0, 0, w, h);
    nodes.forEach((a, i) => {
        if (!still) {
            a.x += a.dx;
            a.y += a.dy;
            if (a.x < 0 || a.x > w) a.dx *= -1;
            if (a.y < 0 || a.y > h) a.dy *= -1;
        }
        nodes.slice(i + 1).forEach((b, j) => {
            const distance = Math.hypot(a.x - b.x, a.y - b.y);
            if (distance > 140) return;
            ctx.strokeStyle = `rgba(41, 211, 255, ${.35 * (1 - distance / 140)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            // Data packet travelling along some links
            if ((i + j) % 9 === 0) {
                const t = (time / 2000 + i * .1) % 1;
                ctx.fillStyle = "#48ffa8";
                ctx.fillRect(a.x + (b.x - a.x) * t - 1.5, a.y + (b.y - a.y) * t - 1.5, 3, 3);
            }
        });
        ctx.fillStyle = "#29d3ff";
        ctx.beginPath();
        ctx.arc(a.x, a.y, 2, 0, Math.PI * 2);
        ctx.fill();
    });
    if (!still) requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
resize();
if (!still) requestAnimationFrame(draw);