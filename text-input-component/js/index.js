// Write custom JavaScript here.
// You may ignore this file and delete if if JavaScript is not required for your challenge.
const inputs = document.querySelectorAll(".input-wrap input:not(:disabled)");

inputs.forEach((input) => {
    const field = input.closest("section > div");
    const hint = field.querySelector(".hint");
    const defaultHint = hint.textContent;

    input.addEventListener("blur", () => {
        const isEmpty = input.value === "";
        const isValid = input.checkValidity();

        if (!isEmpty && isValid) {
            field.classList.add("error");
            input.setAttribute("aria-invalid", "true");
            hint.textContent = "This is an error message.";
        } else {
            field.classList.remove("error");
            input.removeAttribute("aria-invalid");
            hint.textContent = defaultHint;
        }
    });
});