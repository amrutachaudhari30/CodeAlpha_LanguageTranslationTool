function translateText() {
    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (text === "") {
        alert("Enter text");
        return;
    }

    fetch(`https://api.mymemory.translated.net/get?q=${text}&langpair=${source}|${target}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById("outputText").value =
                data.responseData.translatedText;
        })
        .catch(error => {
            alert("Error occurred");
            console.log(error);
        });
}
function copyText() {
    const outputText = document.getElementById("outputText").value;

    if (outputText === "") {
        alert("Nothing to copy");
        return;
    }

    navigator.clipboard.writeText(outputText)
        .then(() => {
            alert("Text copied successfully!");
        })
        .catch(err => {
            alert("Copy failed");
            console.error(err);
        });
}