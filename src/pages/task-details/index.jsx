import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useTasksContext } from '../../contexts/TasksContext';
import { useTreeProgressContext } from '../../contexts/TreeProgressContext';
import Header from '../../components/ui/Header';
import MobileBottomNav from '../../components/ui/MobileBottomNav';
import TaskHeader from './components/TaskHeader';
import SubtaskManager from './components/SubtaskManager';
import PomodoroTimer from './components/PomodoroTimer';
import TaskActions from './components/TaskActions';

const TaskDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { tasks, updateTask, deleteTask, addTask, toggleSubtaskCompletion, toggleTaskCompletion, hasLoaded } = useTasksContext();
  
  // Use the useTreeProgress hook for gamification
  const {
    completeTask: treeCompleteTask,
    uncompleteTask: treeUncompleteTask
  } = useTreeProgressContext();
  
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get task ID from URL params
  const taskId = searchParams.get('id');

  useEffect(() => {
    if (!hasLoaded) return; // Wait for tasks to load

    if (taskId) {
      // Try both string and parseInt comparison since IDs might be strings
      const foundTask = tasks.find(t => t.id === taskId || t.id === parseInt(taskId));
      if (foundTask) {
        setTask(foundTask);
      } else {
        setTask(null); // Task not found
      }
    } else {
      setTask(null); // No task ID provided
    }
    setLoading(false);
  }, [taskId, tasks, hasLoaded]);

  // Sync task state when tasks context updates (e.g., after subtask toggle)
  useEffect(() => {
    if (task && tasks.length > 0) {
      const updatedTask = tasks.find(t => t.id === task.id);
      if (updatedTask) {
        setTask(updatedTask);
      }
    }
  }, [tasks, task]);

  const calculateTaskProgress = (subtasks) => {
    if (!subtasks || subtasks?.length === 0) return 0;
    const completedCount = subtasks?.filter(subtask => subtask?.completed)?.length;
    return (completedCount / subtasks?.length) * 100;
  };

  const handleTaskUpdate = (updatedTask) => {
    setTask(updatedTask);
    updateTask(updatedTask); // Update in context and localStorage
  };

  const handleSubtasksUpdate = (updatedSubtasks) => {
    const updatedTask = { ...task, subtasks: updatedSubtasks };
    setTask(updatedTask);
    updateTask(updatedTask); // Update in context and localStorage
  };

  const handleSubtaskToggle = (subtaskId) => {
    // Use the same logic as all-tasks page
    toggleSubtaskCompletion(task.id, subtaskId);
    // The task state will be updated via useEffect when tasks change
  };

  // Enhanced task completion handler that also updates tree progress (same as all-tasks)
  const handleTaskToggle = (taskId) => {
    const taskToToggle = tasks.find(t => t.id === taskId);
    if (!taskToToggle) return;

    // Determine new completion state (opposite of current)
    const newCompleted = !taskToToggle.completed;

    // Update task completion status first
    toggleTaskCompletion(taskId);

    // Update tree progress based on new state
    if (newCompleted) {
      // Task is being completed
      treeCompleteTask(taskId, taskToToggle.subtasks?.length > 0, taskToToggle.subtasks?.length || 0);
    } else {
      // Task is being uncompleted
      treeUncompleteTask(taskId, taskToToggle.subtasks?.length > 0, taskToToggle.subtasks?.length || 0);
    }
  };

  const handleTaskDelete = (taskId) => {
    deleteTask(taskId); // Delete from context and localStorage
    navigate('/all-tasks');
  };

  const handleBack = () => {
    // Navigate back to previous page or default to all tasks
    if (location?.state?.from) {
      navigate(location?.state?.from);
    } else {
      navigate('/all-tasks');
    }
  };

  if (loading || !hasLoaded) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20 pb-24 md:pb-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          </div>
        </div>
        <MobileBottomNav />
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20 pb-24 md:pb-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-12">
              <h1 className="text-2xl font-bold text-foreground mb-4">Task Not Found</h1>
              <p className="text-muted-foreground mb-6">The requested task could not be found.</p>
              <button
                onClick={handleBack}
                className="text-primary hover:text-primary/80 font-medium"
              >
                ← Back to Tasks
              </button>
            </div>
          </div>
        </div>
        <MobileBottomNav />
      </div>
    );
  }

  const taskProgress = calculateTaskProgress(task?.subtasks);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-24 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <TaskHeader
                task={task}
                onTaskUpdate={handleTaskUpdate}
                onBack={handleBack}
              />

              <SubtaskManager
                subtasks={task?.subtasks || []}
                onSubtasksUpdate={handleSubtasksUpdate}
                onSubtaskToggle={handleSubtaskToggle}
                taskProgress={taskProgress}
              />

              <PomodoroTimer taskTitle={task?.title} />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <TaskActions
                task={task}
                onTaskUpdate={handleTaskUpdate}
                onTaskToggle={handleTaskToggle}
                onTaskDelete={handleTaskDelete}
                onTaskAdd={addTask}
              />
            </div>
          </div>
        </div>
      </main>
      <MobileBottomNav />
    </div>
  );
};

export default TaskDetails;