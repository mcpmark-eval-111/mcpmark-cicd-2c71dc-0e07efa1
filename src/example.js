// Example file with intentional linting violations
var unusedVariable = "this is never used"
const message = "Hello, World!"

function greet(name) {
    console.log("Greeting: " + name)
    var anotherUnused = 42
    return "Hi " + name
}

greet("Developer")
