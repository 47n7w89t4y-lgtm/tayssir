let editMode = false;

function enableEdit() {
    editMode = true;

    // تعديل الاسم و الإيميل
    document.querySelector(".profile-info h2").contentEditable = true;
    document.querySelector(".profile-info p").contentEditable = true;

    // نفعّل التعديل للحقول
    document.querySelectorAll(".info-form input").forEach(inp => {
        inp.removeAttribute("readonly");
        inp.style.background = "#fff";
        inp.style.borderColor = "rgba(3, 44, 27, 1)";
    });

    document.getElementById("editBtn").innerText = "save";
}

function saveData() {
    editMode = false;

    document.querySelector(".profile-info h2").contentEditable = false;
    document.querySelector(".profile-info p").contentEditable = false;

    document.querySelectorAll(".info-form input").forEach(inp => {
        inp.setAttribute("readonly", true);
        inp.style.background = "#eaeaea";
        inp.style.border = "#bfbfbf";
    });

    document.getElementById("editBtn").innerText = "edit";
}

document.addEventListener("DOMContentLoaded", () => {
    const editBtn = document.getElementById("editBtn");

    editBtn.addEventListener("click", function () {
        if (!editMode) enableEdit();
        else saveData();
    });
});

