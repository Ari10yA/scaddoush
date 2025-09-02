const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const submitButton = document.querySelector('button[type="submit"]');
const formElement = document.querySelector(".login-form");
let lastRegisteredCall = 0;

formElement.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value;
    const password = passwordInput.value;

    throttle({ email, password }, 2000);
});

function throttle(formData, delay) {
    const { email, password } = formData;

    const currTime = new Date();

    //if current api call is exceeding the delay time from the last api call
    if (currTime - lastRegisteredCall > delay) {
        console.log(email, password, "not throttled");
        lastRegisteredCall = currTime;
        fetchApi(formData);
    } else console.log("throttled");
}

function fetchApi(inputValue) {
    setTimeout(() => {
        console.log("Api fetched with : ", inputValue);
    }, 2000);
}
