import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { WorkoutLocation, RoutineDay, RoutineExercise, MuscleGroup, Exercise } from '../../types';
import { exerciseDatabase, getExercisesByMuscleGroup } from '../../data/exerciseDatabase';
import { iconMap } from '../common/Icons';

const WorkoutPlanner: React.FC = () => {
  const { theme, routines, setRoutines, addRoutineDay, updateRoutineDay, deleteRoutineDay, getCurrentDayOfWeek } = useSettings();
  const [activeLocation, setActiveLocation] = useState<WorkoutLocation>('gym');
  const [activeDayIndex, setActiveDayIndex] = useState<number>(getCurrentDayOfWeek());
  const [showExerciseModal, setShowExerciseModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup | 'all'>('all');
  const [editingExerciseIndex, setEditingExerciseIndex] = useState<number | null>(null);

  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const locations: { id: WorkoutLocation; label: string }[] = [
    { id: 'gym', label: 'Gym' },
    { id: 'home', label: 'Home' },
    { id: 'outdoor', label: 'Outdoor' },
  ];

  const muscleGroups: { id: MuscleGroup | 'all'; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'chest', label: 'Chest' },
    { id: 'back', label: 'Back' },
    { id: 'shoulders', label: 'Shoulders' },
    { id: 'biceps', label: 'Biceps' },
    { id: 'triceps', label: 'Triceps' },
    { id: 'quadriceps', label: 'Quadriceps' },
    { id: 'hamstrings', label: 'Hamstrings' },
    { id: 'glutes', label: 'Glutes' },
    { id: 'calves', label: 'Calves' },
    { id: 'core', label: 'Core' },
  ];

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon size={20} /> : null;
  };

  // Get current routine day
  const currentRoutine = routines.find(r => r.dayOfWeek === activeDayIndex);

  // Filter exercises
  const filteredExercises = exerciseDatabase.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exercise.muscleGroup.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMuscle = selectedMuscle === 'all' || exercise.muscleGroup === selectedMuscle;
    const matchesLocation = activeLocation === 'any' || exercise.location === activeLocation || exercise.location === 'any';
    return matchesSearch && matchesMuscle && matchesLocation;
  });

  const handleAddDay = () => {
    const newDay: Omit<RoutineDay, 'id'> = {
      name: `Day ${routines.length + 1}`,
      dayOfWeek: routines.length,
      exercises: [],
      isRestDay: false,
    };
    addRoutineDay(newDay);
  };

  const handleAddExercise = (exercise: Exercise) => {
    const routineExercise: RoutineExercise = {
      exerciseId: exercise.id,
      sets: 3,
      reps: '8-12',
      weight: 0,
      restSeconds: 60,
      notes: '',
      completed: false,
    };

    if (currentRoutine) {
      updateRoutineDay(currentRoutine.id, {
        exercises: [...currentRoutine.exercises, routineExercise],
      });
    } else {
      addRoutineDay({
        name: daysOfWeek[activeDayIndex],
        dayOfWeek: activeDayIndex,
        exercises: [routineExercise],
        isRestDay: false,
      });
    }
    setShowExerciseModal(false);
  };

  const handleUpdateExercise = (index: number, updates: Partial<RoutineExercise>) => {
    if (!currentRoutine) return;
    const newExercises = [...currentRoutine.exercises];
    newExercises[index] = { ...newExercises[index], ...updates };
    updateRoutineDay(currentRoutine.id, { exercises: newExercises });
  };

  const handleDeleteExercise = (index: number) => {
    if (!currentRoutine) return;
    const newExercises = currentRoutine.exercises.filter((_, i) => i !== index);
    updateRoutineDay(currentRoutine.id, { exercises: newExercises });
  };

  const handleRenameDay = () => {
    if (!currentRoutine) return;
    const newName = prompt('Enter new name:', currentRoutine.name);
    if (newName) {
      updateRoutineDay(currentRoutine.id, { name: newName });
    }
  };

  const handleDeleteDay = () => {
    if (!currentRoutine) return;
    if (confirm('Delete this day?')) {
      deleteRoutineDay(currentRoutine.id);
    }
  };

  const getExerciseName = (exerciseId: string): string => {
    const exercise = exerciseDatabase.find(e => e.id === exerciseId);
    return exercise?.name || 'Unknown Exercise';
  };

  return (
    <div className="p-4 lg:p-6 pb-24 md:pb-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Workout Planner</h1>
        <p className="text-gray-400 mt-1">Plan your weekly training routine</p>
      </div>

      {/* Location Tabs */}
      <div className="bg-dark-800 rounded-xl p-1 flex">
        {locations.map((loc) => (
          <button
            key={loc.id}
            onClick={() => setActiveLocation(loc.id)}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeLocation === loc.id ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
            style={{
              backgroundColor: activeLocation === loc.id ? theme.primary : 'transparent',
            }}
          >
            {loc.label}
          </button>
        ))}
      </div>

      {/* Day Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {daysOfWeek.map((day, index) => {
          const isActive = activeDayIndex === index;
          const dayRoutine = routines.find(r => r.dayOfWeek === index);
          const hasExercises = dayRoutine && dayRoutine.exercises.length > 0;
          
          return (
            <button
              key={day}
              onClick={() => setActiveDayIndex(index)}
              className={`flex-shrink-0 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
              style={{
                backgroundColor: isActive ? theme.primary : hasExercises ? theme.primary + '40' : '#2f2e32',
              }}
            >
              <span className="block">{day.slice(0, 3)}</span>
              {hasExercises && (
                <span className="block text-xs opacity-70 mt-1">
                  {dayRoutine.exercises.length} ex
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Routine Day Management */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            {currentRoutine?.name || daysOfWeek[activeDayIndex]}
          </h2>
          <p className="text-gray-400 text-sm">
            {currentRoutine?.exercises.length || 0} exercises
          </p>
        </div>
        <div className="flex gap-2">
          {currentRoutine && (
            <>
              <button
                onClick={handleRenameDay}
                className="p-2 rounded-lg bg-dark-800 text-gray-400 hover:text-white"
              >
                {getIcon('edit')}
              </button>
              <button
                onClick={handleDeleteDay}
                className="p-2 rounded-lg bg-dark-800 text-gray-400 hover:text-red-500"
              >
                {getIcon('trash')}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Exercise List */}
      <div className="space-y-3">
        {currentRoutine && currentRoutine.exercises.length > 0 ? (
          currentRoutine.exercises.map((exercise, index) => (
            <div key={index} className="bg-dark-800 rounded-xl p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-white font-medium">{getExerciseName(exercise.exerciseId)}</h3>
                  <p className="text-gray-400 text-sm">Set {index + 1}</p>
                </div>
                <button
                  onClick={() => handleDeleteExercise(index)}
                  className="p-1 text-gray-400 hover:text-red-500"
                >
                  {getIcon('trash')}
                </button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div>
                  <label className="text-gray-400 text-xs block mb-1">Sets</label>
                  <input
                    type="number"
                    value={exercise.sets}
                    onChange={(e) => handleUpdateExercise(index, { sets: parseInt(e.target.value) || 0 })}
                    className="w-full bg-dark-900 text-white px-3 py-2 rounded-lg text-sm"
                    min="1"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-xs block mb-1">Reps</label>
                  <input
                    type="text"
                    value={exercise.reps}
                    onChange={(e) => handleUpdateExercise(index, { reps: e.target.value })}
                    className="w-full bg-dark-900 text-white px-3 py-2 rounded-lg text-sm"
                    placeholder="8-12"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-xs block mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    value={exercise.weight}
                    onChange={(e) => handleUpdateExercise(index, { weight: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-dark-900 text-white px-3 py-2 rounded-lg text-sm"
                    min="0"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-xs block mb-1">Rest (sec)</label>
                  <input
                    type="number"
                    value={exercise.restSeconds}
                    onChange={(e) => handleUpdateExercise(index, { restSeconds: parseInt(e.target.value) || 0 })}
                    className="w-full bg-dark-900 text-white px-3 py-2 rounded-lg text-sm"
                    min="0"
                  />
                </div>
              </div>

              <div className="mt-3">
                <label className="text-gray-400 text-xs block mb-1">Notes</label>
                <input
                  type="text"
                  value={exercise.notes}
                  onChange={(e) => handleUpdateExercise(index, { notes: e.target.value })}
                  className="w-full bg-dark-900 text-white px-3 py-2 rounded-lg text-sm"
                  placeholder="Add notes..."
                />
              </div>

              {/* Set completion toggles */}
              <div className="mt-3 flex gap-2">
                {Array.from({ length: exercise.sets }).map((_, setIndex) => (
                  <button
                    key={setIndex}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                      setIndex < (exercise as any).completedSets
                        ? 'bg-green-500 text-white'
                        : 'bg-dark-900 text-gray-400'
                    }`}
                    onClick={() => {
                      const completedSets = (exercise as any).completedSets || 0;
                      handleUpdateExercise(index, { 
                        completedSets: setIndex < completedSets ? setIndex : setIndex + 1 
                      } as any);
                    }}
                  >
                    Set {setIndex + 1}
                  </button>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="bg-dark-800 rounded-xl p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-700 flex items-center justify-center">
              <span className="text-gray-400">{getIcon('dumbbell')}</span>
            </div>
            <p className="text-gray-400">No exercises added yet</p>
            <p className="text-gray-500 text-sm mt-1">Add exercises to build your routine</p>
          </div>
        )}

        {/* Add Exercise Button */}
        <button
          onClick={() => setShowExerciseModal(true)}
          className="w-full py-4 rounded-xl border-2 border-dashed border-dark-600 text-gray-400 hover:text-white hover:border-gray-500 transition-colors flex items-center justify-center gap-2"
        >
          {getIcon('plus')}
          <span>Add Exercise</span>
        </button>
      </div>

      {/* Exercise Modal */}
      {showExerciseModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-end md:items-center justify-center">
          <div className="bg-dark-800 w-full md:w-[600px] max-h-[80vh] rounded-t-2xl md:rounded-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 border-b border-dark-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Add Exercise</h2>
                <button
                  onClick={() => setShowExerciseModal(false)}
                  className="p-2 text-gray-400 hover:text-white"
                >
                  {getIcon('x')}
                </button>
              </div>
              
              {/* Search */}
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {getIcon('search')}
                </span>
                <input
                  type="text"
                  placeholder="Search exercises..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-dark-900 text-white pl-10 pr-4 py-2 rounded-lg"
                />
              </div>

              {/* Muscle Group Filter */}
              <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
                {muscleGroups.map((muscle) => (
                  <button
                    key={muscle.id}
                    onClick={() => setSelectedMuscle(muscle.id)}
                    className={`flex-shrink-0 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                      selectedMuscle === muscle.id
                        ? 'text-white'
                        : 'text-gray-400 bg-dark-900'
                    }`}
                    style={{
                      backgroundColor: selectedMuscle === muscle.id ? theme.primary : undefined,
                    }}
                  >
                    {muscle.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Exercise List */}
            <div className="p-4 max-h-[50vh] overflow-y-auto space-y-2">
              {filteredExercises.slice(0, 20).map((exercise) => (
                <button
                  key={exercise.id}
                  onClick={() => handleAddExercise(exercise)}
                  className="w-full p-3 bg-dark-900 rounded-xl text-left hover:bg-dark-700 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">{exercise.name}</p>
                      <p className="text-gray-400 text-sm capitalize">{exercise.muscleGroup}</p>
                    </div>
                    <span className="text-gray-500 text-xs capitalize">{exercise.location}</span>
                  </div>
                </button>
              ))}
              {filteredExercises.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-400">No exercises found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutPlanner;
