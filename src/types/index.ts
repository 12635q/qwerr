// Tab type union
export type Tab = 
  | 'dashboard' 
  | 'statistics' 
  | 'workout' 
  | 'motivation' 
  | 'finance' 
  | 'body' 
  | 'water' 
  | 'reminders' 
  | 'settings';

// App Section interface
export interface AppSection {
  id: Tab;
  label: string;
  icon: string;
  enabled: boolean;
}

// Body Parameters interface for body measurements
export interface BodyParams {
  weight: number; // in kg
  height: number; // in cm
  chest: number; // in cm
  waist: number; // in cm
  hips: number; // in cm
  bicepsLeft: number; // in cm
  bicepsRight: number; // in cm
  thighsLeft: number; // in cm
  thighsRight: number; // in cm
  calvesLeft: number; // in cm
  calvesRight: number; // in cm
  neck: number; // in cm
  shoulders: number; // in cm
  forearmLeft: number; // in cm
  forearmRight: number; // in cm
  bodyFat: number; // percentage
  muscleMass: number; // percentage
}

// Color Theme interface
export interface ColorTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  success: string;
  warning: string;
  error: string;
  border: string;
}

// Goal interface
export interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  deadline: string;
  category: 'weight' | 'workout' | 'habit' | 'custom';
  createdAt: string;
  completed: boolean;
}

// Habit interface
export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  streak: number;
  completedToday: boolean;
  completedDates: string[]; // ISO date strings
  createdAt: string;
}

// Exercise interface
export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  equipment: Equipment[];
  location: WorkoutLocation;
  description: string;
  instructions: string[];
  imageUrl?: string;
  videoUrl?: string;
}

// Muscle Group type
export type MuscleGroup = 
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'core'
  | 'quadriceps'
  | 'hamstrings'
  | 'glutes'
  | 'calves'
  | 'full_body'
  | 'cardio';

// Equipment type
export type Equipment = 
  | 'barbell'
  | 'dumbbell'
  | 'machine'
  | 'cable'
  | 'bodyweight'
  | 'kettlebell'
  | 'resistance_band'
  | 'smith_machine'
  | 'ez_bar'
  | 'none';

// Workout Location type
export type WorkoutLocation = 'gym' | 'home' | 'outdoor' | 'any';

// Routine Day interface
export interface RoutineDay {
  id: string;
  name: string;
  dayOfWeek: number; // 0-6, Sunday-Saturday
  exercises: RoutineExercise[];
  isRestDay: boolean;
}

// Routine Exercise interface
export interface RoutineExercise {
  exerciseId: string;
  sets: number;
  reps: string; // can be "8-12" for range
  weight: number;
  restSeconds: number;
  notes: string;
  completed: boolean;
}

// Custom Record interface
export interface CustomRecord {
  id: string;
  date: string;
  type: RecordType;
  value: number;
  unit: string;
  notes: string;
  exerciseId?: string;
  location?: WorkoutLocation;
}

// Record Type
export type RecordType = 
  | 'weight'
  | 'measurement'
  | 'workout'
  | 'exercise'
  | 'habit'
  | 'water'
  | 'custom';

// Workout Record
export interface WorkoutRecord {
  id: string;
  date: string;
  duration: number; // in minutes
  location: WorkoutLocation;
  routineDayId?: string;
  exercises: WorkoutExerciseRecord[];
  notes: string;
  completed: boolean;
}

// Workout Exercise Record
export interface WorkoutExerciseRecord {
  exerciseId: string;
  exerciseName: string;
  sets: WorkoutSetRecord[];
  totalVolume: number;
}

// Workout Set Record
export interface WorkoutSetRecord {
  reps: number;
  weight: number;
  completed: boolean;
  restTime?: number;
}

// Statistics Period
export type StatsPeriod = 'week' | 'month' | '3months' | '6months' | 'year' | 'all_time';

// Statistics Location Filter
export type StatsLocation = 'all' | 'gym' | 'home' | 'outdoor';

// Statistics Sub-tab
export type StatsSubTab = 
  | 'summary'
  | 'volume'
  | 'exercises'
  | 'frequency'
  | 'streaks'
  | 'records'
  | 'strength'
  | 'balance'
  | 'quality'
  | 'comparison'
  | 'insights';

// Widget type for statistics
export interface StatWidget {
  id: string;
  type: StatsSubTab;
  title: string;
  visible: boolean;
  order: number;
}

// Water Tracker
export interface WaterEntry {
  id: string;
  date: string;
  amount: number; // in ml
  time: string;
}

// Reminder
export interface Reminder {
  id: string;
  title: string;
  time: string;
  days: number[]; // 0-6, days of week
  enabled: boolean;
  type: 'water' | 'workout' | 'habit' | 'custom';
}

// Finance Entry
export interface FinanceEntry {
  id: string;
  date: string;
  amount: number;
  category: 'subscription' | 'equipment' | 'supplements' | 'gym_membership' | 'other';
  description: string;
}

// Language
export type Language = 'en' | 'uk';

// Currency
export type Currency = 'USD' | 'EUR' | 'UAH';

// Navigation Item
export interface NavItem {
  id: Tab;
  label: string;
  icon: string;
  enabled: boolean;
}
