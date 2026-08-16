// let input = prompt("Hey Say Something!");

// while (true){
//     input = prompt(input);
//     if(input.toLowerCase() === "don't copy me"){
//         break;
//     }
// }
// console.log("Ok you win!");

let maximum = parseInt(prompt("Enter the Maximum Number"));

while (!maximum){
    maximum = parseInt(prompt("Enter A Valid Number"));

}

const targetNum = Math.floor(Math.random()*maximum)+ 1;

// let guess = parseInt(prompt("Enter you first guest"));
let guess = prompt("Enter you first guest of (Type 'q' to exit the game)");
let attempts = 1;

while(parseInt (guess) !== targetNum){
    if(guess == 'q')break;
    guess = parseInt(guess);
    // attempts++;
    if(guess>targetNum){
        guess = prompt("Too High! Enter a new guess:");
        attempts++;
    }
    else if(guess<targetNum){
        guess = prompt("Too Low! Enter a new guess");
        attempts++;
    }
    else{
        guess = prompt("Invalid guess. Please enter a number or 'q' to quit");

    }
}
if(guess == 'q'){
    console.log("OK, YOU QUIT");
}
else{
    console.log("CONGRATS YOU WIN");
    console.log(`You got it, It took you ${attempts} guesses`);
}
