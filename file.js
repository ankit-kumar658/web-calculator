let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
let are = Array.from(buttons);

are.forEach(button => {
    button.addEventListener('click', (e) => {
        let buttonText = e.target.innerHTML;

        if (buttonText == '=') {
            try {
                string = eval(string); // Use eval, but beware of security risks.
                input.value = string;
            } catch (err) {
                input.value = "Error"; // Handle invalid input.
            }
        } 
        else if (buttonText == 'AC') {
            string = "";
            input.value = string;
        } 
        else if (buttonText == 'DEL') {
            string = string.substring(0, string.length - 1);
            input.value = string;
        } 
        else {
            string += buttonText;
            input.value = string;
        }
    });
});
