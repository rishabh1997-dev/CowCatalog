export interface Cow {
  id: string;
  earTag: string;
  sex: 'Male' | 'Female';
  pen: string;
  status: 'Active' | 'In Treatment' | 'Deceased';
  weight?: number;
  createdAt: string;
  lastEventDate: string;
}

export interface CowEvent {
  id: string;
  cowId: string;
  type: 'Weight Check' | 'Treatment' | 'Pen Move' | 'Death' | 'Birth';
  description: string;
  date: string;
  weight?: number;
  previousPen?: string;
  newPen?: string;
}

export interface CowFilters {
  searchQuery: string;
  statusFilter: string | null;
  penFilter: string | null;
}
