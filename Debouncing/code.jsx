//React Snippet
import { useEffect, useState } from "react";

export default function App() {
    const [currTextValue, setCurrTextValue] = useState("");

    useEffect(() => {
        let timeOutHandler = setTimeout(() => {
            if (currTextValue != "") {
                fetchApi(currTextValue);
                console.log("api called");
            }
        }, 2000);

        return function () {
            clearTimeout(timeOutHandler);
        };
    }, [currTextValue]);

    function fetchApi(value) {
        setTimeout(() => {
            console.log("Api successful with value", value);
        }, 2000);
    }

    return (
        <div className="App">
            <input
                placeholder="Enter search text"
                value={currTextValue}
                onChange={(e) => setCurrTextValue(e.target.value)}
            ></input>
            <button>Click Me</button>
        </div>
    );
}
