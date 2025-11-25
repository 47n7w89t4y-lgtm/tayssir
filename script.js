function goTo(page) {
    window.location.href = page;
}

function showPopup() {
    // نجيب البوب-أب
    const popup = document.getElementById("successPopup");
    popup.style.display = "flex";  // نعرضه

    // توليد رقم عشوائي للطلب
    const randomId = Math.floor(Math.random() * 900000000) + 100000000;

    // نجيب span تاع رقم الطلب
    const idSpan = document.querySelector(".id");

    // نبدل الرقم داخلها
    idSpan.textContent = "#" + randomId;
}

function goHome() {
    window.location.href = "index.html"; // بدّلها لصفحة الهوم تاعك إذا مختلفة
}







