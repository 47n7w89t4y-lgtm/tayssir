document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".family-form");
    let activeCard = null;

    window.toggleForm = function(card) {
        if (activeCard === card) {
            form.classList.add("hidden");
            activeCard = null;
            return;
        }

        form.classList.add("hidden");
        card.insertAdjacentElement("afterend", form);
        form.classList.remove("hidden");
        activeCard = card;
    };

    // ⭐️ زر EDIT
    const editBtn = document.querySelector(".edit-btn");
    let isEditing = false;

    editBtn.addEventListener("click", () => {
        const inputs = form.querySelectorAll("input");

        if (!isEditing) {
            inputs.forEach(input => {
                input.removeAttribute("disabled");
                input.style.background = "#fff";
                input.style.border = "1px solid #888";
            });

            editBtn.textContent = "save";
            editBtn.style.background = "rgba(3, 44, 27, 1)";
            editBtn.style.color = "white";
            isEditing = true;

        } else {
            inputs.forEach(input => {
                input.setAttribute("disabled", true);
                input.style.background = "#f0f0f0";
                input.style.border = "1px solid #ccc";
            });

            editBtn.textContent = "edit";
            editBtn.style.background = "#dcdcdc";
            editBtn.style.color = "#333";
            isEditing = false;
        }
    });

    // ⭐️ زر REMOVE مع نافذة تأكيد
    const removeBtn = document.querySelector(".remove-btn");

    removeBtn.addEventListener("click", () => {
        if (!activeCard) return;

        // الاسم داخل الكارد
        const name = activeCard.querySelector(".info h3").textContent;

        // نافذة تأكيد
        const confirmDelete = document.createElement("div");
        confirmDelete.classList.add("confirm-delete");
        confirmDelete.innerHTML = `
            <div class="confirm-box">
                <p>are you sure you want to delete</p>
                <strong>${name}</strong>
                <p>from your account</p>
                <div class="buttons">
                    <button class="yes">yes</button>
                    <button class="no">no</button>
                </div>
            </div>
        `;

        document.body.appendChild(confirmDelete);

        // ستايل سريع للنافذة
        const style = document.createElement("style");
        style.innerHTML = `
            .confirm-delete {
                position: fixed;
                top: 0; left: 0;
                width: 100%; height: 100%;
                display: flex; align-items: center; justify-content: center;
                background: rgba(0,0,0,0.5);
                z-index: 9999;
            }
            .confirm-box {
                background: #fff;
                padding: 20px 30px;
                text-align: center;
                border-radius: 10px;
                box-shadow: 0 0 10px rgba(0,0,0,0.3);
            }
            .confirm-box p { margin: 5px 0; }
            .confirm-box strong { display: block; margin: 10px 0; }
            .confirm-box .buttons { margin-top: 15px; }
            .confirm-box .buttons button {
                padding: 8px 20px;
                margin: 0 10px;
                border: none;
                border-radius: 5px;
                cursor: pointer;
            }
            .confirm-box .buttons .yes { background: red; color: white; }
            .confirm-box .buttons .no { background: #054C4CCC color: white; }
        `;
        document.head.appendChild(style);

        // أحداث الأزرار
        confirmDelete.querySelector(".yes").addEventListener("click", () => {
            activeCard.remove();
            form.classList.add("hidden");
            activeCard = null;
            confirmDelete.remove();
            style.remove();
        });

        confirmDelete.querySelector(".no").addEventListener("click", () => {
            confirmDelete.remove();
            style.remove();
        });
    });
    // فتح الـ popup عند الضغط على add more
document.querySelector(".add-more").addEventListener("click", () => {
    document.getElementById("addPopup").classList.remove("hidden");
});

// إغلاق عند الضغط خارج الصندوق
document.getElementById("addPopup").addEventListener("click", (e) => {
    if (e.target.id === "addPopup") {
        document.getElementById("addPopup").classList.add("hidden");
    }
});
// زر add داخل الـ popup
document.querySelector(".submit-add").addEventListener("click", () => {
    const popup = document.getElementById("addPopup");
    const inputs = popup.querySelectorAll("input, select");

    // نجمع البيانات
    const fullName = inputs[0].value;
    const relation = inputs[1].value;
    const nationalId = inputs[2].value;
    const phone = inputs[3].value;
    const day = inputs[4].value;
    const month = inputs[5].value;
    const year = inputs[6].value;
    const gender = popup.querySelector(".gender-box input:checked").nextSibling.textContent.trim();
    const address = inputs[7].value;

    if (fullName.trim() === "") {
        alert("Please enter full name");
        return;
    }

    // نصنع كارد جديد
    const newCard = document.createElement("div");
    newCard.classList.add("card");
    newCard.setAttribute("onclick", "toggleForm(this)");

    newCard.innerHTML = `
        <img src="./images/photo-profil.jpg" class="avatar">
        <div class="info">
            <h3>${fullName}</h3>
            <span class="relation">${relation}</span>
        </div>
        <svg class="arrow" width="20" height="20">
            <path d="M6 9L12 15L18 9" stroke="#333" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `;

    // ندخلو الكارد قبل زر add more
    document.querySelector(".add-div").insertAdjacentElement("beforebegin", newCard);

    // نخبي الـ popup بعد الإضافة
    popup.classList.add("hidden");

    // نفرغ الحقول
    inputs.forEach(i => i.value = "");
});

});