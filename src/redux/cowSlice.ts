import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Cow, CowEvent, CowFilters } from '../types/Cow';

interface CowState {
  cows: Cow[];
  events: CowEvent[];
  filters: CowFilters;
}

const initialState: CowState = {
  cows: [
    {
      id: '1',
      earTag: 'C001',
      sex: 'Female',
      pen: 'Pen A',
      status: 'Active',
      weight: 450,
      createdAt: '2024-01-15',
      lastEventDate: '2024-01-20',
    },
    {
      id: '2',
      earTag: 'C002',
      sex: 'Male',
      pen: 'Pen B',
      status: 'In Treatment',
      weight: 520,
      createdAt: '2024-01-10',
      lastEventDate: '2024-01-18',
    },
    {
      id: '3',
      earTag: 'C003',
      sex: 'Female',
      pen: 'Pen A',
      status: 'Active',
      weight: 380,
      createdAt: '2024-01-12',
      lastEventDate: '2024-01-19',
    },
  ],
  events: [
    {
      id: '1',
      cowId: '1',
      type: 'Weight Check',
      description: 'Routine weight check',
      date: '2024-01-20',
      weight: 450,
    },
    {
      id: '2',
      cowId: '2',
      type: 'Treatment',
      description: 'Started antibiotic treatment',
      date: '2024-01-18',
    },
    {
      id: '3',
      cowId: '3',
      type: 'Weight Check',
      description: 'Routine weight check',
      date: '2024-01-19',
      weight: 380,
    },
  ],
  filters: {
    searchQuery: '',
    statusFilter: null,
    penFilter: null,
  },
};

const cowSlice = createSlice({
  name: 'cows',
  initialState,
  reducers: {
    addCow: (state, action: PayloadAction<Omit<Cow, 'id' | 'createdAt' | 'lastEventDate'>>) => {
      const newCow: Cow = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0],
        lastEventDate: new Date().toISOString().split('T')[0],
      };
      state.cows.unshift(newCow);
    },
    updateCow: (state, action: PayloadAction<Cow>) => {
      const index = state.cows.findIndex(cow => cow.id === action.payload.id);
      if (index !== -1) {
        state.cows[index] = action.payload;
      }
    },
    addEvent: (state, action: PayloadAction<Omit<CowEvent, 'id'>>) => {
      const newEvent: CowEvent = {
        ...action.payload,
        id: Date.now().toString(),
      };
      state.events.push(newEvent);
      
      // Update the cow's last event date
      const cowIndex = state.cows.findIndex(cow => cow.id === action.payload.cowId);
      if (cowIndex !== -1) {
        state.cows[cowIndex].lastEventDate = action.payload.date;
      }
    },
    setFilters: (state, action: PayloadAction<Partial<CowFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        searchQuery: '',
        statusFilter: null,
        penFilter: null,
      };
    },
  },
});

export const { addCow, updateCow, addEvent, setFilters, clearFilters } = cowSlice.actions;
export default cowSlice.reducer;
