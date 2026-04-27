const characters = [
    "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", 
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-",
    "+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"
];

let passwordElOne = document.getElementById("password-one");
let passwordElTwo = document.getElementById("password-two");

// console.log(randomOne);

function createPassword() {
    let randomOne = characters[ Math.floor( Math.random() * characters.length ) ];
    let randomTwo = characters[ Math.floor( Math.random() * characters.length ) ];

    for (let i = 0; i<9; i++) {
        let password1 = characters[ Math.floor( Math.random() * characters.length ) ];
        randomOne += password1;

        let password2 = characters[ Math.floor( Math.random() * characters.length ) ];
        randomTwo += password2;
    }

    passwordElOne.textContent = randomOne;
    passwordElTwo.textContent = randomTwo;
}
// console.log(randomOne)
// console.log(randomTwo)
function generatePassword() {
    passwordElOne = ''
    passwordElTwo = ''
    createPassword()
}
