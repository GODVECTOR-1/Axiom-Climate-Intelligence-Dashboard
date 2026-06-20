'use client'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  ArcElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line, Radar, Doughnut, Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  ArcElement,
  Filler,
  Tooltip,
  Legend
)

// Shared tooltip defaults
const tooltipDefaults = {
  backgroundColor: 'rgba(13,18,18,0.92)',
  titleColor: '#fff',
  bodyColor: '#e8efef',
  borderColor: 'rgba(255,255,255,0.1)',
  borderWidth: 1,
  padding: 10,
  cornerRadius: 8,
  displayColors: false,
}

// ── Carbon Offset Progress (line + fill) ──────────────────────────────────────
export function OffsetChart() {
  return (
    <Line
      data={{
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
        datasets: [
          {
            label: 'Offset (Gt)',
            data: [8.2, 8.6, 9.1, 9.8, 10.2, 10.9, 11.4, 11.8, 12.1, 12.3],
            borderColor: '#34a776',
            backgroundColor: (ctx: any) => {
              const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 200)
              g.addColorStop(0, 'rgba(52,167,118,0.32)')
              g.addColorStop(1, 'rgba(52,167,118,0)')
              return g
            },
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 4,
            pointHoverBackgroundColor: '#34a776',
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: tooltipDefaults },
        scales: {
          x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.45)', font: { size: 10 } } },
          y: { display: false, min: 7 },
        },
      }}
    />
  )
}

// ── Carbon Reduction Trends (dual line) ───────────────────────────────────────
export function CarbonTrendChart() {
  return (
    <Line
      data={{
        labels: ['2020', '2021', '2022', '2023', '2024'],
        datasets: [
          {
            label: 'Emissions',
            data: [42.5, 41.2, 39.8, 38.1, 36.8],
            borderColor: '#22d3ee',
            backgroundColor: 'rgba(34,211,238,0.1)',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: '#22d3ee',
            fill: true,
          },
          {
            label: 'Target',
            data: [42.5, 40.5, 38.5, 36.5, 34.5],
            borderColor: 'rgba(255,255,255,0.22)',
            borderWidth: 1,
            borderDash: [5, 5],
            tension: 0.4,
            pointRadius: 0,
            fill: false,
          } as any,
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: tooltipDefaults },
        scales: {
          x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.45)', font: { size: 10 } } },
          y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: 'rgba(255,255,255,0.45)', font: { size: 10 } } },
        },
      }}
    />
  )
}

// ── Biodiversity Radar ────────────────────────────────────────────────────────
export function BiodiversityChart() {
  return (
    <Radar
      data={{
        labels: ['Forests', 'Wetlands', 'Grasslands', 'Marine', 'Freshwater', 'Urban'],
        datasets: [
          {
            label: 'Health Index',
            data: [85, 78, 72, 68, 74, 82],
            borderColor: '#34a776',
            backgroundColor: 'rgba(52,167,118,0.2)',
            borderWidth: 2,
            pointBackgroundColor: '#34a776',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#34a776',
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: tooltipDefaults },
        scales: {
          r: {
            angleLines: { color: 'rgba(255,255,255,0.08)' },
            grid: { color: 'rgba(255,255,255,0.08)' },
            pointLabels: { color: 'rgba(255,255,255,0.6)', font: { size: 10 } },
            ticks: { display: false, maxTicksLimit: 5 },
            max: 100,
          },
        },
      }}
    />
  )
}

// ── Renewable Energy Mix (doughnut) ──────────────────────────────────────────
export function RenewableChart() {
  return (
    <Doughnut
      data={{
        labels: ['Wind', 'Solar', 'Hydro', 'Biomass', 'Geothermal'],
        datasets: [
          {
            data: [35, 28, 22, 10, 5],
            backgroundColor: ['#22d3ee', '#34a776', '#0ea5e9', '#a3e635', '#f59e0b'],
            borderWidth: 0,
            hoverOffset: 8,
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: {
            position: 'right',
            labels: { boxWidth: 8, padding: 10, color: 'rgba(255,255,255,0.6)', font: { size: 10 } },
          },
          tooltip: { ...tooltipDefaults, displayColors: true },
        },
      }}
    />
  )
}

// ── Forest Coverage Bar ───────────────────────────────────────────────────────
export function ForestChart() {
  return (
    <Bar
      data={{
        labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
        datasets: [
          {
            label: 'Coverage %',
            data: [30.6, 30.7, 30.8, 30.9, 31.1, 31.2],
            backgroundColor: 'rgba(52,167,118,0.6)',
            borderColor: '#34a776',
            borderWidth: 1,
            borderRadius: 4,
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: tooltipDefaults },
        scales: {
          x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.45)', font: { size: 10 } } },
          y: {
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: 'rgba(255,255,255,0.45)', font: { size: 10 } },
            min: 30,
          },
        },
      }}
    />
  )
}

// ── Water Conservation Sparkline ──────────────────────────────────────────────
export function WaterChart() {
  return (
    <Line
      data={{
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
        datasets: [
          {
            label: 'Water Saved (B m³)',
            data: [620, 685, 710, 825],
            borderColor: '#22d3ee',
            backgroundColor: 'rgba(34,211,238,0.15)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: '#22d3ee',
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: tooltipDefaults },
        scales: {
          x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.45)', font: { size: 10 } } },
          y: { display: false },
        },
      }}
    />
  )
}
