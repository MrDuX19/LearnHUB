function goToCourses() {
    window.location.href = "courses.html";
}

/* IMAGE POPUP FOR MEDIA PAGE */
function openImage(img) {
    let modal = document.getElementById("modal");
    let modalImg = document.getElementById("modalImg");

    modal.style.display = "flex";
    modalImg.src = img.src;
}

function closeImage() {
    document.getElementById("modal").style.display = "none";
}

/* CONTACT FORM VALIDATION */
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value;

    let error = document.getElementById("error");
    let success = document.getElementById("success");

    error.innerHTML = "";
    success.innerHTML = "";

    if (name === "" || email === "" || subject === "" || message === "") {
        error.innerHTML = "⚠️ Please fill in all fields";
        return false;
    }

    if (!email.includes("@")) {
        error.innerHTML = "⚠️ Please enter a valid email";
        return false;
    }

    success.innerHTML = "✅ Message sent successfully!";
    return false; // prevents page reload
}