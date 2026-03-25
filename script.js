const seasons = [
  { season: "2019/20", tips: 306, points: 498, rank: 7, hitRate: 38.6 },
  { season: "2020/21", tips: 306, points: 523, rank: 5, hitRate: 40.1 },
  { season: "2021/22", tips: 306, points: 547, rank: 3, hitRate: 42.3 },
  { season: "2022/23", tips: 306, points: 533, rank: 4, hitRate: 41.2 },
  { season: "2023/24", tips: 306, points: 562, rank: 2, hitRate: 44.7 },
  { season: "2024/25", tips: 306, points: 571, rank: 1, hitRate: 45.9 }
];

const yearFilter = document.getElementById("year-filter");
const historyBody = document.getElementById("history-body");

const badgeSeasons = document.getElementById("badge-seasons");
const badgePoints = document.getElementById("badge-points");
const badgeBest = document.getElementById("badge-best");

const statAverage = document.getElementById("stat-average");
const statRank = document.getElementById("stat-rank");
const statDelta = document.getElementById("stat-delta");

const chart = document.getElementById("points-chart");
const ctx = chart.getContext("2d");

function toGermanNumber(value) {
  return new Intl.NumberFormat("de-DE").format(value);
}

function rankClass(rank) {
  if (rank === 1) return "rank-chip rank-gold";
  if (rank === 2) return "rank-chip rank-silver";
  if (rank <= 5) return "rank-chip rank-solid";
  return "rank-chip";
}

function fillYearFilter() {
  for (const item of seasons) {
    const option = document.createElement("option");
    option.value = item.season;
    option.textContent = item.season;
    yearFilter.append(option);
  }
}

function getFilteredData() {
  if (yearFilter.value === "all") {
    return [...seasons];
  }

  return seasons.filter((entry) => entry.season === yearFilter.value);
}

function renderBadges() {
  const totalPoints = seasons.reduce((sum, season) => sum + season.points, 0);
  const bestSeason = seasons.reduce((best, current) =>
    current.rank < best.rank ? current : best
  );

  badgeSeasons.textContent = `${seasons.length} Saisons`;
  badgePoints.textContent = `${toGermanNumber(totalPoints)} Punkte gesamt`;
  badgeBest.textContent = `Bestes Ergebnis: ${bestSeason.season} (#${bestSeason.rank})`;
}

function renderStats(data) {
  const average = data.reduce((sum, item) => sum + item.points, 0) / data.length;
  const bestRank = data.reduce((best, item) => Math.min(best, item.rank), Number.POSITIVE_INFINITY);

  const sorted = [...data].sort((a, b) => a.season.localeCompare(b.season));
  let deltaLabel = "-";
  if (sorted.length >= 2) {
    const latest = sorted[sorted.length - 1].points;
    const before = sorted[sorted.length - 2].points;
    const delta = latest - before;
    const sign = delta > 0 ? "+" : "";
    deltaLabel = `${sign}${delta} Punkte`;
  }

  statAverage.textContent = `${average.toFixed(1)} Punkte`;
  statRank.textContent = `#${bestRank}`;
  statDelta.textContent = deltaLabel;
}

function renderTable(data) {
  historyBody.innerHTML = "";

  const sortedDesc = [...data].sort((a, b) => b.season.localeCompare(a.season));

  for (const entry of sortedDesc) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${entry.season}</td>
      <td>${toGermanNumber(entry.tips)}</td>
      <td>${toGermanNumber(entry.points)}</td>
      <td><span class="${rankClass(entry.rank)}">#${entry.rank}</span></td>
      <td>${entry.hitRate.toFixed(1)}%</td>
    `;

    historyBody.append(row);
  }
}

function drawChart(data) {
  const ratio = window.devicePixelRatio || 1;
  const cssWidth = chart.clientWidth;
  const cssHeight = Math.max(260, window.innerWidth < 900 ? 260 : 320);

  chart.width = Math.floor(cssWidth * ratio);
  chart.height = Math.floor(cssHeight * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const pad = { top: 24, right: 20, bottom: 48, left: 45 };
  const width = cssWidth;
  const height = cssHeight;

  ctx.clearRect(0, 0, width, height);

  const min = Math.min(...data.map((d) => d.points)) - 10;
  const max = Math.max(...data.map((d) => d.points)) + 10;
  const range = Math.max(1, max - min);

  const chartWidth = width - pad.left - pad.right;
  const chartHeight = height - pad.top - pad.bottom;

  ctx.strokeStyle = "rgba(16, 42, 67, 0.2)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i += 1) {
    const y = pad.top + (i / 4) * chartHeight;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
  }

  const points = data.map((entry, index) => {
    const x = pad.left + (data.length === 1 ? chartWidth / 2 : (index / (data.length - 1)) * chartWidth);
    const y = pad.top + ((max - entry.points) / range) * chartHeight;
    return { x, y, ...entry };
  });

  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) {
      ctx.moveTo(p.x, p.y);
    } else {
      ctx.lineTo(p.x, p.y);
    }
  });

  ctx.lineWidth = 3;
  ctx.strokeStyle = "#2a9d8f";
  ctx.stroke();

  for (const p of points) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#e76f51";
    ctx.fill();

    ctx.fillStyle = "#102a43";
    ctx.font = '600 12px "IBM Plex Mono"';
    ctx.textAlign = "center";
    ctx.fillText(`${p.points}`, p.x, p.y - 12);

    ctx.fillStyle = "#334e68";
    ctx.font = '600 11px "IBM Plex Mono"';
    ctx.fillText(p.season, p.x, height - 18);
  }
}

function render() {
  const data = getFilteredData();
  renderTable(data);
  renderStats(data);
  drawChart(data);
}

yearFilter.addEventListener("change", render);
window.addEventListener("resize", render);

fillYearFilter();
renderBadges();
render();
