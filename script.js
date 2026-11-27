// toggle them
const toggleThem = document.querySelector("#themeToggle");
const body = document.querySelector("body");


let saveThem = localStorage.getItem("theme")
toggleThem.addEventListener("click", () => {

    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

});

// load them 
 if(saveThem === "dark"){
        body.classList.add("dark-mode");
    }else if(saveThem === "light"){
        body.classList.add("light");

    }

    // step 02 

    const messageInput = document.querySelector("#messageInput")
    const messageForm  = document.querySelector(".message-form")
    const messagesArea = document.querySelector(".messages-area")
    const messageTime = document.querySelector(".message-time")

    const chatName = document.querySelector("#chatName");


    // press Enter to sent message
    messageInput.addEventListener("keydown",(e)=>{

        if(e.key ==="Enter"){
            messageForm.requestSubmit();
        }
    })


    let activeConversationId = 1;
let conversations = JSON.parse(localStorage.getItem("conversations")) || [
    { id: 1, name: "Alex Morgan", messages: [] },
    { id: 2, name: "Sarah Johnson", messages: [] },
    { id: 3, name: "David Miller", messages: [] },
    { id: 4, name: "Emma Wilson", messages: [] },
    { id: 5, name: "James Davis", messages: [] },
    { id: 6, name: "Muhammad Abbas", messages: [] }
];
    let activeChat = conversations.find((chat) => {
    return chat.id === activeConversationId;
});


    messageForm.addEventListener("submit",(e)=>{
        e.preventDefault()

        let message = messageInput.value.trim();
        if(message === ""){
            return
        }
        // parent div
        const textElement = document.createElement("div")

        // child
        const messageBubble = document.createElement("div")

        // time
        const timeStamp = document.createElement("span")
        
        // checkIcon
        const checkIcon = document.createElement("i")

        const currentDate = new Date();

        const time = currentDate.toLocaleTimeString("en-US",{
            hour: "2-digit",
            minute: "2-digit"
        })
      
        // add classe
        textElement.classList.add("message", "sent");
        messageBubble.classList.add("message-bubble");
        timeStamp.classList.add("message-time")
        checkIcon.classList.add("fa-solid", "fa-check-double");

        messageBubble.textContent = message;
        timeStamp.textContent = time

        textElement.appendChild(messageBubble)
    
        textElement.appendChild(timeStamp)
        
        setTimeout(() => {
            timeStamp.appendChild(checkIcon)
        }, 1000);

        messagesArea.appendChild(textElement)
        messagesArea.scrollTop = messagesArea.scrollHeight;

        activeChat.messages.push({
            text: message,
            time: time,
            sender: "user"
        })
        let selectedChat = activeChat;
        setTimeout(() => {
    let reply = botReply(message);

    addBotMessage(reply);

    const botTime = new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
    });

    selectedChat.messages.push({
        text: reply,
        time: botTime,
        sender: "bot"
    });

    localStorage.setItem("conversations", JSON.stringify(conversations));

}, 3000);
        // console.log(storeMessage)
        localStorage.setItem("conversations",JSON.stringify(conversations))
        
        messageInput.value = ""
    })






const renderMessages = () => {
    messagesArea.innerHTML = "";

    activeChat.messages.forEach((chat) => {
        const textElement = document.createElement("div")

        // child
        const messageBubble = document.createElement("div")

        // time
        const timeStamp = document.createElement("span")
        
        // checkIcon
        const checkIcon = document.createElement("i")
            if (chat.sender === "user") {
                textElement.classList.add("message", "sent");
            } else {
                textElement.classList.add("message", "received");
            }
        messageBubble.classList.add("message-bubble");
        timeStamp.classList.add("message-time")
        checkIcon.classList.add("fa-solid", "fa-check-double");


        messageBubble.textContent = chat.text;
        timeStamp.textContent = chat.time;
        timeStamp.appendChild(checkIcon);


         textElement.appendChild(messageBubble)
         textElement.appendChild(timeStamp)
         messagesArea.appendChild(textElement)
         
         
        });
        messagesArea.scrollTop = messagesArea.scrollHeight;
};
renderMessages();







// Select all contacts
const contacts = document.querySelectorAll(".contact");
const profileInitials = document.querySelector("#profileInitials");

// Contact click event
contacts.forEach((item) => {
    item.addEventListener("click", () => {

        // Active class switching
        document.querySelectorAll(".conversation").forEach((chat) => {
            chat.classList.remove("active");
        });

        item.closest(".conversation").classList.add("active");

        // Switch conversation
        activeConversationId = Number(item.dataset.id);

        activeChat = conversations.find((chat) => {
            return chat.id === activeConversationId;
        });

        // Update chat name
        chatName.textContent = activeChat.name;

        // Update profile initials
        const words = activeChat.name.split(" ");
        profileInitials.textContent =
            (words[0][0] + words[1][0]).toUpperCase();

        // Render messages
        renderMessages();

        // Mobile chat screen
        document.querySelector(".app-container")
            .classList.add("mobile-chat-open");

    });
});


const botReply = (message) =>{

    let reply = "";
    if(message.toLowerCase() === "hi"){
    reply =  "Hello! How can I help you?"
    }else if(message.toLowerCase() === "hello"){
    reply = "Hey! How are you?"
    }else if(message.toLowerCase() === "can i talk to you"){
    reply = "That's interesting! Tell me more."
    }else if (message.toLowerCase() === "write an email") {
    reply = `Subject: Internship Task 05 Completed Dear Internship Team, I am pleased to inform you that I have successfully completed Internship Task 05. During this task, I worked on the assigned requirements and implemented the necessary features. This experience helped me improve my practica skills, strengthen my understanding of web development, and gain more confidence in implementing JavaScript functionality. I am grateful for this learning opportunity and appreciate the guidance and support provided throughout the internship.Thank you for your time and consideration.
    Best regards,Abbas`;
    }else if(message.toLowerCase() === "internship"){
    reply = "Your internship progress is going well! Keep learning and improving your skills."
    }
    else{
    reply = "That's interesting! Tell me more.";
    }
    return reply
    }


const addBotMessage = (reply, botTime) => {
    const textElement = document.createElement("div");
    const messageBubble = document.createElement("div");
    const timeStamp = document.createElement("span");

    textElement.classList.add("message", "received");
    messageBubble.classList.add("message-bubble");
    timeStamp.classList.add("message-time");

    messageBubble.textContent = reply;
    timeStamp.textContent = botTime;

    textElement.appendChild(messageBubble);
    textElement.appendChild(timeStamp);

    messagesArea.appendChild(textElement);
    messagesArea.scrollTop = messagesArea.scrollHeight;
};

const backBtn = document.querySelector("#backToContacts");

    backBtn.addEventListener("click", () => {
    document.querySelector(".app-container").classList.remove("mobile-chat-open");
});