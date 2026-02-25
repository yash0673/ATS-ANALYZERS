document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelectorAll("form")[1];
    const resumeInput = document.getElementById("resume");
    const jobDescInput = document.getElementById("jobdesc");

    const scoreText = document.getElementById("scoreText");
    const circleScore = document.getElementById("circleScore");
    const scoreCircle = document.getElementById("scoreCircle");

    const matchedList = document.querySelectorAll("ul")[1];
    const missingList = document.querySelectorAll("ul")[2];
    const suggestionList = document.querySelectorAll("ul")[3];

    const keywordInput = document.getElementById("keywordInput");
    const addKeywordBtn = document.getElementById("addKeywordBtn");
    const keywordList = document.getElementById("keywordList");

    // Load saved keywords
    let keywords = JSON.parse(localStorage.getItem("atsKeywords")) || [];

    displayKeywords();

    // Add keyword
    addKeywordBtn.addEventListener("click", function () {
        const value = keywordInput.value.trim().toLowerCase();

        if (value !== "" && !keywords.includes(value)) {
            keywords.push(value);
            localStorage.setItem("atsKeywords", JSON.stringify(keywords));
            keywordInput.value = "";
            displayKeywords();
        }
    });

    // Remove keyword
    function removeKeyword(keyword) {
        keywords = keywords.filter(k => k !== keyword);
        localStorage.setItem("atsKeywords", JSON.stringify(keywords));
        displayKeywords();
    }

    // Display keyword list
    function displayKeywords() {
        keywordList.innerHTML = "";

        if (keywords.length === 0) {
            keywordList.innerHTML = "<li>No keywords added</li>";
            return;
        }

        keywords.forEach(keyword => {
            const li = document.createElement("li");
            li.innerHTML = `${keyword.toUpperCase()} 
                <button onclick="removeKeyword('${keyword}')">Remove</button>`;
            keywordList.appendChild(li);
        });
    }

    // Make removeKeyword globally accessible
    window.removeKeyword = removeKeyword;

    // Analyze Form
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const resumeFile = resumeInput.files[0];
        const jobText = jobDescInput.value.toLowerCase().trim();

        if (!resumeFile || jobText === "") {
            alert("Upload resume & paste job description!");
            return;
        }

        if (keywords.length === 0) {
            alert("Add at least one keyword first!");
            return;
        }

        const resumeText = resumeFile.name.toLowerCase(); // TEMP until PDF extraction

        let matched = [];
        let missing = [];

        keywords.forEach(keyword => {
            const regex = new RegExp("\\b" + keyword + "\\b", "i");

            if (regex.test(jobText) && regex.test(resumeText)) {
                matched.push(keyword);
            } else {
                missing.push(keyword);
            }
        });

        let score = Math.round((matched.length / keywords.length) * 100);

        animateScore(score);
        updateList(matchedList, matched);
        updateList(missingList, missing);
        updateSuggestions(score);
    });

    function animateScore(finalScore) {
        let current = 0;

        const interval = setInterval(() => {
            if (current >= finalScore) {
                clearInterval(interval);
                return;
            }

            current++;

            scoreText.innerText = current + "%";
            circleScore.innerText = current + "%";
            scoreCircle.style.background =
                `conic-gradient(#10b981 ${current}%, #e2e8f0 0%)`;

        }, 15);
    }

    function updateList(listElement, items) {
        listElement.innerHTML = "";

        if (items.length === 0) {
            listElement.innerHTML = "<li>No matching data</li>";
            return;
        }

        items.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item.toUpperCase();
            listElement.appendChild(li);
        });
    }

    function updateSuggestions(score) {
        suggestionList.innerHTML = "";

        if (score >= 80) {
            suggestionList.innerHTML += "<li>Excellent keyword alignment.</li>";
        } else if (score >= 50) {
            suggestionList.innerHTML += "<li>Add more relevant keywords.</li>";
        } else {
            suggestionList.innerHTML += "<li>Improve skill alignment with job role.</li>";
        }
    }

});