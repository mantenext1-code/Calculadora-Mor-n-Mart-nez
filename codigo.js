const display = document.querySelector("#display"); 
const botones = document.querySelectorAll("button");
const operadores = ["+","-","*","/"];

botones.forEach((button) => {
  button.addEventListener("click", () =>{
    if (button.id === "="){
      if (display.value === ""){
      display.value = "Ingresa un cálculo";
      }
       
      else{
        display.value = eval(display.value);
      }   
    }

    else if (button.id === "AC"){
     display.value = "";
    }

    else if (button.id === "Borrar"){
     display.value = display.value.slice(0, -1);
    }

    else if(display.value === "" && operadores.includes(button.id)){
      display.value = "Debes empezar con un número"
    }

    else if(display.value === "Debes empezar con un número" || display.value === "undefined" ||  display.value === "Ingresa un cálculo") {
      display.value = ""
    }

    else{
     display.value += button.id;
    }

  })
});