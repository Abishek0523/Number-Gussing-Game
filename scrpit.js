const guessInput = document.getElementById("guess-input");
    const button = document.getElementById("guessbtn");
    const result = document.getElementById("result");
    let randomNum = Math.floor(Math.random()*100) + 1;
    let attempts = 0;
    function check(){
        if(parseInt(guessInput.value) === randomNum){
            document.getElementById("result").textContent = "Hooreyy🎉!You guess the correct number🥳";
             
        }

        else{
            document.getElementById("result").textContent = "wrong number😢";
        }
    }    
    button.addEventListener("click",() =>{
        const guess = parseInt(guessInput.value);
        if (isNaN(guess) || guess<1 || guess>100){
            result.textContent = "please enter a valid number btn 1 to 100";

        }
        else if (guess === randomNum){
            result.textContent = "congrats🎉!You guessed the correct number🥳";

        }
        else if (guess > randomNum){
            result.textContent = "Too high!⬆️";


        }
        else{
            result.textContent = "Too low!⬇️";
        }
    });
button.addEventListener("click", () => {
    attempts++;
    document.getElementById("attempts").textContent = attempts;
});