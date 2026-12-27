const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.classList.add("message", sender);
  message.textContent = text;
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

chatForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const question = userInput.value.trim();

  if (!question) return;

  addMessage(question, "user");
  userInput.value = "";

  setTimeout(function() {
    addMessage(
      "Thank you for contacting support. Your question has been received. Our support team will assist you shortly.",
      "assistant"
    );
  }, 600);
});