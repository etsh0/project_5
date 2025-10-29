const calculatorContainer = document.querySelector(".calculator-container")
const displayArea = document.querySelector(".display-area")

function clearDisplayArea() {
    displayArea.textContent = "";
}

function addToDisplayArea(value) {
    displayArea.textContent += value;
}

calculatorContainer.addEventListener("click" , (btn) => {
    if (btn.target.nodeName == "BUTTON") {
        switch (btn.target.textContent) {
            case 'C': 
                clearDisplayArea()
                break;
            case 'DEL':
                clearOneValue()
                break;
            case '=':
                evaluate()
                break;
            default:
                addToDisplayArea(btn.target.textContent)
        }
    }
})

function clearOneValue() {
    let currentContent =  displayArea.textContent;  
    displayArea.textContent = currentContent.substring( 0 , currentContent.length - 1 ) 
}

function evaluate() {
    try {
        let calc = eval(displayArea.textContent)
        displayArea.textContent = calc 
    }
    catch {
        displayArea.textContent = "Invalid Operation"
    }
}

