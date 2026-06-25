const ctx = document.getElementById('waterChart').getContext('2d');

const waterChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [
            'Mon',
            'Tue',
            'Wed',
            'Thu',
            'Fri',
            'Sat',
            'Sun'
        ],
        datasets: [
            {
                label: 'Water Usage (Litres)',
                data: [120, 150, 180, 130, 200, 170, 140],
                borderWidth: 3,
                tension: 0.4
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true
            }
        }
    }
});

let level = 78;

setInterval(() => {

    level--;

    if(level < 20){
        level = 78;
    }

    // Update tank water level
    document.querySelector('.water').style.height = level + '%';

    // Update percentage text
    document.querySelector('.tank-percentage').innerText = level + '%';

    // AI Prediction
    const daysLeft = Math.ceil(level / 20);

    document.querySelector('.prediction h2').innerText =
        daysLeft + " Days Left";

    // Risk Status
    const risk = document.getElementById('risk-status');

    if(level > 60){
        risk.innerText = "Water Supply Stable";
    }
    else if(level > 40){
        risk.innerText = "Moderate Consumption";
    }
    else{
        risk.innerText = "⚠ Refill Required Soon";
    }

}, 3000);

const analyticsCtx = document
    .getElementById('analyticsChart')
    .getContext('2d');

new Chart(analyticsCtx, {
    type: 'bar',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Water Usage (L)',
            data: [120, 150, 190, 130, 200, 170, 140],
            backgroundColor: '#2563eb'
        }]
    }
});