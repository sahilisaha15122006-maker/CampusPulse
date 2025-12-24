let issues = JSON.parse(localStorage.getItem("issues")) || [];

document.getElementById("issueForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let category = document.getElementById("category").value;
    let description = document.getElementById("description").value;

    issues.push({ category, description });

    localStorage.setItem("issues", JSON.stringify(issues));

    document.getElementById("message").innerText =
    "Issue submitted successfully!";
document.getElementById("message").className = "success";

    this.reset();
});

if (document.getElementById("issueList")) {
    let output = "";
    issues.forEach(issue => {
        output += `
            <div style="background:white; padding:10px; margin:10px;">
                <b>Category:</b> ${issue.category}<br>
                <b>Description:</b> ${issue.description}
            </div>
        `;
    });
    document.getElementById("issueList").innerHTML = output;
}