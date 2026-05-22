// Example file with intentional linting violations
var unusedVariable = "this variable is never used"
var greeting = "hello world"

function sayHello(name) {
    var unusedParam = "not used"
    console.log("Hello, " + name)
    return greeting
}

sayHello("world")
