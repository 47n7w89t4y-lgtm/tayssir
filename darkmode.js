function toggleTheme() {
    const body = document.body;
    const icon = document.getElementById("themeIcon");

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        // Dark mode → show sun
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
        localStorage.setItem("theme", "dark");
    } else {
        // Light mode → show moon
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
        localStorage.setItem("theme", "light");
    }
}

// Load saved theme on page open
window.onload = () => {
    const saved = localStorage.getItem("theme");
    const icon = document.getElementById("themeIcon");

    if (saved === "dark") {
        document.body.classList.add("dark");
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }
};
