
$(function () {
    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");
    const container = document.querySelector(".my-section");

    let shapes = [];
    let shapeSize = 7;    // اندازه لوزی
    let shapeCount = 40;  // تعداد لوزی

    function setResponsiveValues() {
        // 📱 تعیین سایز و تعداد لوزی بر اساس عرض صفحه
        if (window.innerWidth <= 480) {      // موبایل کوچک
            shapeSize  = 5;
            shapeCount = 25;
        } else if (window.innerWidth <= 768) { // موبایل / تبلت
            shapeSize  = 6;
            shapeCount = 30;
        } else {                               // دسکتاپ
            shapeSize  = 7;
            shapeCount = 40;
        }
    }

    function resizeCanvas() {
        canvas.width  = container.clientWidth;
        canvas.height = container.clientHeight;
    }

    class Shape {
        constructor(x, y, size, color, dx, dy) {
            this.x = x;
            this.y = y;
            this.size = size;
            this.color = color;
            this.dx = dx;
            this.dy = dy;
        }
        draw() {
            ctx.beginPath();
            ctx.moveTo(this.x, this.y - this.size);
            ctx.lineTo(this.x + this.size, this.y);
            ctx.lineTo(this.x, this.y + this.size);
            ctx.lineTo(this.x - this.size, this.y);
            ctx.closePath();
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        update() {
            if (this.x + this.size > canvas.width || this.x - this.size < 0) this.dx *= -1;
            if (this.y + this.size > canvas.height || this.y - this.size < 0) this.dy *= -1;
            this.x += this.dx;
            this.y += this.dy;
            this.draw();
        }
    }

    function createShapes() {
        shapes = [];
        for (let i = 0; i < shapeCount; i++) {
            let x = Math.random() * (canvas.width - shapeSize * 2) + shapeSize;
            let y = Math.random() * (canvas.height - shapeSize * 2) + shapeSize;
            let dx = (Math.random() - 0.5) * 2;
            let dy = (Math.random() - 0.5) * 2;
            let color = ["#0b3a36", "#7ef5eb", "#1b9b90"][Math.floor(Math.random() * 3)];
            shapes.push(new Shape(x, y, shapeSize, color, dx, dy));
        }
    }

    function checkCollisions() {
        for (let i = 0; i < shapes.length; i++) {
            for (let j = i + 1; j < shapes.length; j++) {
                let s1 = shapes[i], s2 = shapes[j];
                let dx = s2.x - s1.x;
                let dy = s2.y - s1.y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                let minDist = s1.size + s2.size;

                if (dist < minDist) {
                    s1.dx *= -1; s1.dy *= -1;
                    s2.dx *= -1; s2.dy *= -1;

                    let overlap = (minDist - dist) / 2;
                    let angle = Math.atan2(dy, dx);
                    let moveX = overlap * Math.cos(angle);
                    let moveY = overlap * Math.sin(angle);
                    s1.x -= moveX; s1.y -= moveY;
                    s2.x += moveX; s2.y += moveY;
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        shapes.forEach(s => s.update());
        checkCollisions();
        requestAnimationFrame(animate);
    }

    // --- اجرای اولیه ---
    setResponsiveValues();  // تعیین مقدار بر اساس سایز فعلی
    resizeCanvas();
    createShapes();
    animate();

    // --- تغییر سایز صفحه ---
    window.addEventListener("resize", () => {
        setResponsiveValues();  // مقدار جدید
        resizeCanvas();
        createShapes();         // ساخت دوباره با تعداد جدید
    });
});


    const carpet = document.querySelector('.carpet-img');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          carpet.classList.add('show-animation');
          observer.unobserve(carpet);
        }
      });
    });

    observer.observe(carpet);
    
    