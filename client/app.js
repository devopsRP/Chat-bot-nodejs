async function send() {
    const input = document.getElementById("input");
    const msg = input.value;
    if (!msg) return;

    const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg })
    });

    const data = await res.json();
    const box = document.getElementById("chat-box");

    box.innerHTML += `<div class="user">${msg}</div>`;
    box.innerHTML += `<div class="bot">${data.response}</div>`;
    input.value = "";
    box.scrollTop = box.scrollHeight;
}