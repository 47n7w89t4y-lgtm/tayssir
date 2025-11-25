const header = document.querySelector(".card-header");
const expandArea = document.querySelector(".expand-area");
const chevron = document.querySelector(".chevron");
const editBtn = document.querySelector(".edit-btn");
let editing = false;

header.addEventListener("click", () => {
    expandArea.classList.toggle("show");
    chevron.style.transform = expandArea.classList.contains("show")
        ? "rotate(180deg)"
        : "rotate(0deg)";
});

// Edit Mode
editBtn.addEventListener("click", () => {
    editing = !editing;

    const inputs = expandArea.querySelectorAll("input, select");

    inputs.forEach(el => {
        if (el.tagName === "SELECT") {
            el.disabled = !editing;
        } else {
            el.readOnly = !editing;
        }
    });

    editBtn.textContent = editing ? "Save" : "Edit";
});
