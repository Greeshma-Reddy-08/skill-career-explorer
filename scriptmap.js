let completedLevels = [1, 2];
let activeLevel = 3;
const totalLevels = 8;

// ✅ Links for each level
const levelLinks = {
    1: {
        website: "https://example.com/level1",
        youtube: "https://youtube.com/example1",
        hackerrank: "https://www.hackerrank.com/challenges/salary-of-employees/problem?isFullScreen=true"
    },
    2: {
        website: "https://example.com/level1",
        youtube: "https://youtube.com/example1",
        hackerrank: "https://hackerrank.com/example1"
    },
    3: {
        website: "https://www.w3schools.com/sql/sql_where.asp",
        youtube: "https://www.youtube.com/watch?v=4Uv0o8IBqw0",
        hackerrank: "https://www.hackerrank.com/challenges/what-type-of-triangle/problem?isFullScreen=true"
    },
    4: {
        website: "https://www.w3schools.com/sql/sql_groupby.asp",
        youtube: "https://www.youtube.com/watch?v=zgYqUP_PhQo",
        hackerrank: "https://www.hackerrank.com/challenges/weather-observation-station-18/problem?isFullScreen=true"
    },
    5: {
        website: "https://www.w3schools.com/sql/sql_groupby.asp",
        youtube: "https://www.youtube.com/watch?v=zgYqUP_PhQo",
        hackerrank: "https://www.hackerrank.com/challenges/japan-population/problem?isFullScreen=true"
    },
    6: {
        website: "https://www.geeksforgeeks.org/sql/sql-join-set-1-inner-left-right-and-full-joins/",
        youtube: "https://www.youtube.com/watch?v=aY7z4HcHm5M",
        hackerrank: "https://www.hackerrank.com/challenges/harry-potter-and-wands/problem?isFullScreen=true"
    },
    7: {
        website: "https://www.geeksforgeeks.org/sql/sql-subquery/",
        youtube: "https://www.youtube.com/watch?v=m1KcNV-Zhmc",
        hackerrank: "https://www.hackerrank.com/challenges/draw-the-triangle-2/problem?isFullScreen=true"
    },
};

const buttons = document.querySelectorAll(".roadmap-btn");
const modal = document.getElementById("levelModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const completeBtn = document.getElementById("completeBtn");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

updateUI();
updateProgress();

buttons.forEach(button => {
    button.addEventListener("click", function () {

        const level = parseInt(this.dataset.level);

        if (level > activeLevel) {
            alert("🔒 Complete previous level first!");
            return;
        }

        openModal(level);
    });
});

function openModal(level) {

    modal.style.display = "flex";
    modalTitle.innerText = "Level " + level;

    if (completedLevels.includes(level)) {

        modalBody.innerHTML = "<p>✅ Level Completed!</p>";
        completeBtn.style.display = "none";

    } else {

        if (levelLinks[level]) {

            modalBody.innerHTML = `
    <div class="link-container">

        <div class="row">
            <label>Website Link:</label>
            <button onclick="window.open('${levelLinks[level].website}', '_blank')">
                Click Here
            </button>
        </div>

        <div class="row">
            <label>YouTube Link:</label>
            <button onclick="window.open('${levelLinks[level].youtube}', '_blank')">
                Click Here
            </button>
        </div>

        <div class="row">
            <label>HackerRank Link:</label>
            <button onclick="window.open('${levelLinks[level].hackerrank}', '_blank')">
                Click Here
            </button>
        </div>

    </div>
`;

        } else {
            modalBody.innerHTML = "<p>No resources available for this level.</p>";
        }

        completeBtn.style.display = "inline-block";

        completeBtn.onclick = function () {
            completedLevels.push(level);
            activeLevel++;
            updateUI();
            updateProgress();
            closeModal();
        };
    }
}

function updateUI() {

    buttons.forEach(button => {

        const level = parseInt(button.dataset.level);
        button.classList.remove("completed", "current-level", "locked-btn");

        if (completedLevels.includes(level)) {
            button.classList.add("completed");
            button.querySelector("p").innerText = "Completed";
        }
        else if (level === activeLevel) {
            button.classList.add("current-level");
            button.querySelector("p").innerText = "Current Level";
        }
        else {
            button.classList.add("locked-btn");
            button.querySelector("p").innerText = "Locked";
        }
    });
}

function updateProgress() {
    let percent = Math.round((completedLevels.length / totalLevels) * 100);
    progressBar.style.width = percent + "%";
    progressText.innerText = percent + "% Completed";
}

function closeModal() {
    modal.style.display = "none";
}