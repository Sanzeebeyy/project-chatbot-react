function Click({ count, setCount }) {



    function clicked() {
        console.log("Clicked")
        setCount(count + 1)
        return (
            count
        )
    }

    if (count === 1) {
        return (
            <button onClick={clicked}>Clicked {count} time</button>
        )
    }
    else {
        return (
            <button onClick={clicked}>Clicked {count} times</button>
        )
    }

}

function Reset({count,setCount}){

    function resetCount() {
        setCount(0)
        return (
            count
        )
    }

    return (
        <>
        <button onClick = {resetCount}>Reset</button>
        </>
    )
}

function App() {

    const [count, setCount] = React.useState(0)

    return (
        <>
            <Click count={count}
                setCount={setCount} />
            <Click count={count}
                setCount={setCount} />
            <Reset count={count}
                setCount={setCount}/>
        </>
    )
}

ReactDOM.createRoot(document.querySelector(".container")).render(<App />)


