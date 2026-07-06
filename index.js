const chats = document.querySelectorAll(".sidebar-chat");
const chatName = document.getElementById("chatName");
const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const messageContent = document.getElementById("messageContent");

// Contact select
chats.forEach(chat => {
    chat.addEventListener("click", () => {

        const name = chat.querySelector(".chat-info h4").innerText;
        chatName.innerText = name;

    });
});

// Current Time
function getTime() {
    const date = new Date();

    let hours = date.getHours();
    let minutes = date.getMinutes();

    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    let ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12;

    return `${hours}:${minutes} ${ampm}`;
}

// Send Message
function sendMessage() {

    const text = messageInput.value.trim();

    if (text === "") {
        return;
    }

    const message = document.createElement("p");

    message.classList.add("chat-message", "chat-sent");

    message.innerHTML = `
        ${text}
        <span class="chat-timestamp">${getTime()}</span>
    `;

    messageContent.appendChild(message);

    messageInput.value = "";

    messageContent.scrollTop = messageContent.scrollHeight;

    // Auto Reply
    setTimeout(() => {

        const reply = document.createElement("p");

        reply.classList.add("chat-message");

        reply.innerHTML = `
            Thanks for your message 😊
            <span class="chat-timestamp">${getTime()}</span>
        `;

        messageContent.appendChild(reply);

        messageContent.scrollTop = messageContent.scrollHeight;

    }, 1500);

}

sendBtn.addEventListener("click", sendMessage);

// Enter Key
messageInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        sendMessage();
    }

});
const replies = {
  "hi": ["Hello! 😊", "Hi! Kaise ho?"],
  "hello": ["Hello 👋", "Hi there!"],
  "how are you": ["I'm fine 😊"],
  "thanks": ["You're welcome ❤️"],
  "bye": ["Allah Hafiz 👋"]
};

function getReply(message) {
    message = message.toLowerCase();

    for (let key in replies) {
        if (message.includes(key)) {
            const arr = replies[key];
            return arr[Math.floor(Math.random() * arr.length)];
        }
    }

    return "Okay 😊";
}

function sendMessage() {

    const text = messageInput.value.trim();

    if(text === "") return;

    const msg = document.createElement("p");

    msg.className = "chat-message chat-sent";

    msg.innerHTML = `
        ${text}
        <span class="chat-timestamp">
            ${getTime()}
            <span class="status">✓</span>
        </span>
    `;

    messageContent.appendChild(msg);

    messageInput.value = "";

    messageContent.scrollTop = messageContent.scrollHeight;

    // Delivered
    setTimeout(()=>{
        msg.querySelector(".status").innerHTML="✓✓";
    },1000);

    // Read
    setTimeout(()=>{
        msg.querySelector(".status").style.color="blue";
    },2000);

    // Auto Reply
    setTimeout(()=>{

        const reply=document.createElement("p");

        reply.className="chat-message";

        reply.innerHTML=`
            ${getReply(text)}
            <span class="chat-timestamp">${getTime()}</span>
        `;

        messageContent.appendChild(reply);

        messageContent.scrollTop=messageContent.scrollHeight;

    },2500);

}