function convertNumber(){
    const num = parseInt(document.getElementById("input").value);
    const base = document.getElementById("base").value;
    const resultDiv = document.getElementById("result");

    if (isNaN(num)) {
        resultDiv.innerText = "Please Enter a Valid Number";
        resultDiv.style.color = "red";
        return;
    }

    let result = "";
    if (base === "octal") {
        result = num.toString(8);
    }
    else if (base === "hexa") {
        result = num.toString(16).toUpperCase();
    }
    resultDiv.innerText = `Converted Number: ${result}`;
    resultDiv.style.color = "black";
}