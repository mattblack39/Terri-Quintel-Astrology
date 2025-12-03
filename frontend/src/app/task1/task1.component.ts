import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartService, Chart } from '../services/chart.service';

// ⚠️ CRITICAL WARNING: DO NOT USE AI TOOLS
// This assessment must be completed WITHOUT using AI tools such as Cursor, ChatGPT,
// GitHub Copilot, or any other AI coding assistants.
// If you use AI tools to complete this assessment, you will FAIL.

// TODO: Task 1 - Implement this component
// Requirements:
// 1. Fetch astrological charts from the API endpoint: GET /api/charts
// 2. Display the charts in a visually appealing card layout
// 3. Each card should show:
//    - Chart name
//    - Birth date, time, and location
//    - Sun sign, Moon sign, and Rising sign
//    - List of planets with their signs and degrees
// 4. Add loading state while fetching data
// 5. Handle error states gracefully
// 6. Make it responsive for mobile devices
// 7. Add some styling to make it look modern and professional
//
// Note: A ChartService is available in services/chart.service.ts if you prefer to use it

@Component({
  selector: 'app-task1',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task1-container">
      <h2>Task 1: Display Astrological Charts</h2>
      <p class="task-description">
        Fetch and display astrological charts from the API.
        Implement the component according to the requirements in the code comments.
      </p>

      <div *ngIf="isLoading" class="state state--loading">
        <div class="spinner"></div>
        <p>Loading charts...</p>
      </div>

      <div *ngIf="!isLoading && error" class="state state--error">
        <p>{{ error }}</p>
        <button type="button" (click)="loadCharts()">Retry</button>
      </div>

      <div *ngIf="!isLoading && !error && charts.length === 0" class="state state--empty">
        <p>No charts found.</p>
      </div>

      <div *ngIf="!isLoading && !error && charts.length > 0" class="cards-grid">
        <article *ngFor="let chart of charts" class="chart-card">
          <header class="chart-card__header">
            <h3>{{ chart.name }}</h3>
            <span class="chip">{{ chart.sunSign }} Sun</span>
          </header>

          <section class="chart-card__section">
            <h4>Birth Details</h4>
            <p class="birth-line">
              <span>{{ chart.birthDate | date: 'mediumDate' }}</span>
              <span>• {{ chart.birthTime }}</span>
            </p>
            <p class="birth-location">{{ chart.birthLocation }}</p>
          </section>

          <section class="chart-card__section chart-card__section--signs">
            <h4>Key Signs</h4>
            <div class="signs-row">
              <div class="sign-pill">
                <span class="label">Sun</span>
                <span class="value">{{ chart.sunSign }}</span>
              </div>
              <div class="sign-pill">
                <span class="label">Moon</span>
                <span class="value">{{ chart.moonSign }}</span>
              </div>
              <div class="sign-pill">
                <span class="label">Rising</span>
                <span class="value">{{ chart.risingSign }}</span>
              </div>
            </div>
          </section>

          <section class="chart-card__section">
            <h4>Planets</h4>
            <div class="planets-grid">
              <div class="planet-row">
                <span class="planet-name">Sun</span>
                <span class="planet-value">
                  {{ chart.planets.sun.sign }} {{ chart.planets.sun.degree }}°
                </span>
              </div>
              <div class="planet-row">
                <span class="planet-name">Moon</span>
                <span class="planet-value">
                  {{ chart.planets.moon.sign }} {{ chart.planets.moon.degree }}°
                </span>
              </div>
              <div class="planet-row">
                <span class="planet-name">Mercury</span>
                <span class="planet-value">
                  {{ chart.planets.mercury.sign }} {{ chart.planets.mercury.degree }}°
                </span>
              </div>
              <div class="planet-row">
                <span class="planet-name">Venus</span>
                <span class="planet-value">
                  {{ chart.planets.venus.sign }} {{ chart.planets.venus.degree }}°
                </span>
              </div>
              <div class="planet-row">
                <span class="planet-name">Mars</span>
                <span class="planet-value">
                  {{ chart.planets.mars.sign }} {{ chart.planets.mars.degree }}°
                </span>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  `,
  styles: [`
    .task1-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 1.5rem 1.25rem 3rem;
    }
    h2 {
      margin-bottom: 0.5rem;
      font-weight: 600;
      letter-spacing: 0.02em;
    }
    .task-description {
      color: #666;
      margin-bottom: 2rem;
      font-size: 0.95rem;
    }
    .state {
      padding: 2rem 1.5rem;
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
      text-align: center;
    }
    .state--loading {
      background: linear-gradient(135deg, #f5f7ff, #fdfbff);
      color: #555;
    }
    .state--error {
      background: #fff5f5;
      color: #a33a3a;
      border: 1px solid #f3b5b5;
    }
    .state--empty {
      background: #f8fafc;
      color: #64748b;
    }
    .state button {
      margin-top: 0.5rem;
      padding: 0.4rem 1.1rem;
      border-radius: 999px;
      border: none;
      background: #111827;
      color: #f9fafb;
      font-size: 0.85rem;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.1s ease;
    }
    .state button:hover {
      background: #020617;
      transform: translateY(-1px);
    }
    .spinner {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      border: 3px solid #e5e7eb;
      border-top-color: #4f46e5;
      animation: spin 0.9s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1.5rem;
    }
    .chart-card {
      background: #ffffff;
      border-radius: 16px;
      padding: 1.25rem 1.4rem 1.4rem;
      box-shadow: 0 16px 30px rgba(15, 23, 42, 0.06);
      border: 1px solid rgba(148, 163, 184, 0.25);
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
    }
    .chart-card__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
    }
    .chart-card__header h3 {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 600;
      color: #0f172a;
    }
    .chip {
      padding: 0.15rem 0.65rem;
      border-radius: 999px;
      font-size: 0.75rem;
      background: rgba(79, 70, 229, 0.08);
      color: #3730a3;
      border: 1px solid rgba(79, 70, 229, 0.18);
      white-space: nowrap;
    }
    .chart-card__section {
      border-top: 1px solid #e5e7eb;
      padding-top: 0.75rem;
    }
    .chart-card__section:first-of-type {
      border-top: none;
      padding-top: 0;
    }
    .chart-card__section h4 {
      margin: 0 0 0.4rem;
      font-size: 0.85rem;
      font-weight: 600;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      color: #6b7280;
    }
    .birth-line {
      margin: 0;
      font-size: 0.9rem;
      color: #111827;
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem 0.5rem;
    }
    .birth-location {
      margin: 0.2rem 0 0;
      font-size: 0.85rem;
      color: #6b7280;
    }
    .chart-card__section--signs {
      padding-top: 0.6rem;
    }
    .signs-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .sign-pill {
      padding: 0.3rem 0.55rem;
      border-radius: 999px;
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      font-size: 0.8rem;
    }
    .sign-pill .label {
      font-weight: 600;
      color: #4b5563;
    }
    .sign-pill .value {
      color: #111827;
    }
    .planets-grid {
      display: grid;
      grid-template-columns: 1fr;
      row-gap: 0.4rem;
      font-size: 0.85rem;
    }
    .planet-row {
      display: flex;
      justify-content: space-between;
      gap: 0.75rem;
    }
    .planet-name {
      font-weight: 500;
      color: #4b5563;
    }
    .planet-value {
      color: #0f172a;
    }
    @media (max-width: 640px) {
      .task1-container {
        padding-inline: 1rem;
      }
      .chart-card {
        padding: 1.1rem 1.15rem 1.2rem;
      }
      .chart-card__header {
        align-items: flex-start;
        flex-direction: column;
      }
    }
  `]
})
export class Task1Component implements OnInit {
  charts: Chart[] = [];
  isLoading = false;
  error: string | null = null;

  constructor(private chartService: ChartService) {}

  ngOnInit(): void {
    this.loadCharts();
  }

  loadCharts(): void {
    this.isLoading = true;
    this.error = null;

    this.chartService.getAllCharts().subscribe({
      next: (charts) => {
        this.charts = charts;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading charts:', err);
        this.error = 'Unable to load charts. Please try again.';
        this.isLoading = false;
      }
    });
  }
}

