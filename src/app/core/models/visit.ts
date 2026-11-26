export interface Visit {
  username: string;
  page: string;
  visitedAt: string;
}

export interface VisitSummary {
  username: string;
  count: number;
  visitedAt: string;
}
