// Fetch and plot tally.csv as a line chart
fetch('tally.csv')
  .then(response => response.text())
  .then(csv => {
    const lines = csv.trim().split('\n');
    const header = lines[0].split(',');
    const dayIdx = header.indexOf('day');
    const runningIdx = header.indexOf('running_total_revenue');
    const days = [];
    const runningTotals = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',');
      days.push(cols[dayIdx]);
      runningTotals.push(parseFloat(cols[runningIdx]));
    }
    drawChart(days, runningTotals);
  });

function drawChart(labels, data) {
  const canvas = document.getElementById('revenueChart');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Chart margins and scaling
  const margin = 50;
  const w = canvas.width - margin * 2;
  const h = canvas.height - margin * 2;
  const minY = Math.min(...data);
  const maxY = Math.max(...data);

  // Draw axes
  ctx.strokeStyle = '#333';
  ctx.beginPath();
  ctx.moveTo(margin, margin);
  ctx.lineTo(margin, canvas.height - margin);
  ctx.lineTo(canvas.width - margin, canvas.height - margin);
  ctx.stroke();

  // Plot line
  ctx.strokeStyle = '#0074D9';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < data.length; i++) {
    const x = margin + (i / (data.length - 1)) * w;
    const y = canvas.height - margin - ((data[i] - minY) / (maxY - minY)) * h;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Draw Y axis labels
  ctx.fillStyle = '#333';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 5; i++) {
    const y = canvas.height - margin - (i / 5) * h;
    const value = minY + (i / 5) * (maxY - minY);
    ctx.fillText(value.toFixed(0), margin - 10, y);
  }

  // Draw X axis labels (every ~30th label)
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  for (let i = 0; i < labels.length; i += Math.ceil(labels.length / 30)) {
    const x = margin + (i / (labels.length - 1)) * w;
    ctx.fillText(labels[i], x, canvas.height - margin + 10);
  }
}
