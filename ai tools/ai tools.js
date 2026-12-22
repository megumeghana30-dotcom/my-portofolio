
// Upload profile picture
document.getElementById("upload")
.addEventListener("change", function(event) {

    const file = event.target.files[0];

    if (file) {
        document.getElementById("profilePic").src =
            URL.createObjectURL(file);
    }
});

// Update portfolio information
function updatePortfolio() {

    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const skills = document.getElementById("skills").value;
    const about = document.getElementById("about").value;

    document.getElementById("displayName").textContent =
        name || "Your Name";

    document.getElementById("displayAddress").textContent =
        address || "Your Address";

    document.getElementById("displayPhone").textContent =
        phone || "Phone Number";

    document.getElementById("displayEmail").textContent =
        email || "Email Address";

    document.getElementById("displayAbout").textContent =
        about || "Your introduction will appear here.";

    // Display technical skills
    const skillList = document.getElementById("displaySkills");
    skillList.innerHTML = "";

    skills.split(",").forEach(function(skill) {

        if (skill.trim() !== "") {

            const span = document.createElement("span");
            span.textContent = skill.trim();

            skillList.appendChild(span);
        }
    });
}
