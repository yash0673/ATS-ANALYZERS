// Default keywords (if no saved keywords found)
let keywords = JSON.parse(localStorage.getItem("atsKeywords")) || [
    "Java", "Python", "SQL", "Communication", "Problem Solving"
];

// Display keywords on page load
window.onload = function () {
    displayKeywords();
};

// Add new keyword
function addKeyword() {
    let input = document.getElementById("keywordInput");
    let newKeyword = input.value.trim();

    if (newKeyword !== "" && !keywords.includes(newKeyword)) {
        keywords.push(newKeyword);
        localStorage.setItem("atsKeywords", JSON.stringify(keywords));
        displayKeywords();
        input.value = "";
    }
}

// Remove keyword
function removeKeyword(keyword) {
    keywords = keywords.filter(k => k !== keyword);
    localStorage.setItem("atsKeywords", JSON.stringify(keywords));
    displayKeywords();
}

// Show keywords in UI
function displayKeywords() {
    let list = document.getElementById("keywordList");
    list.innerHTML = "";

    keywords.forEach(keyword => {
        let li = document.createElement("li");
        li.innerHTML = `${keyword} <button onclick="removeKeyword('${keyword}')">Remove</button>`;
        list.appendChild(li);
    });
}