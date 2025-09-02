//polyfill for bind
Function.prototype.myBind = function (context, ...args) {
    const actualFunction = this;

    return function (...customArgs) {
        return actualFunction.apply(context, ...args, ...customArgs);
    };
};

let person1 = {
    firstname: "aritya",
    lastname: "khamrui",
    job: "nothing",
    fullname: function (msg) {
        console.log(msg, " ", this.firstname, " ", this.lastname);
    },
};

let person2 = {
    firstname: "amarta",
    lastname: "khamrui",
};

let fullNameHandler = person1.fullname;
let func = fullNameHandler.myBind(person2, ["hello"]);

func();
