const todos = []

let command = prompt("What would you like to do? ");

while (!command) {
    command = prompt("Please Type select a TODO list! or q to quit");
}

while (command !== 'q') {
    // if (command == 'q') break; {
    // }
    //console.log("Nasa start ng while:", command);
    if (command.toLocaleLowerCase() == 'new') {
        //console.log("Pumasok ng new:");
        const todo = prompt("Enter new todo");
        todos.push(todo)
        console.log(`${todo} is added to new Todo list`);
        command = prompt("What would you like to do? ");
    }
    else if (command.toLocaleLowerCase() == 'list') {
        //console.log("Pumasok sa list");
        console.log("****************");
        for (let i = 0; i < todos.length; i++) {
            console.log(i + ":" + todos[i]);

            //console.log("Bago magprompt");
        }
        console.log("****************");
        command = prompt("What would you like to do? ");
    }

    else if (command.toLowerCase() == 'delete') {
        console.log("Pumasok sa delete");
        let indexNumber = parseInt(prompt("Enter index number"));
        let targetIndex = indexNumber

        // console.log("Target:", targetIndex);
        // console.log("Todos length:", todos.length);
        // console.log("Valid?", targetIndex >= 0 && targetIndex < todos.length);

        while (!(targetIndex >= 0 && targetIndex < todos.length)) {
            console.log("Invalid Number please try again");
            targetIndex = parseInt(prompt("Enter index number"));
        }
        const removed = todos.splice(targetIndex, 1);
        console.log("To do Removed");
        console.log("Lumabas sa while");
        command = prompt("What would you like to do? ");


        // const itemNumber = parseInt(prompt("Enter index number"));
        // let targetIndex = itemNumber;

        // if (targetIndex >= 0 && targetIndex < todos.length) {
        //     console.log("Papasok sa if")
        //     const removed = todos.splice(targetIndex, 1);
        //     console.log("To do Removed");
        //     command = prompt("What would you like to do?");
        // }
        // else {
        //     console.log("Nasa else");
        //     console.log("Invalid please try again");
        //     let itemNumber = prompt("Enter index number")
        // }



    }
    else {
        console.log("Invalid choices please try again");
        command = prompt("What would you like to do? ")
    }
    //console.log("End ng while");
}

if (command == 'q') {
    console.log("Ok you quit");
}






