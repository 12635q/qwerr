import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  Tab,
  AppSection,
  BodyParams,
  ColorTheme,
  Goal,
  Habit,
  RoutineDay,
  CustomRecord,
  WorkoutRecord,
  Language,
  Currency,
  NavItem,
  WaterEntry,
  Reminder,
  FinanceEntry,
  StatWidget,
} from '../types';

// Default theme
const defaultTheme: ColorTheme = {
  primary: '#ef4444',
  secondary: '#3b82f6',
  accent: '#22c55e',
  background: '#1a191c',
  surface: '#2f2e32',
  text: '#ffffff',
  textSecondary: '#a1a1aa',
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',
  border: '#3b3a3e',
};

// Default body params
const defaultBodyParams: BodyParams = {
  weight: 70,
  height: 175,
  chest: 100,
  waist: 80,
  hips: 95,
  bicepsLeft: 32,
  bicepsRight: 32,
  thighsLeft: 55,
  thighsRight: 55,
  calvesLeft: 35,
  calvesRight: 35,
  neck: 38,
  shoulders: 115,
  forearmLeft: 28,
  forearmRight: 28,
  bodyFat: 18,
  muscleMass: 40,
};

// Default navigation items
const defaultNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'home', enabled: true },
  { id: 'statistics', label: 'Statistics', icon: 'chart', enabled: true },
  { id: 'workout', label: 'Workout', icon: 'dumbbell', enabled: true },
  { id: 'motivation', label: 'Motivation', icon: 'target', enabled: true },
  { id: 'finance', label: 'Finance', icon: 'wallet', enabled: true },
  { id: 'body', label: 'Body', icon: 'body', enabled: true },
  { id: 'water', label: 'Water', icon: 'droplet', enabled: true },
  { id: 'reminders', label: 'Reminders', icon: 'bell', enabled: true },
  { id: 'settings', label: 'Settings', icon: 'settings', enabled: true },
];

// Default stat widgets
const defaultStatWidgets: StatWidget[] = [
  { id: '1', type: 'summary', title: 'Summary', visible: true, order: 1 },
  { id: '2', type: 'volume', title: 'Volume', visible: true, order: 2 },
  { id: '3', type: 'exercises', title: 'Exercises', visible: true, order: 3 },
  { id: '4', type: 'frequency', title: 'Frequency', visible: true, order: 4 },
  { id: '5', type: 'streaks', title: 'Streaks', visible: true, order: 5 },
  { id: '6', type: 'records', title: 'Records', visible: true, order: 6 },
  { id: '7', type: 'strength', title: 'Strength', visible: true, order: 7 },
  { id: '8', type: 'balance', title: 'Balance', visible: true, order: 8 },
  { id: '9', type: 'quality', title: 'Quality', visible: true, order: 9 },
  { id: '10', type: 'comparison', title: 'Comparison', visible: true, order: 10 },
  { id: '11', type: 'insights', title: 'Insights', visible: true, order: 11 },
];

// Local storage keys
const STORAGE_KEYS = {
  activeTab: 'fitlife_active_tab',
  currency: 'fitlife_currency',
  language: 'fitlife_language',
  theme: 'fitlife_theme',
  navItems: 'fitlife_nav_items',
  bodyParams: 'fitlife_body_params',
  goals: 'fitlife_goals',
  habits: 'fitlife_habits',
  routines: 'fitlife_routines',
  records: 'fitlife_records',
  workoutRecords: 'fitlife_workout_records',
  hiddenStats: 'fitlife_hidden_stats',
  widgets: 'fitlife_widgets',
  waterEntries: 'fitlife_water_entries',
  reminders: 'fitlife_reminders',
  financeEntries: 'fitlife_finance_entries',
};

// Helper to load from localStorage
function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

// Helper to save to localStorage
function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}

// Context type
interface SettingsContextType {
  // State
  activeTab: Tab;
  currency: Currency;
  language: Language;
  theme: ColorTheme;
  navItems: NavItem[];
  bodyParams: BodyParams;
  goals: Goal[];
  habits: Habit[];
  routines: RoutineDay[];
  records: CustomRecord[];
  workoutRecords: WorkoutRecord[];
  hiddenStats: string[];
  widgets: StatWidget[];
  waterEntries: WaterEntry[];
  reminders: Reminder[];
  financeEntries: FinanceEntry[];
  
  // Setters
  setActiveTab: (tab: Tab) => void;
  setCurrency: (currency: Currency) => void;
  setLanguage: (language: Language) => void;
  setTheme: (theme: ColorTheme) => void;
  setNavItems: (items: NavItem[]) => void;
  setBodyParams: (params: BodyParams) => void;
  setGoals: (goals: Goal[]) => void;
  setHabits: (habits: Habit[]) => void;
  setRoutines: (routines: RoutineDay[]) => void;
  setRecords: (records: CustomRecord[]) => void;
  setWorkoutRecords: (records: WorkoutRecord[]) => void;
  setHiddenStats: (stats: string[]) => void;
  setWidgets: (widgets: StatWidget[]) => void;
  setWaterEntries: (entries: WaterEntry[]) => void;
  setReminders: (reminders: Reminder[]) => void;
  setFinanceEntries: (entries: FinanceEntry[]) => void;
  
  // Helper functions
  formatCurrency: (amount: number) => string;
  formatDate: (date: string) => string;
  formatTime: (time: string) => string;
  getTodayDate: () => string;
  getCurrentDayOfWeek: () => number;
  
  // Goal helpers
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt' | 'completed'>) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  
  // Habit helpers
  addHabit: (habit: Omit<Habit, 'id' | 'streak' | 'completedToday' | 'completedDates' | 'createdAt'>) => void;
  toggleHabit: (id: string) => void;
  deleteHabit: (id: string) => void;
  
  // Routine helpers
  addRoutineDay: (day: Omit<RoutineDay, 'id'>) => void;
  updateRoutineDay: (id: string, updates: Partial<RoutineDay>) => void;
  deleteRoutineDay: (id: string) => void;
  
  // Water helpers
  addWaterEntry: (amount: number) => void;
  getTodayWaterIntake: () => number;
  
  // Workout helpers
  addWorkoutRecord: (record: Omit<WorkoutRecord, 'id'>) => void;
  getWorkoutsThisMonth: () => number;
  getCurrentStreak: () => number;
  
  // Navigation helpers
  toggleNavItem: (id: Tab) => void;
  getEnabledNavItems: () => NavItem[];
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  // Initialize state from localStorage
  const [activeTab, setActiveTabState] = useState<Tab>(() => 
    loadFromStorage(STORAGE_KEYS.activeTab, 'dashboard')
  );
  const [currency, setCurrencyState] = useState<Currency>(() => 
    loadFromStorage(STORAGE_KEYS.currency, 'USD')
  );
  const [language, setLanguageState] = useState<Language>(() => 
    loadFromStorage(STORAGE_KEYS.language, 'en')
  );
  const [theme, setThemeState] = useState<ColorTheme>(() => 
    loadFromStorage(STORAGE_KEYS.theme, defaultTheme)
  );
  const [navItems, setNavItemsState] = useState<NavItem[]>(() => 
    loadFromStorage(STORAGE_KEYS.navItems, defaultNavItems)
  );
  const [bodyParams, setBodyParamsState] = useState<BodyParams>(() => 
    loadFromStorage(STORAGE_KEYS.bodyParams, defaultBodyParams)
  );
  const [goals, setGoalsState] = useState<Goal[]>(() => 
    loadFromStorage(STORAGE_KEYS.goals, [])
  );
  const [habits, setHabitsState] = useState<Habit[]>(() => 
    loadFromStorage(STORAGE_KEYS.habits, [])
  );
  const [routines, setRoutinesState] = useState<RoutineDay[]>(() => 
    loadFromStorage(STORAGE_KEYS.routines, [])
  );
  const [records, setRecordsState] = useState<CustomRecord[]>(() => 
    loadFromStorage(STORAGE_KEYS.records, [])
  );
  const [workoutRecords, setWorkoutRecordsState] = useState<WorkoutRecord[]>(() => 
    loadFromStorage(STORAGE_KEYS.workoutRecords, [])
  );
  const [hiddenStats, setHiddenStatsState] = useState<string[]>(() => 
    loadFromStorage(STORAGE_KEYS.hiddenStats, [])
  );
  const [widgets, setWidgetsState] = useState<StatWidget[]>(() => 
    loadFromStorage(STORAGE_KEYS.widgets, defaultStatWidgets)
  );
  const [waterEntries, setWaterEntriesState] = useState<WaterEntry[]>(() => 
    loadFromStorage(STORAGE_KEYS.waterEntries, [])
  );
  const [reminders, setRemindersState] = useState<Reminder[]>(() => 
    loadFromStorage(STORAGE_KEYS.reminders, [])
  );
  const [financeEntries, setFinanceEntriesState] = useState<FinanceEntry[]>(() => 
    loadFromStorage(STORAGE_KEYS.financeEntries, [])
  );

  // Persist state changes to localStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.activeTab, activeTab);
  }, [activeTab]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.currency, currency);
  }, [currency]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.language, language);
  }, [language]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.navItems, navItems);
  }, [navItems]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.bodyParams, bodyParams);
  }, [bodyParams]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.goals, goals);
  }, [goals]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.habits, habits);
  }, [habits]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.routines, routines);
  }, [routines]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.records, records);
  }, [records]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.workoutRecords, workoutRecords);
  }, [workoutRecords]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.hiddenStats, hiddenStats);
  }, [hiddenStats]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.widgets, widgets);
  }, [widgets]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.waterEntries, waterEntries);
  }, [waterEntries]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.reminders, reminders);
  }, [reminders]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.financeEntries, financeEntries);
  }, [financeEntries]);

  // Setters
  const setActiveTab = useCallback((tab: Tab) => setActiveTabState(tab), []);
  const setCurrency = useCallback((c: Currency) => setCurrencyState(c), []);
  const setLanguage = useCallback((l: Language) => setLanguageState(l), []);
  const setTheme = useCallback((t: ColorTheme) => setThemeState(t), []);
  const setNavItems = useCallback((items: NavItem[]) => setNavItemsState(items), []);
  const setBodyParams = useCallback((params: BodyParams) => setBodyParamsState(params), []);
  const setGoals = useCallback((g: Goal[]) => setGoalsState(g), []);
  const setHabits = useCallback((h: Habit[]) => setHabitsState(h), []);
  const setRoutines = useCallback((r: RoutineDay[]) => setRoutinesState(r), []);
  const setRecords = useCallback((r: CustomRecord[]) => setRecordsState(r), []);
  const setWorkoutRecords = useCallback((r: WorkoutRecord[]) => setWorkoutRecordsState(r), []);
  const setHiddenStats = useCallback((s: string[]) => setHiddenStatsState(s), []);
  const setWidgets = useCallback((w: StatWidget[]) => setWidgetsState(w), []);
  const setWaterEntries = useCallback((w: WaterEntry[]) => setWaterEntriesState(w), []);
  const setReminders = useCallback((r: Reminder[]) => setRemindersState(r), []);
  const setFinanceEntries = useCallback((f: FinanceEntry[]) => setFinanceEntriesState(f), []);

  // Helper functions
  const formatCurrency = useCallback((amount: number): string => {
    const symbols: Record<Currency, string> = {
      USD: '$',
      EUR: '€',
      UAH: '₴',
    };
    return `${symbols[currency]}${amount.toFixed(2)}`;
  }, [currency]);

  const formatDate = useCallback((date: string): string => {
    const d = new Date(date);
    return d.toLocaleDateString(language === 'uk' ? 'uk-UA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }, [language]);

  const formatTime = useCallback((time: string): string => {
    const [hours, minutes] = time.split(':');
    const h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 || 12;
    return `${hour}:${minutes} ${ampm}`;
  }, []);

  const getTodayDate = useCallback((): string => {
    return new Date().toISOString().split('T')[0];
  }, []);

  const getCurrentDayOfWeek = useCallback((): number => {
    return new Date().getDay();
  }, []);

  // Goal helpers
  const addGoal = useCallback((goal: Omit<Goal, 'id' | 'createdAt' | 'completed'>) => {
    const newGoal: Goal = {
      ...goal,
      id: `goal_${Date.now()}`,
      createdAt: new Date().toISOString(),
      completed: false,
    };
    setGoalsState(prev => [...prev, newGoal]);
  }, []);

  const updateGoal = useCallback((id: string, updates: Partial<Goal>) => {
    setGoalsState(prev => prev.map(g => 
      g.id === id ? { ...g, ...updates } : g
    ));
  }, []);

  const deleteGoal = useCallback((id: string) => {
    setGoalsState(prev => prev.filter(g => g.id !== id));
  }, []);

  // Habit helpers
  const addHabit = useCallback((habit: Omit<Habit, 'id' | 'streak' | 'completedToday' | 'completedDates' | 'createdAt'>) => {
    const newHabit: Habit = {
      ...habit,
      id: `habit_${Date.now()}`,
      streak: 0,
      completedToday: false,
      completedDates: [],
      createdAt: new Date().toISOString(),
    };
    setHabitsState(prev => [...prev, newHabit]);
  }, []);

  const toggleHabit = useCallback((id: string) => {
    const today = getTodayDate();
    setHabitsState(prev => prev.map(h => {
      if (h.id !== id) return h;
      
      const wasCompletedToday = h.completedDates.includes(today);
      let newStreak = h.streak;
      
      if (wasCompletedToday) {
        // Uncomplete
        const newDates = h.completedDates.filter(d => d !== today);
        // Recalculate streak
        newStreak = calculateStreak(newDates);
        return {
          ...h,
          completedToday: false,
          completedDates: newDates,
          streak: newStreak,
        };
      } else {
        // Complete
        const newDates = [...h.completedDates, today].sort();
        newStreak = calculateStreak(newDates);
        return {
          ...h,
          completedToday: true,
          completedDates: newDates,
          streak: newStreak,
        };
      }
    }));
  }, [getTodayDate]);

  const calculateStreak = (dates: string[]): number => {
    if (dates.length === 0) return 0;
    
    const sortedDates = [...dates].sort().reverse();
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    if (sortedDates[0] !== today && sortedDates[0] !== yesterday) return 0;
    
    let streak = 1;
    for (let i = 1; i < sortedDates.length; i++) {
      const prev = new Date(sortedDates[i - 1]);
      const curr = new Date(sortedDates[i]);
      const diff = (prev.getTime() - curr.getTime()) / 86400000;
      
      if (diff === 1) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  };

  const deleteHabit = useCallback((id: string) => {
    setHabitsState(prev => prev.filter(h => h.id !== id));
  }, []);

  // Routine helpers
  const addRoutineDay = useCallback((day: Omit<RoutineDay, 'id'>) => {
    const newDay: RoutineDay = {
      ...day,
      id: `routine_${Date.now()}`,
    };
    setRoutinesState(prev => [...prev, newDay]);
  }, []);

  const updateRoutineDay = useCallback((id: string, updates: Partial<RoutineDay>) => {
    setRoutinesState(prev => prev.map(d => 
      d.id === id ? { ...d, ...updates } : d
    ));
  }, []);

  const deleteRoutineDay = useCallback((id: string) => {
    setRoutinesState(prev => prev.filter(d => d.id !== id));
  }, []);

  // Water helpers
  const addWaterEntry = useCallback((amount: number) => {
    const now = new Date();
    const entry: WaterEntry = {
      id: `water_${Date.now()}`,
      date: now.toISOString().split('T')[0],
      amount,
      time: now.toTimeString().slice(0, 5),
    };
    setWaterEntriesState(prev => [...prev, entry]);
  }, []);

  const getTodayWaterIntake = useCallback((): number => {
    const today = getTodayDate();
    return waterEntries
      .filter(e => e.date === today)
      .reduce((sum, e) => sum + e.amount, 0);
  }, [waterEntries, getTodayDate]);

  // Workout helpers
  const addWorkoutRecord = useCallback((record: Omit<WorkoutRecord, 'id'>) => {
    const newRecord: WorkoutRecord = {
      ...record,
      id: `workout_${Date.now()}`,
    };
    setWorkoutRecordsState(prev => [...prev, newRecord]);
  }, []);

  const getWorkoutsThisMonth = useCallback((): number => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
    return workoutRecords.filter(r => r.date >= startOfMonth && r.completed).length;
  }, [workoutRecords]);

  const getCurrentStreak = useCallback((): number => {
    if (workoutRecords.length === 0) return 0;
    
    const completedDates = workoutRecords
      .filter(r => r.completed)
      .map(r => r.date)
      .sort()
      .reverse();
    
    if (completedDates.length === 0) return 0;
    
    const today = getTodayDate();
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    if (completedDates[0] !== today && completedDates[0] !== yesterday) return 0;
    
    let streak = 1;
    for (let i = 1; i < completedDates.length; i++) {
      const prev = new Date(completedDates[i - 1]);
      const curr = new Date(completedDates[i]);
      const diff = (prev.getTime() - curr.getTime()) / 86400000;
      
      if (diff === 1) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  }, [workoutRecords, getTodayDate]);

  // Navigation helpers
  const toggleNavItem = useCallback((id: Tab) => {
    setNavItemsState(prev => prev.map(item =>
      item.id === id ? { ...item, enabled: !item.enabled } : item
    ));
  }, []);

  const getEnabledNavItems = useCallback((): NavItem[] => {
    return navItems.filter(item => item.enabled);
  }, [navItems]);

  const value: SettingsContextType = {
    // State
    activeTab,
    currency,
    language,
    theme,
    navItems,
    bodyParams,
    goals,
    habits,
    routines,
    records,
    workoutRecords,
    hiddenStats,
    widgets,
    waterEntries,
    reminders,
    financeEntries,
    
    // Setters
    setActiveTab,
    setCurrency,
    setLanguage,
    setTheme,
    setNavItems,
    setBodyParams,
    setGoals,
    setHabits,
    setRoutines,
    setRecords,
    setWorkoutRecords,
    setHiddenStats,
    setWidgets,
    setWaterEntries,
    setReminders,
    setFinanceEntries,
    
    // Helpers
    formatCurrency,
    formatDate,
    formatTime,
    getTodayDate,
    getCurrentDayOfWeek,
    
    // Goal helpers
    addGoal,
    updateGoal,
    deleteGoal,
    
    // Habit helpers
    addHabit,
    toggleHabit,
    deleteHabit,
    
    // Routine helpers
    addRoutineDay,
    updateRoutineDay,
    deleteRoutineDay,
    
    // Water helpers
    addWaterEntry,
    getTodayWaterIntake,
    
    // Workout helpers
    addWorkoutRecord,
    getWorkoutsThisMonth,
    getCurrentStreak,
    
    // Navigation helpers
    toggleNavItem,
    getEnabledNavItems,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
