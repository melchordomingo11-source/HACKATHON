// References
const chatInput = document.getElementById("chat-input");
const chatBox = document.getElementById("chat-messages"); // fix id

// Send message on button click
document.getElementById("send-btn").addEventListener("click", sendMessage);

// Send message on Enter key
function handleKeyPress(event) {
    if (event.key === "Enter") sendMessage();
}

// Toggle chat visibility
function toggleChat() {
    const chatWindow = document.getElementById("chat-window");
    chatWindow.style.display = (chatWindow.style.display === "block") ? "none" : "block";
}

// Send message function
async function sendMessage() {
    const userMessage = chatInput.value.trim();
    if (!userMessage) return;

    appendMessage("user", userMessage);
    chatInput.value = "";

    try {
        const response = await fetch("http://127.0.0.1:5000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMessage })
        });


        const data = await response.json();
        appendMessage("bot", data.answer);
    } catch (err) {
        appendMessage("bot", "Sorry, there was an error. Please try again.");
        console.error(err);
    }
}

// Append messages
function appendMessage(sender, message) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("chat-message", sender);
    msgDiv.textContent = message;

    if (sender === "bot") {
        msgDiv.style.backgroundColor = "#f1f1f1";
        msgDiv.style.color = "#333";
    } else {
        msgDiv.style.backgroundColor = "#4caf50";
        msgDiv.style.color = "#fff";
        msgDiv.style.textAlign = "right";
    }

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}
