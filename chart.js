function loadChart() {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let eventCounts = {
        "Hackathon": 0,
        "Music Fest": 0,
        "Workshop": 0
    };

    users.forEach(user => {
        if (eventCounts[user.event] !== undefined) {
            eventCounts[user.event]++;
        }
    });

    let ctx = document.getElementById("myChart").getContext("2d");

    // Destroy old chart if exists
    if (window.myChartInstance) {
        window.myChartInstance.destroy();
    }

    window.myChartInstance = new Chart(ctx, {
        type: "bar",
        data: {
            labels: Object.keys(eventCounts),
            datasets: [{
                label: "Registrations",
                data: Object.values(eventCounts),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true
        }
    });
}