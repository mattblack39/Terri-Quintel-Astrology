import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ChartService, Chart, CalculateChartRequest } from '../services/chart.service';

// ⚠️ CRITICAL WARNING: DO NOT USE AI TOOLS
// This assessment must be completed WITHOUT using AI tools such as Cursor, ChatGPT,
// GitHub Copilot, or any other AI coding assistants.
// If you use AI tools to complete this assessment, you will FAIL.

// TODO: Task 2 - Implement this component
// Requirements:
// 1. Create a form with the following fields:
//    - Birth Date (date picker)
//    - Birth Time (time input)
//    - Birth Location (text input)
// 2. Validate all fields are required
// 3. On form submission, send POST request to /api/charts/calculate
// 4. Display the calculated chart result in a nice format
// 5. Show loading state during API call
// 6. Handle errors appropriately
// 7. Reset form after successful submission
// 8. Add form validation messages
// 9. Make the form responsive and user-friendly
//
// Note: A ChartService is available in services/chart.service.ts if you prefer to use it


@Component({
  selector: 'app-task2',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="task2-container">
      <h2>Task 2: Birth Chart Calculator</h2>
      <p class="task-description">
        Create a form to calculate and display birth chart information.
        Implement the component according to the requirements in the code comments.
      </p>

      <form [formGroup]="chartForm" (ngSubmit)="onSubmit()" class="chart-form">
        <div class="form-group">
          <label for="birthDate">Birth Date <span class="required">*</span></label>
          <input
            type="date"
            id="birthDate"
            formControlName="birthDate"
            class="form-input"
            [class.error]="isFieldInvalid('birthDate')"
          />
          <div *ngIf="isFieldInvalid('birthDate')" class="error-message">
            Birth date is required
          </div>
        </div>

        <div class="form-group">
          <label for="birthTime">Birth Time <span class="required">*</span></label>
          <input
            type="time"
            id="birthTime"
            formControlName="birthTime"
            class="form-input"
            [class.error]="isFieldInvalid('birthTime')"
          />
          <div *ngIf="isFieldInvalid('birthTime')" class="error-message">
            Birth time is required
          </div>
        </div>

        <div class="form-group">
          <label for="birthLocation">Birth Location <span class="required">*</span></label>
          <input
            type="text"
            id="birthLocation"
            formControlName="birthLocation"
            class="form-input"
            placeholder="e.g., New York, NY"
            [class.error]="isFieldInvalid('birthLocation')"
          />
          <div *ngIf="isFieldInvalid('birthLocation')" class="error-message">
            Birth location is required
          </div>
        </div>

        <button
          type="submit"
          class="submit-button"
          [disabled]="chartForm.invalid || isLoading"
        >
          <span *ngIf="!isLoading">Calculate Chart</span>
          <span *ngIf="isLoading" class="loading-text">
            <span class="spinner-small"></span>
            Calculating...
          </span>
        </button>
      </form>

      <div *ngIf="error" class="error-state">
        <p class="error-icon">⚠️</p>
        <p>{{ error }}</p>
        <button type="button" (click)="dismissError()" class="dismiss-button">Dismiss</button>
      </div>

      <div *ngIf="calculatedChart && !isLoading && !error" class="chart-result">
        <h3>Your Birth Chart</h3>

        <section class="result-section">
          <h4>Birth Details</h4>
          <div class="detail-row">
            <span class="detail-label">Date:</span>
            <span class="detail-value">{{ formatDate(calculatedChart.birthDate) }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Time:</span>
            <span class="detail-value">{{ calculatedChart.birthTime }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Location:</span>
            <span class="detail-value">{{ calculatedChart.birthLocation }}</span>
          </div>
        </section>

        <section class="result-section">
          <h4>Key Signs</h4>
          <div class="signs-grid">
            <div class="sign-card">
              <div class="sign-label">Sun</div>
              <div class="sign-value">{{ calculatedChart.sunSign }}</div>
            </div>
            <div class="sign-card">
              <div class="sign-label">Moon</div>
              <div class="sign-value">{{ calculatedChart.moonSign }}</div>
            </div>
            <div class="sign-card">
              <div class="sign-label">Rising</div>
              <div class="sign-value">{{ calculatedChart.risingSign }}</div>
            </div>
          </div>
        </section>

        <section class="result-section">
          <h4>Planetary Positions</h4>
          <div class="planets-list">
            <div class="planet-item">
              <span class="planet-name">Sun</span>
              <span class="planet-details">
                {{ calculatedChart.planets.sun.sign }} {{ calculatedChart.planets.sun.degree }}°
              </span>
            </div>
            <div class="planet-item">
              <span class="planet-name">Moon</span>
              <span class="planet-details">
                {{ calculatedChart.planets.moon.sign }} {{ calculatedChart.planets.moon.degree }}°
              </span>
            </div>
            <div class="planet-item">
              <span class="planet-name">Mercury</span>
              <span class="planet-details">
                {{ calculatedChart.planets.mercury.sign }} {{ calculatedChart.planets.mercury.degree }}°
              </span>
            </div>
            <div class="planet-item">
              <span class="planet-name">Venus</span>
              <span class="planet-details">
                {{ calculatedChart.planets.venus.sign }} {{ calculatedChart.planets.venus.degree }}°
              </span>
            </div>
            <div class="planet-item">
              <span class="planet-name">Mars</span>
              <span class="planet-details">
                {{ calculatedChart.planets.mars.sign }} {{ calculatedChart.planets.mars.degree }}°
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .task2-container {
      max-width: 800px;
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
    .chart-form {
      background: #ffffff;
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 16px 30px rgba(15, 23, 42, 0.06);
      border: 1px solid rgba(148, 163, 184, 0.25);
      margin-bottom: 2rem;
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #111827;
      font-size: 0.9rem;
    }
    .required {
      color: #dc2626;
    }
    .form-input {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 1px solid #d1d5db;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
      box-sizing: border-box;
    }
    .form-input:focus {
      outline: none;
      border-color: #4f46e5;
      box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
    }
    .form-input.error {
      border-color: #dc2626;
    }
    .error-message {
      margin-top: 0.4rem;
      font-size: 0.85rem;
      color: #dc2626;
    }
    .submit-button {
      width: 100%;
      padding: 0.875rem 1.5rem;
      background: #111827;
      color: #ffffff;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.1s ease;
      margin-top: 0.5rem;
    }
    .submit-button:hover:not(:disabled) {
      background: #020617;
      transform: translateY(-1px);
    }
    .submit-button:disabled {
      background: #9ca3af;
      cursor: not-allowed;
      transform: none;
    }
    .loading-text {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }
    .spinner-small {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: #ffffff;
      animation: spin 0.7s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .error-state {
      background: #fff5f5;
      border: 1px solid #f3b5b5;
      border-radius: 12px;
      padding: 1.5rem;
      text-align: center;
      margin-bottom: 2rem;
      color: #a33a3a;
    }
    .error-icon {
      font-size: 2rem;
      margin: 0 0 0.5rem;
    }
    .error-state p:not(.error-icon) {
      margin: 0.5rem 0;
    }
    .dismiss-button {
      margin-top: 1rem;
      padding: 0.5rem 1.25rem;
      background: #dc2626;
      color: #ffffff;
      border: none;
      border-radius: 6px;
      font-size: 0.9rem;
      cursor: pointer;
      transition: background 0.15s ease;
    }
    .dismiss-button:hover {
      background: #b91c1c;
    }
    .chart-result {
      background: #ffffff;
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 16px 30px rgba(15, 23, 42, 0.06);
      border: 1px solid rgba(148, 163, 184, 0.25);
    }
    .chart-result h3 {
      margin: 0 0 1.5rem;
      font-size: 1.5rem;
      font-weight: 600;
      color: #0f172a;
    }
    .result-section {
      margin-bottom: 2rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid #e5e7eb;
    }
    .result-section:last-child {
      margin-bottom: 0;
      padding-bottom: 0;
      border-bottom: none;
    }
    .result-section h4 {
      margin: 0 0 1rem;
      font-size: 0.9rem;
      font-weight: 600;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      color: #6b7280;
    }
    .detail-row {
      display: flex;
      gap: 1rem;
      margin-bottom: 0.75rem;
      font-size: 0.95rem;
    }
    .detail-label {
      font-weight: 500;
      color: #4b5563;
      min-width: 80px;
    }
    .detail-value {
      color: #111827;
    }
    .signs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 1rem;
    }
    .sign-card {
      background: linear-gradient(135deg, #f9fafb, #f3f4f6);
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 1rem;
      text-align: center;
    }
    .sign-label {
      font-size: 0.8rem;
      font-weight: 600;
      color: #6b7280;
      margin-bottom: 0.5rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .sign-value {
      font-size: 1.1rem;
      font-weight: 600;
      color: #0f172a;
    }
    .planets-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .planet-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.875rem 1rem;
      background: #f9fafb;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
    }
    .planet-name {
      font-weight: 500;
      color: #4b5563;
      font-size: 0.95rem;
    }
    .planet-details {
      color: #0f172a;
      font-size: 0.95rem;
    }
    @media (max-width: 640px) {
      .task2-container {
        padding-inline: 1rem;
      }
      .chart-form,
      .chart-result {
        padding: 1.5rem;
      }
      .signs-grid {
        grid-template-columns: 1fr;
      }
      .detail-row {
        flex-direction: column;
        gap: 0.25rem;
      }
      .detail-label {
        min-width: auto;
      }
    }
  `]
})
export class Task2Component {
  chartForm: FormGroup;
  calculatedChart: Chart | null = null;
  isLoading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private chartService: ChartService
  ) {
    this.chartForm = this.fb.group({
      birthDate: ['', Validators.required],
      birthTime: ['', Validators.required],
      birthLocation: ['', Validators.required]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.chartForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.chartForm.invalid) {
      this.chartForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.error = null;
    this.calculatedChart = null;

    const formValue = this.chartForm.value;
    const birthDateWithTime = formValue.birthDate
      ? `${formValue.birthDate}T12:00:00`
      : formValue.birthDate;

    const request: CalculateChartRequest = {
      birthDate: birthDateWithTime,
      birthTime: formValue.birthTime,
      birthLocation: formValue.birthLocation
    };

    this.chartService.calculateChart(request).subscribe({
      next: (chart) => {
        this.calculatedChart = chart;
        this.isLoading = false;
        this.chartForm.reset();
        this.chartForm.markAsUntouched();
      },
      error: (err) => {
        console.error('Error calculating chart:', err);
        this.error = err.error?.error || 'Failed to calculate chart. Please try again.';
        this.isLoading = false;
      }
    });
  }

  dismissError(): void {
    this.error = null;
  }

  formatDate(dateString: string): string {
    if (!dateString) {
      return '';
    }

    const isoMatch = dateString.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (isoMatch) {
      const [, year, month, day] = isoMatch;
      return `${month}/${day}/${year}`;
    }

    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return dateString;
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${month}/${day}/${year}`;
  }
}

