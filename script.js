//your JS code here. If required.
const codes = document.querySelectorAll(".code");

codes[0].focus();

codes.forEach((input, index) => {
    // Select the existing digit so typing replaces it
    input.addEventListener("focus", () => input.select());

    // Typing forward
    input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "").slice(-1);

        if (input.value && index < codes.length - 1) {
            codes[index + 1].focus();
        }
    });

    // Backspace
    input.addEventListener("keydown", (e) => {
        if (e.key !== "Backspace") return;
        e.preventDefault();

        if (input.value) {
            // Current field is filled: clear it and move back
            input.value = "";
            if (index > 0) codes[index - 1].focus();
        } else if (index > 0) {
            // Current field is empty: move back and clear that one
            codes[index - 1].value = "";
            codes[index - 1].focus();
        }
    });
});