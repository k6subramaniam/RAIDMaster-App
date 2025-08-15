import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import localforage from 'localforage';
import type { RAIDItem } from '../types';
import { generateRAIDId, calculateAverageSeverity, calculateRAIDLevel, getPriority } from '../lib/utils';

localforage.config({
  name: 'RAIDMaster',
  storeName: 'raid_items'
});

interface RAIDStore {
  items: RAIDItem[];
  addItem: (item: Omit<RAIDItem, 'id' | 'dateModified' | 'history'>) => void;
  updateItem: (id: string, updates: Partial<RAIDItem>) => void;
  deleteItem: (id: string) => void;
  archiveItem: (id: string) => void;
  getItem: (id: string) => RAIDItem | undefined;
  getFilteredItems: (filters?: any) => RAIDItem[];
}

export const useRAIDStore = create<RAIDStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (itemData) => {
        const state = get();
        const itemsOfType = state.items.filter(i => i.type === itemData.type);
        const lastNumber = itemsOfType.length;
        const id = generateRAIDId(itemData.type, lastNumber);
        
        const newItem: RAIDItem = {
          ...itemData,
          id,
          dateModified: new Date(),
          history: [{
            id: crypto.randomUUID(),
            timestamp: new Date(),
            user: itemData.owner,
            action: 'Created item'
          }]
        };
        
        set({ items: [...state.items, newItem] });
      },
      
      updateItem: (id, updates) => {
        set(state => ({
          items: state.items.map(item =>
            item.id === id
              ? { ...item, ...updates, dateModified: new Date() }
              : item
          )
        }));
      },
      
      deleteItem: (id) => {
        set(state => ({
          items: state.items.filter(item => item.id !== id)
        }));
      },
      
      archiveItem: (id) => {
        get().updateItem(id, { status: 'Closed' });
      },
      
      getItem: (id) => {
        return get().items.find(item => item.id === id);
      },
      
      getFilteredItems: (filters) => {
        let items = get().items;
        
        if (filters?.type) {
          items = items.filter(i => i.type === filters.type);
        }
        if (filters?.priority) {
          items = items.filter(i => i.assessment.priority === filters.priority);
        }
        if (filters?.owner) {
          items = items.filter(i => i.owner === filters.owner);
        }
        if (filters?.status) {
          items = items.filter(i => i.status === filters.status);
        }
        
        return items;
      }
    }),
    {
      name: 'raid-storage'
    }
  )
);
