const slider = document.getElementById("slider");
const input = document.getElementById("input");

slider.addEventListener("input", function(e){
    input.value = slider.value;  
});

input.addEventListener("input", function(e){
    slider.value = input.value; 
});

function generatePassword(){

    let allowedChars = '';
    const passwordLength = slider.value;
    const output = document.getElementById("output");
    let password="";

    const lowerCaseAllowed = document.getElementById("Lowercase").checked; 
    const upperCaseAllowed = document.getElementById("Uppercase").checked;
    const numberAllowed = document.getElementById("Numbers").checked;
    const symbolALlowed = document.getElementById("Symbols").checked;

    const lowerCaseChars  = "abcdefghijklmnopqrstuvwxyz";
    const upperCaseChars  = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars    = "0123456789";
    const symbolChars = "!@#$%^&*()-_=+[]{};:,.<>/?|~`";

    allowedChars += lowerCaseAllowed ? lowerCaseChars : ""; 
    allowedChars += upperCaseAllowed ? upperCaseChars : ""; 
    allowedChars += numberAllowed ? numberChars : ""; 
    allowedChars += symbolALlowed ? symbolChars : ""; 

    for(let i=0; i < passwordLength; i++){
        const randomIndex = Math.floor(Math.random()* allowedChars.length);
        password += allowedChars[randomIndex];
    }

    output.textContent = password;

    if(allowedChars === ""){
        output.textContent = "please select a character set"
    }

    const strength = document.getElementById("strength");

        strength.classList.remove("text-green-600", "text-yellow-500", "text-red-600");

        if (passwordLength >= 12) {
        strength.textContent = "Strong";
        strength.classList.add("text-green-800" , "bg-green-200", "rounded", "px-2", "py-1" );
        }
        if (passwordLength >= 6) {
        strength.textContent = "Medium";
        strength.classList.add("text-yellow-600", "bg-yellow-200", "rounded", "px-2", "py-1" );
        } else {
        strength.textContent = "Weak";
        strength.classList.add("text-red-800", "bg-red-200", "rounded", "px-2", "py-1" );
        }

}

const copyBtn = document.getElementById("copyBtn");
const status = document.getElementById("status");

copyBtn.addEventListener("click", async () => {
  const text = document.getElementById("output").textContent;

  try {
    await navigator.clipboard.writeText(text);

    copyBtn.innerHTML = `<ion-icon class="text-xl" name="checkmark-outline"></ion-icon> Copied!`;

    setTimeout(() => {
      copyBtn.innerHTML = `<ion-icon class="text-xl" name="copy-outline"></ion-icon> Copy`;
    }, 1000);

  } catch (err) {
    status.textContent = "Failed to copy";
  }
});

function showFAQ(id){
  const info = document.getElementById(id);
  info.classList.toggle("hidden");
}