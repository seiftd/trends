import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Trend, Event, DesignPrompt, CompletionStats, FilterOptions } from '../types';

interface AppState {
  // Data
  trends: Trend[];
  events: Event[];
  designPrompts: DesignPrompt[];
  completionStats: CompletionStats;
  
  // UI State
  activeTab: 'trends' | 'events' | 'prompts' | 'archive';
  filterOptions: FilterOptions;
  isLoading: boolean;
  lastRefresh: Date | null;
  
  // Actions
  setTrends: (trends: Trend[]) => void;
  setEvents: (events: Event[]) => void;
  setDesignPrompts: (prompts: DesignPrompt[]) => void;
  markTrendComplete: (trendId: string) => void;
  markEventComplete: (eventId: string) => void;
  markPromptUsed: (promptId: string) => void;
  setActiveTab: (tab: 'trends' | 'events' | 'prompts' | 'archive') => void;
  setFilterOptions: (options: FilterOptions) => void;
  setLoading: (loading: boolean) => void;
  setLastRefresh: (date: Date) => void;
  updateCompletionStats: () => void;
  generateDesignPrompt: (trendId?: string, eventId?: string) => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

const createDesignPrompt = (
  productType: DesignPrompt['productType'],
  sourceTrendId?: string,
  sourceEventId?: string
): DesignPrompt => {
  const basePrompt = `Create a unique design for ${productType} that captures the essence of this trend/event. Use creative elements and avoid copyrighted material.`;
  
  return {
    id: generateId(),
    productType,
    prompt: basePrompt,
    sourceTrendId,
    sourceEventId,
    createdAt: new Date(),
    isUsed: false,
  };
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial State
      trends: [],
      events: [],
      designPrompts: [],
      completionStats: {
        totalTrends: 0,
        completedTrends: 0,
        totalEvents: 0,
        completedEvents: 0,
        completionRate: 0,
        lastUpdated: new Date(),
      },
      activeTab: 'trends',
      filterOptions: {},
      isLoading: false,
      lastRefresh: null,

      // Actions
      setTrends: (trends) => {
        set({ trends });
        get().updateCompletionStats();
      },

      setEvents: (events) => {
        set({ events });
        get().updateCompletionStats();
      },

      setDesignPrompts: (designPrompts) => set({ designPrompts }),

      markTrendComplete: (trendId) => {
        set((state) => ({
          trends: state.trends.map((trend) =>
            trend.id === trendId
              ? { ...trend, isCompleted: true, completedAt: new Date() }
              : trend
          ),
        }));
        get().updateCompletionStats();
      },

      markEventComplete: (eventId) => {
        set((state) => ({
          events: state.events.map((event) =>
            event.id === eventId
              ? { ...event, isCompleted: true, completedAt: new Date() }
              : event
          ),
        }));
        get().updateCompletionStats();
      },

      markPromptUsed: (promptId) => {
        set((state) => ({
          designPrompts: state.designPrompts.map((prompt) =>
            prompt.id === promptId
              ? { ...prompt, isUsed: true, usedAt: new Date() }
              : prompt
          ),
        }));
      },

      setActiveTab: (activeTab) => set({ activeTab }),
      setFilterOptions: (filterOptions) => set({ filterOptions }),
      setLoading: (isLoading) => set({ isLoading }),
      setLastRefresh: (lastRefresh) => set({ lastRefresh }),

      updateCompletionStats: () => {
        const state = get();
        const totalTrends = state.trends.length;
        const completedTrends = state.trends.filter(t => t.isCompleted).length;
        const totalEvents = state.events.length;
        const completedEvents = state.events.filter(e => e.isCompleted).length;
        
        const completionRate = totalTrends + totalEvents > 0 
          ? ((completedTrends + completedEvents) / (totalTrends + totalEvents)) * 100 
          : 0;

        set({
          completionStats: {
            totalTrends,
            completedTrends,
            totalEvents,
            completedEvents,
            completionRate,
            lastUpdated: new Date(),
          }
        });
      },

      generateDesignPrompt: (trendId, eventId) => {
        const state = get();
        const productTypes: DesignPrompt['productType'][] = ['t-shirt', 'poster', 'pillow', 'mug', 'hat'];
        const randomProductType = productTypes[Math.floor(Math.random() * productTypes.length)];
        
        const prompt = createDesignPrompt(randomProductType, trendId, eventId);
        
        set((state) => ({
          designPrompts: [...state.designPrompts, prompt]
        }));
      },
    }),
    {
      name: 'trend-events-store',
      partialize: (state) => ({
        trends: state.trends,
        events: state.events,
        designPrompts: state.designPrompts,
        completionStats: state.completionStats,
        activeTab: state.activeTab,
        filterOptions: state.filterOptions,
        lastRefresh: state.lastRefresh,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Fix dates after rehydration
          state.trends = state.trends.map(trend => ({
            ...trend,
            createdAt: new Date(trend.createdAt),
            updatedAt: new Date(trend.updatedAt),
            completedAt: trend.completedAt ? new Date(trend.completedAt) : undefined,
          }));
          
          state.events = state.events.map(event => ({
            ...event,
            startDate: new Date(event.startDate),
            endDate: new Date(event.endDate),
            completedAt: event.completedAt ? new Date(event.completedAt) : undefined,
          }));
          
          state.designPrompts = state.designPrompts.map(prompt => ({
            ...prompt,
            createdAt: new Date(prompt.createdAt),
            usedAt: prompt.usedAt ? new Date(prompt.usedAt) : undefined,
          }));
          
          if (state.completionStats.lastUpdated) {
            state.completionStats.lastUpdated = new Date(state.completionStats.lastUpdated);
          }
          
          if (state.lastRefresh) {
            state.lastRefresh = new Date(state.lastRefresh);
          }
        }
      },
    }
  )
);
