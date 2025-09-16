// Create an object called person with properties for name, age, and occupation. Write a function that logs a greeting message using these properties.

const person={
    name:'Ramesh',
    age:24,
    greet: function(){
        console.log(`Hello, ${this.name}`)
    }
}

person.greet();