document.addEventListener("DOMContentLoaded", function () {
    const attractionsList = document.getElementById("attractions-list");

    // Simulating API call (replace with actual GET /destinations)
    const attractions = [
        {
            name: "Panambur Beach",
            description: "Golden sands and sunset views along the Arabian Sea.",
            image_url: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Panambur_Beach.jpg"
        },
        {
            name: "Kudroli Gokarnath Temple",
            description: "Magnificent temple dedicated to Lord Gokarnanatheshwara.",
            image_url: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Kudroli_Gokarnanath_Temple.jpg"
        },
        {
            name: "Kudremukh",
            description: "Scenic trekking destination in the Western Ghats.",
            image_url: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Kudremukh_peak.jpg"
        }
    ];

    attractions.forEach(attraction => {
        const card = document.createElement("div");
        card.classList.add("attraction-card");
        card.innerHTML = `
            <img src="${attraction.image_url}" alt="${attraction.name}">
            <h3>${attraction.name}</h3>
            <p>${attraction.description}</p>
        `;
        attractionsList.appendChild(card);
    });
});
