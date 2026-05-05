
document.addEventListener('DOMContentLoaded', () => {
  buildCriticalChart();
});

function buildCriticalChart() {
  const canvas = document.getElementById('criticalChart');
  if (!canvas) return;

  const xs = [];
  const ys = [];
  const fPrime = [];

  for (let i = -0.5; i <= 4.5; i += 0.05) {
    const x = Math.round(i * 100) / 100;
    xs.push(x);
    const y = Math.pow(x, 3) - 6 * Math.pow(x, 2) + 9 * x + 1;
    ys.push(Math.round(y * 1000) / 1000);
    const dy = 3 * Math.pow(x, 2) - 12 * x + 9;
    fPrime.push(Math.round(dy * 1000) / 1000);
  }

  new Chart(canvas, {
    type: 'line',
    data: {
      labels: xs,
      datasets: [
        {
          label: "f(x)",
          data: ys,
          borderColor: '#2c5f8a',
          borderWidth: 2,
          pointRadius: 0,
          tension: 0.4,
          fill: false
        },
        {
          label: "f'(x)",
          data: fPrime,
          borderColor: '#888',
          borderWidth: 1,
          borderDash: [4, 3],
          pointRadius: 0,
          tension: 0.4,
          fill: false
        },
        {
          label: 'Local max (1, 5)',
          data: xs.map(x => Math.abs(x - 1) < 0.06 ? 5 : null),
          pointBackgroundColor: '#c0392b',
          pointRadius: xs.map(x => Math.abs(x - 1) < 0.06 ? 8 : 0),
          pointBorderColor: '#c0392b',
          pointBorderWidth: 2,
          showLine: false
        },
        {
          label: 'Local min (3, 1)',
          data: xs.map(x => Math.abs(x - 3) < 0.06 ? 1 : null),
          pointBackgroundColor: '#1a7a4a',
          pointRadius: xs.map(x => Math.abs(x - 3) < 0.06 ? 8 : 0),
          pointBorderColor: '#1a7a4a',
          pointBorderWidth: 2,
          showLine: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ctx.dataset.label + ': ' + (Math.round(ctx.parsed.y * 100) / 100)
          }
        }
      },
      scales: {
        x: {
          ticks: {
            maxTicksLimit: 10,
            color: '#888',
            font: { family: 'JetBrains Mono', size: 11 },
            callback: (val, i) => xs[i] % 1 === 0 ? xs[i] : ''
          },
          grid: { color: '#f0ede8' }
        },
        y: {
          min: -5,
          max: 12,
          ticks: {
            color: '#888',
            font: { family: 'JetBrains Mono', size: 11 },
            callback: v => Math.round(v)
          },
          grid: { color: '#f0ede8' }
        }
      }
    }
  });
}
