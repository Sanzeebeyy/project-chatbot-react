function ChatInput({ chatMessages, setChatMessages }) {

    const [inputText, setInputText] = React.useState("")

    function saveChatInput(event) {
        setInputText(event.target.value)
    }

    function sendMessage() {

        const newChatMessages = [...chatMessages, { message: inputText, sender: "user", id: crypto.randomUUID() }]
        setChatMessages(newChatMessages)

        setInputText("")
        const respone = Chatbot.getResponse(inputText)
        setChatMessages(
            [...newChatMessages, { message: respone, sender: "robot", id: crypto.randomUUID() }]
        )
    }




    return (
        <div className="inputComponent">
            <input id="enterchat" placeholder="What's on your mind?" type="text" onChange={saveChatInput} value={inputText}></input>
            <button className = "send-button" onClick={sendMessage}> Send </button>
        </div>
    )

}


function ChatMessage({ message, sender }) {
    // const message = props.message
    // const sender = props.sender
    // {message,sender} = props

    // if (sender === "user") {
    //     return (
    //         <div>
    //             <span>{message}</span>
    //             <img src="images/user.png" width="50" />
    //         </div>
    //     )
    // }
    // else if (sender === "robot") {


    return (
        <div className={sender === "user"? "chat-message-user":"chat-message-robot"}>
            {sender == "robot" && <img src="images/robot.png"></img>}
            <span>{message}</span>
            {sender == "user" && <img src="images/user.png"></img>}
        </div>
    )

}

function ChatMessages({ chatMessages }) {

    const chatMessagesRef = React.useRef(null);

    React.useEffect(()=>{
        const containerElem = chatMessagesRef.current

        if (containerElem) {
            
            containerElem.scrollTop = containerElem.scrollHeight
        }

    },[chatMessages]);

    // const [chatMessages, setChatMessages] = React.useState([{
    //     message: "Hello Chatbot",
    //     sender: "user",
    //     id:"id1"
    // }, {
    //     message: "Hi I am ChatBot",
    //     sender: "robot",
    //     id : "id2"
    // }, {
    //     message: "Can you get me todays date?",
    //     sender: "user",
    //     id:"id3"

    // }, {
    //     message: "Today is December 27",
    //     sender: "robot",
    //     id:"id4"
    // }])


    // const[chatMessages,setChatMessages] = array;

    // const chatMessages = array[0]
    // const setChatMessages = array[1]




    return (
        <div ref = {chatMessagesRef} className="chat-messages-container">
            {chatMessages.map((chat) => {
                return (
                    <ChatMessage message={chat.message} sender={chat.sender} key={chat.id} />
                )
            })}
        </div>

    )

}

function App() {


    // const chatMessageComponents = chatMessages.map((chat)=>{
    //     return (
    //         <ChatMessage message={chat.message} sender={chat.sender}/>
    //     )
    // })

    const [chatMessages, setChatMessages] = React.useState([{
        message: "Hello Chatbot",
        sender: "user",
        id: "id1"
    }, {
        message: "Hi I am ChatBot",
        sender: "robot",
        id: "id2"
    }, {
        message: "Can you get me todays date?",
        sender: "user",
        id: "id3"

    }, {
        message: "Today is December 27",
        sender: "robot",
        id: "id4"
    }])


    // const[chatMessages,setChatMessages] = array;

    // const chatMessages = array[0]
    // const setChatMessages = array[1]

    return (
        <div className="app-container">
            <ChatMessages
                chatMessages={chatMessages}
            />
            <ChatInput
                chatMessages={chatMessages}
                setChatMessages={setChatMessages}
            />
        </div>
    )
}


// const app = (

// )

const container = document.querySelector(".container")

ReactDOM.createRoot(container).render(<App></App>)