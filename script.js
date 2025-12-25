document.addEventListener("DOMContentLoaded", () => {
    const tree = document.getElementById("tree");
    const trunk = document.querySelector(".trunk");

    // --- TẠO CÂY (Giữ nguyên code cũ) ---
    const totalLayers = 16;
    const topOffset = 80;

    for (let i = 0; i < totalLayers; i++) {
        const layer = document.createElement("div");
        layer.className = "layer";
        const t = i / (totalLayers - 1);
        const width = 60 + (340 * Math.pow(t, 1.3));
        const height = 60 + (60 * t);
        const topPos = topOffset + (420 * t);

        layer.style.width = `${width}px`;
        layer.style.height = `${height}px`;
        layer.style.top = `${topPos}px`;
        layer.style.zIndex = 100 - i;
        layer.style.animationDelay = `${i * 0.1}s`;

        tree.insertBefore(layer, trunk);

        if (i > 1) { addOrnaments(layer, i); }
    }

    function addOrnaments(layer, index) {
        const count = Math.floor(Math.random() * 2) + 1 + Math.floor(index / 4);
        for (let j = 0; j < count; j++) {
            const ornament = document.createElement("div");
            const r = Math.random();
            if (r < 0.6) {
                ornament.className = "ornament bauble";
                const color = Math.random() > 0.5 ?
                    "radial-gradient(circle at 30% 30%, #ff5252, #b71c1c)" :
                    "radial-gradient(circle at 30% 30%, #ffd700, #f57f17)";
                ornament.style.background = color;
            } else {
                ornament.className = "ornament light";
            }
            const leftPos = 10 + Math.random() * 80;
            const topPos = 60 + Math.random() * 30;
            ornament.style.left = `${leftPos}%`;
            ornament.style.top = `${topPos}%`;
            layer.appendChild(ornament);
        }
    }

    // --- HIỆU ỨNG TUYẾT RƠI (Giữ nguyên code cũ) ---
    const snowContainer = document.getElementById("snow-container");

    function createSnow() {
        const snow = document.createElement("div");
        snow.className = "snowflake";
        const size = Math.random() * 4 + 2;
        snow.style.width = `${size}px`;
        snow.style.height = `${size}px`;
        snow.style.left = `${Math.random() * 100}vw`;
        const duration = Math.random() * 5 + 5;
        snow.style.transition = `top ${duration}s linear, opacity ${duration}s ease-out, left ${duration}s ease-in-out`;

        snowContainer.appendChild(snow);

        requestAnimationFrame(() => {
            snow.style.top = "110vh";
            snow.style.opacity = "0.1";
            const wind = (Math.random() - 0.5) * 20;
            snow.style.left = `calc(${snow.style.left} + ${wind}vw)`;
        });

        setTimeout(() => {
            snow.remove();
        }, duration * 1000);
    }
    setInterval(createSnow, 50);
    setInterval(createFloatingMessage, 800);


    // ============================================================
    // MỚI: HIỆU ỨNG CHỮ VÀ TIM BAY LÊN (FLOATING MESSAGES)
    // ============================================================
    const messageContainer = document.getElementById("floating-messages-container");

    // Danh sách các thông điệp muốn hiển thị
    const messages = [
        "Yêu bé Thy ❤️",
        "Yêu cục cưng 😘",
        "❤️",
        "Giáng sinh vui vẻ nhé!",
        "Love you!",
        "❤️❤️❤️"
    ];

    function createFloatingMessage() {
        const msgDiv = document.createElement("div");
        msgDiv.classList.add("floating-message");

        // 1. Chọn nội dung ngẫu nhiên
        const text = messages[Math.floor(Math.random() * messages.length)];
        msgDiv.innerText = text;

        // 2. Styling ngẫu nhiên
        // Vị trí xuất phát ngang (tránh sát lề quá)
        msgDiv.style.left = Math.random() * 80 + 10 + "vw";

        // Kích thước chữ (Tim thì to hơn chữ một chút)
        const fontSize = text.includes("❤️") && text.length < 5 ?
            Math.random() * 20 + 30 + "px" : // Tim to
            Math.random() * 10 + 18 + "px"; // Chữ vừa
        msgDiv.style.fontSize = fontSize;

        // Màu sắc: Vàng gold hoặc Hồng phấn
        const color = Math.random() > 0.5 ? "#ffd700" : "#ffb6c1";
        msgDiv.style.color = color;
        // Thêm hiệu ứng phát sáng cho chữ
        msgDiv.style.textShadow = `0 0 10px ${color}, 0 0 20px ${color}`;


        // 3. Animation bay lên
        // Tốc độ bay (càng nhỏ bay càng nhanh)
        const duration = Math.random() * 10 + 5; // 5s đến 10s
        msgDiv.style.animation = `floatUp ${duration}s linear forwards`;

        messageContainer.appendChild(msgDiv);

        // 4. Xóa element sau khi bay xong để tránh nặng máy
        setTimeout(() => {
            msgDiv.remove();
        }, duration * 1000);
    }

    // Tạo tin nhắn liên tục (khoảng 800ms một lần)
    setInterval(createFloatingMessage, 800);
});