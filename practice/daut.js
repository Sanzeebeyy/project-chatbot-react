function App(){

    const [inputText,setInputText] = React.useState("")

    return(
        <>
        <Name inputText={inputText} setInputText={setInputText}></Name>
        <Reset inputText={inputText} setInputText={setInputText}></Reset>
        <Example inputText={inputText} setInputText={setInputText}></Example>
        </>

    )
    
}


function Reset({inputText,setInputText}){
    
    function resetText(){
        setInputText("")
        return inputText
    }
    
    return(
        <button onClick={resetText}>Reset</button>
    )
}

function Example({inputText,setInputText}){
    
    function exampleText(){
        setInputText("Sushmita Adhikari")
        return inputText
    }
    
    return(
        <button onClick={exampleText}>Example</button>
    )
}

function Name({inputText,setInputText}){
    function yourName(event){
        return(

            setInputText(event.target.value)
        )
        
    }

    return(
        <>
        <input value = {inputText} onChange = {yourName} placeholder="Enter your name here"></input>
        <p>Hello {inputText}</p>
        </>
    )
}





ReactDOM.createRoot(document.querySelector(".container")).render(<App></App>)