import { Injectable } from '@angular/core';
import { Visit, VisitSummary } from '../models/visit';
import { Storage } from './storage';

@Injectable({ providedIn: 'root' })
export class VisitTracker {
  private readonly visitsKey = 'visits';

  constructor(private storage: Storage) {}

  // Track a visit for a given username and page
  trackVisit(username: string, page: string): void {
    if (!username) return;
    const visits = this.getVisits();
    visits.push({ username, page, visitedAt: new Date().toISOString() });
    this.storage.set(this.visitsKey, visits);
  }

  // Record a visit for a given username and page
  recordVisit(username: string, page: string): void {
    this.trackVisit(username, page);
  }

  // Retrieve all visits from storage
  getVisits(): Visit[] {
    return this.storage.get<Visit[]>(this.visitsKey) ?? [];
  }

  // Retrieve a summary of visits grouped by username
  getVisitSummary(): VisitSummary[] {
    const grouped = new Map<string, Visit[]>();
    for (const visit of this.getVisits()) {
      grouped.set(visit.username, [...(grouped.get(visit.username) ?? []), visit]);
    }

    return [...grouped.entries()].map(([username, visits]) => {
      const latest = visits.reduce((current, visit) =>
        new Date(visit.visitedAt).getTime() > new Date(current.visitedAt).getTime() ? visit : current,
      );
      return { username, count: visits.length, visitedAt: latest.visitedAt };
    }).sort((a, b) => a.username.localeCompare(b.username));
  }

  // Retrieve visits for a specific user
  getVisitsByUser(username: string): Visit[] {
    return this.getVisits().filter((visit) => visit.username === username);
  }

  // Clear all visits from storage
  clearVisits(): void {
    this.storage.remove(this.visitsKey);
  }
}
