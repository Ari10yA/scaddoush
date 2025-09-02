const inputField = document.querySelector(".input-class");
const button = document.querySelector(".button-class");
let timeout1;

inputField.addEventListener("input", (event) => {
    clearTimeout(timeout1);
    const value = event.target.value;

    //if value is empty, skip the processing
    if (value != "") {
        timeout1 = setTimeout(() => {
            fetchApi(value);
            console.log("Api Called with:", value);
        }, 2000);
    }
});

function fetchApi(inputValue) {
    setTimeout(() => {
        console.log("Api fetched with : ", inputValue);
    }, 2000);
}
