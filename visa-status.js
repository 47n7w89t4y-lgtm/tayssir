function goBack() {
    history.back();
}
function openVisaPopup(id, status) {
    document.getElementById("visaPopup").style.display = "flex";

    document.querySelector(".visa-id").textContent = id;

    let message = document.getElementById("visaMessage");
    let icon = document.getElementById("popupIcon");

    if (status === "accepted") {
        message.textContent = "your visa is accepted";
        icon.src = "./images/icon-checkù.jpg"; 
    } 
    else if (status === "progress") {
        message.textContent = "your visa is in progress";
        icon.src = "./images/progress.jpg";
    } 
    else if (status === "rejected") {
        message.textContent = "your visa is rejected";
        icon.src = "./images/rejected-check.jpg";
    }}



// لإغلاق البوب أب عند الضغط خارجها
document.getElementById("visaPopup").onclick = function(e){
    if (e.target.id === "visaPopup") {
        e.target.style.display = "none";
    }
};
