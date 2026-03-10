// JavaScript Conditions 

/*function identity_sign() {
    num1 = document.getElementById("input1").value;

    if (num1 > 0) {
        document.getElementById("output").innerHTML = "it is positive";
    } else if (num1 < 0) {
        document.getElementById("output").innerHTML = "it is negative";
    } else {
        document.getElementById("output").innerHTML = "it is zero";
    }

}*/

function odd_or_even() {
    num1 = document.getElementById("input1").value;
    if (num1 % 2 == 0) {
        document.getElementById("output").innerHTML = "it is even";
    } else {
        document.getElementById("output").innerHTML = "it is odd";
    }
}