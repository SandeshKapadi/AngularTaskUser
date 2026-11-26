import { Component } from '@angular/core';
import { VisitSummary } from '../../core/models/visit';
import { VisitTracker } from '../../core/services/visit-tracker';

@Component({
  imports: [],
  selector: 'app-summary',
  styleUrl: './summary.scss',
  templateUrl: './summary.html',
})
export class Summary {
  readonly summaries: VisitSummary[];

  constructor(private visitTracker: VisitTracker) {
    this.summaries = this.visitTracker.getVisitSummary();
  }

  formatTime(value: string): string {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(value));
  }
}
