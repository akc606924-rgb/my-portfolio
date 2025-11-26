function checkVowels() {
    let text = document.getElementById("word").value.toLowerCase();
    let count = 0;

    for (let i = 0; i < text.length; i++) {
        if ("aeiou".includes(text[i])) {
            count++;
        }
    }

    document.getElementById("result").innerHTML =
        "Total vowels in your text: " + count;

    // Show message and Yes/No buttons
    document.getElementById("message1").innerHTML =
        "Do you want to check another text?";
    document.getElementById("continueButtons").style.display = "block";
}

function resetInput() {
    document.getElementById("word").value = "";
    document.getElementById("result").innerText = "";
    document.getElementById("message1").innerText = "";
    document.getElementById("continueButtons").style.display = "none";
}

function noContinue() {
    document.getElementById("message1").innerText = "Thanks!";
    document.getElementById("continueButtons").style.display = "none";
}
