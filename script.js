// Turkish months and corresponding input IDs
const months = [
    { name: 'Ocak', id: 'Jan' },
    { name: 'Şubat', id: 'Feb' },
    { name: 'Mart', id: 'Mar' },
    { name: 'Nisan', id: 'Apr' },
    { name: 'Mayıs', id: 'May' },
    { name: 'Haziran', id: 'Jun' },
    { name: 'Temmuz', id: 'Jul' },
    { name: 'Ağustos', id: 'Aug' },
    { name: 'Eylül', id: 'Sep' },
    { name: 'Ekim', id: 'Oct' },
    { name: 'Kasım', id: 'Nov' },
    { name: 'Aralık', id: 'Dec' }
];

let chartInstance = null;

function getData() {
    const income = [];
    const expense = [];
    months.forEach(m => {
        const inc = parseFloat(document.getElementById(`income-${m.id}`).value) || 0;
        const exp = parseFloat(document.getElementById(`expense-${m.id}`).value) || 0;
        income.push(inc);
        expense.push(exp);
    });
    return { income, expense };
}

function renderChart() {
    const ctx = document.getElementById('myChart').getContext('2d');
    const data = getData();
    if (chartInstance) chartInstance.destroy();
    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months.map(m => m.name),
            datasets: [
                {
                    label: 'Gelir',
                    data: data.income,
                    backgroundColor: 'rgba(25, 118, 210, 0.7)'
                },
                {
                    label: 'Gider',
                    data: data.expense,
                    backgroundColor: 'rgba(220, 38, 38, 0.7)'
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'top' },
                title: { display: true, text: 'Aylık Gelir ve Gider' }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

function switchTab(tab) {
    // tab: 'data' or 'chart'
    document.getElementById('tab-data').classList.toggle('active', tab === 'data');
    document.getElementById('tab-chart').classList.toggle('active', tab === 'chart');
    document.getElementById('content-data').classList.toggle('active', tab === 'data');
    document.getElementById('content-chart').classList.toggle('active', tab === 'chart');
    if (tab === 'chart') {
        renderChart();
    }
}

window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('tab-data').addEventListener('click', () => switchTab('data'));
    document.getElementById('tab-chart').addEventListener('click', () => switchTab('chart'));
    // update chart if data changes and chart tab is open
    document.querySelectorAll('.data-input').forEach(input => {
        input.addEventListener('input', () => {
            if (document.getElementById('content-chart').classList.contains('active')) {
                renderChart();
            }
        });
    });
    // download button
    const dlBtn = document.getElementById('download-btn');
    if (dlBtn) dlBtn.addEventListener('click', function(e) {
        e.preventDefault();
        downloadChart();
    });
});

function downloadChart() {
    const canvas = document.getElementById('myChart');
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = 'bucks2bar_chart.png';
    link.click();
}