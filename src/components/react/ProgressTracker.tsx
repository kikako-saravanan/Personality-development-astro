/**
 * ProgressTracker Component (React Island) 🏝️
 * 
 * Tracks user's reading progress through the program.
 * Uses localStorage to persist data across sessions.
 * 
 * Features:
 * - Visual progress bar
 * - Track completed books
 * - Calculate days into journey
 * - Motivational messages
 */

import { useState, useEffect } from 'react';

interface ProgressTrackerProps {
  totalBooks: number;
  totalDays?: number;
}

export default function ProgressTracker({ totalBooks, totalDays = 365 }: ProgressTrackerProps) {
  const [completedBooks, setCompletedBooks] = useState(0);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [daysIntoJourney, setDaysIntoJourney] = useState(0);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('phoenixProgress');
    if (saved) {
      const data = JSON.parse(saved);
      setCompletedBooks(data.completedBooks || 0);
      setStartDate(data.startDate || null);
    }
  }, []);

  // Calculate days into journey
  useEffect(() => {
    if (startDate) {
      const start = new Date(startDate);
      const today = new Date();
      const days = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      setDaysIntoJourney(Math.max(0, days));
    }
  }, [startDate]);

  // Save progress to localStorage
  const saveProgress = (books: number, date: string | null) => {
    localStorage.setItem('phoenixProgress', JSON.stringify({
      completedBooks: books,
      startDate: date
    }));
  };

  // Start the journey
  const handleStart = () => {
    const today = new Date().toISOString();
    setStartDate(today);
    saveProgress(0, today);
  };

  // Mark a book as complete
  const handleComplete = () => {
    const newCount = completedBooks + 1;
    setCompletedBooks(newCount);
    saveProgress(newCount, startDate);
  };

  // Reset progress
  const handleReset = () => {
    setCompletedBooks(0);
    setStartDate(null);
    localStorage.removeItem('phoenixProgress');
  };

  const progress = (completedBooks / totalBooks) * 100;

  return (
    <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-6 text-white shadow-xl">
      <h3 className="text-2xl font-bold mb-4">🔥 Your Transformation Progress</h3>

      {!startDate ? (
        <div className="text-center">
          <p className="mb-4 text-purple-100">Ready to begin your journey?</p>
          <button
            onClick={handleStart}
            className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
          >
            🚀 Start My Transformation
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Progress stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold">{completedBooks}</div>
              <div className="text-sm text-purple-200">Books Read</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{daysIntoJourney}</div>
              <div className="text-sm text-purple-200">Days In</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{Math.round(progress)}%</div>
              <div className="text-sm text-purple-200">Complete</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="bg-purple-800 rounded-full h-4 overflow-hidden">
            <div
              className="bg-white h-full transition-all duration-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleComplete}
              className="flex-1 bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
            >
              ✅ Book Complete
            </button>
            <button
              onClick={handleReset}
              className="bg-purple-800 px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm"
            >
              Reset
            </button>
          </div>

          {/* Motivational message */}
          <p className="text-sm text-purple-100 text-center italic">
            {progress < 25 && "Every journey begins with a single step. Keep going! 💪"}
            {progress >= 25 && progress < 50 && "You're building momentum! Keep reading! 📚"}
            {progress >= 50 && progress < 75 && "Halfway there! Your transformation is showing! 🌟"}
            {progress >= 75 && progress < 100 && "Almost complete! Finish strong! 🔥"}
            {progress >= 100 && "Congratulations! You've completed the journey! 🎉"}
          </p>
        </div>
      )}
    </div>
  );
}