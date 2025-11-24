const activityCard = document.getElementById("activityCard");
const btn = document.getElementById("btn");
const errorMsg = document.getElementById("error");
const typeSelect = document.getElementById("typeSelect");

async function getActivity() {
    const type = typeSelect.value;
    let url = "https://www.boredapi.com/api/activity";

    if (type) {
        url += `?type=${type}`;
    }

    activityCard.textContent = "Loading...";
    errorMsg.textContent = "";

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.error) {
            activityCard.textContent = "No activity found for this type.";
            return;
        }

        activityCard.innerHTML = `
            <p><strong>Activity:</strong> ${data.activity}</p>
            <p><strong>Type:</strong> ${data.type}</p>
            <p><strong>Participants:</strong> ${data.participants}</p>
        `;
    } catch (err) {
        errorMsg.textContent = "Something went wrong. Try again.";
    }
}

// Run on load
window.onload = getActivity;

// Button click
btn.addEventListener("click", getActivity);
