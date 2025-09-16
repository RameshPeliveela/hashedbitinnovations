// Write a JavaScript function that declares a variable using let, const, and var. What is the difference in scope for each?

function sample(){
    {
        let x = 10;
        const y = 9;
        var z = 8;

        console.log(x);   //accessible
        console.log(y);    //accessible
        console.log(z)      //accessible
    }

    console.log(x)  //non-accessible
    console.log(y)  //non-accessible
    console.log(z)  //accessible
}

// therefore, let and const are block scope
//            var is functional scope

sample();