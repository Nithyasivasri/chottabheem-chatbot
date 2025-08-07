function sendMessage() {
    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");
    const userText = input.value.trim();
    if (userText === "") return;

    chatBox.innerHTML += "<div><b>You:</b> " + userText + "</div>";

    let reply = "";

    if (userText.toLowerCase().includes("hi") || userText.toLowerCase().includes("hello")) {
        reply = "Hi! I am Chhota Bheem!";
    } else if (userText.toLowerCase().includes("friend")) {
        reply = "Chutki is my best friend!";
    } else if (userText.toLowerCase().includes("favorite food")) {
        reply = "I love laddoos!";
    } else {
        reply = "I don’t understand. Try asking something about Dholakpur!";
    }

    chatBox.innerHTML += "<div><b>Bheem:</b> " + reply + "</div>";
    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}