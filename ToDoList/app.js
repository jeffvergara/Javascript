const todos = []

let command = prompt("What would you like to do? ");

while (!command) {
    command = prompt("Please Type select a TODO list! or q to quit");
}

while (command !== 'q' && command !== 'quit') {

    if (command.toLocaleLowerCase() == 'new') {

        const todo = prompt("Enter new todo");
        todos.push(todo)
        console.log(`${todo} is added to new Todo list`);
        command = prompt("What would you like to do? ");
    }
    else if (command.toLocaleLowerCase() == 'list') {

        console.log("****************");
        for (let i = 0; i < todos.length; i++) {
            console.log(i + ":" + todos[i]);

  
        }
        console.log("****************");
        command = prompt("What would you like to do? ");
    }

    else if (command.toLowerCase() == 'delete') {
        
        let indexNumber = parseInt(prompt("Enter index number"));
        let targetIndex = indexNumber



        while (!(targetIndex >= 0 && targetIndex < todos.length)) {
            console.log("Invalid Number please try again");
            targetIndex = parseInt(prompt("Enter index number"));
        }
        const removed = todos.splice(targetIndex, 1);
        console.log("To do Removed");
        command = prompt("What would you like to do? ");
    }
    else {
        console.log("Invalid choices please try again");
        command = prompt("What would you like to do? ")
    }

}
console.log("Ok you quit");






