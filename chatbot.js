const chatbotToggler = document.querySelector(".chatbot-toggler");
const closeBtn = document.querySelector(".close-btn");
const chatbox = document.querySelector(".chatbox");
const chatInput = document.querySelector(".chat-input textarea");
const sendChatBtn = document.querySelector(".chat-input span");

let userMessage = null; // Variable to store user's message
const inputInitHeight = chatInput.scrollHeight;

// API configuration (Simulated AI)
const createChatLi = (message, className) => {
    // Create a chat <li> element with passed message and className
    const chatLi = document.createElement("li");
    chatLi.classList.add("chat", className);
    let chatContent = className === "outgoing" ? `<p></p>` : `<span class="fas fa-robot"></span><p></p>`;
    chatLi.innerHTML = chatContent;
    chatLi.querySelector("p").textContent = message;
    return chatLi;
}

const generateResponse = (chatElement) => {
    const API_URL = "https://api.openai.com/v1/chat/completions";
    const messageElement = chatElement.querySelector("p");

    // Simulated "AI" Logic based on Keywords
    const lowerMsg = userMessage.toLowerCase();
    let botResponse = "Maaf, saya belum mengerti. Bisa ditanyakan tentang harga, bahan, atau cara pesan?";

    if (lowerMsg.includes("halo") || lowerMsg.includes("hai") || lowerMsg.includes("hallo")) {
        botResponse = "Halo! Selamat datang di Sakinah Mukenah. Ada yang bisa saya bantu hari ini? 😊";
    } else if (lowerMsg.includes("harga") || lowerMsg.includes("biaya")) {
        botResponse = "Harga mukenah kami mulai dari Rp 185.000 untuk seri Katun Jepang dan Rp 250.000 untuk seri Silk Premium.";
    } else if (lowerMsg.includes("bahan") || lowerMsg.includes("kualitas")) {
        botResponse = "Kami menggunakan bahan Sutra Armani Premium yang lembut dan jatuh, serta Katun Jepang yang adem dan menyerap keringat. Sangat nyaman untuk ibadah lama.";
    } else if (lowerMsg.includes("kirim") || lowerMsg.includes("pengiriman") || lowerMsg.includes("ongkir")) {
        botResponse = "Kami melayani pengiriman ke seluruh Indonesia via JNE, J&T, dan SiCepat. Pengiriman dari Jakarta Selatan. Gratis ongkir untuk pembelian minimal 2 pcs!";
    } else if (lowerMsg.includes("pesan") || lowerMsg.includes("beli") || lowerMsg.includes("order")) {
        botResponse = "Untuk pemesanan, Anda bisa langsung klik tombol 'Checkout via WhatsApp' di keranjang belanja, atau hubungi CS kami di 0895-0635-0705.";
    } else if (lowerMsg.includes("alamat") || lowerMsg.includes("lokasi") || lowerMsg.includes("toko")) {
        botResponse = "Toko offline kami berlokasi di Jl. Antasari No. 10, Jakarta Selatan. Buka setiap hari pukul 09.00 - 20.00.";
    } else if (lowerMsg.includes("warna") || lowerMsg.includes("motif")) {
        botResponse = "Saat ini tersedia warna: Dusty Pink, Sage Green, Broken White, dan Navy. Motif Floral dan Polos tersedia.";
    } else if (lowerMsg.includes("terima kasih") || lowerMsg.includes("makasih")) {
        botResponse = "Sama-sama! Semoga ibadahnya semakin khusyuk. 🙏";
    } else {
        // Fallback generic responses for unhandled queries to sound more "AI-like"
        const fallbacks = [
            "Menarik! Ceritakan lebih lanjut, atau tanyakan tentang koleksi kami.",
            "Saya disini untuk membantu. Coba tanyakan spesifikasi produk kami.",
            "Maaf, sebagai AI saya masih belajar. Tapi saya tahu mukenah kami sangat nyaman!",
            "Bisa diulangi? Saya kurang paham, tapi kalau cari mukenah adem, Sakinah jawabannya."
        ];
        botResponse = fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }

    // Simulate typing delay
    setTimeout(() => {
        messageElement.textContent = botResponse;
        chatbox.scrollTo(0, chatbox.scrollHeight);
    }, 600);
}

const handleChat = () => {
    userMessage = chatInput.value.trim(); // Get user entered message and remove extra whitespace
    if (!userMessage) return;

    // Clear the input textarea and set its height to default
    chatInput.value = "";
    chatInput.style.height = `${inputInitHeight}px`;

    // Append the user's message to the chatbox
    chatbox.appendChild(createChatLi(userMessage, "outgoing"));
    chatbox.scrollTo(0, chatbox.scrollHeight);

    // Display "Thinking..." message while waiting for response
    setTimeout(() => {
        const incomingChatLi = createChatLi("Sedang mengetik...", "incoming");
        chatbox.appendChild(incomingChatLi);
        chatbox.scrollTo(0, chatbox.scrollHeight);
        generateResponse(incomingChatLi);
    }, 600);
}

chatInput.addEventListener("input", () => {
    // Adjust the height of the input textarea based on its content
    chatInput.style.height = `${inputInitHeight}px`;
    chatInput.style.height = `${chatInput.scrollHeight}px`;
});

chatInput.addEventListener("keydown", (e) => {
    // If Enter key is pressed without Shift key and the window width is gte 800px, handle the chat
    if (e.key === "Enter" && !e.shiftKey && window.innerWidth > 800) {
        e.preventDefault();
        handleChat();
    }
});

sendChatBtn.addEventListener("click", handleChat);
closeBtn.addEventListener("click", () => document.body.classList.remove("show-chatbot"));
chatbotToggler.addEventListener("click", () => document.body.classList.toggle("show-chatbot"));
