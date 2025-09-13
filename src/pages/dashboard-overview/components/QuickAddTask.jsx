import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { useTasksContext } from '../../../contexts/TasksContext';

const QuickAddTask = () => {
  const navigate = useNavigate();
  const { addTask } = useTasksContext();
  const [isExpanded, setIsExpanded] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');

  const handleQuickAdd = () => {
    if (taskTitle?.trim()) {
      try {
        // Get today's date in local timezone (YYYY-MM-DD format)
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const todayString = `${year}-${month}-${day}`;
        
        // Create quick task with default values
        const newTask = {
          title: taskTitle.trim(),
          priority: 'High',
          category: 'Study',
          dueDate: todayString,
          dueTime: '23:59',
          description: '',
          subtasks: []
        };
        
        addTask(newTask);
        
        // Reset form
        setTaskTitle('');
        setIsExpanded(false);
      } catch (error) {
        console.error('Error adding quick task:', error);
      }
    }
  };

  const handleFullAdd = () => {
    navigate('/task-details?mode=create');
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && taskTitle?.trim()) {
      handleQuickAdd();
    }
    if (e?.key === 'Escape') {
      setIsExpanded(false);
      setTaskTitle('');
    }
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-foreground">Quick Actions</h2>
        <Icon name="Zap" size={20} className="text-primary" />
      </div>

      <div className="space-y-4">
        {/* Quick Add Task */}
        <div className="space-y-3">
          <Button
            variant={isExpanded ? "secondary" : "default"}
            fullWidth
            onClick={() => setIsExpanded(!isExpanded)}
            iconName="Plus"
            className="justify-start"
          >
            Quick Add Task
          </Button>

          {isExpanded && (
            <div className="space-y-3 p-4 bg-muted/30 rounded-lg border-2 border-dashed border-primary/30">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e?.target?.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="What needs to be done today?"
                  className="flex-1 px-3 py-2 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  autoFocus
                />
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleQuickAdd}
                  disabled={!taskTitle?.trim()}
                  iconName="Check"
                >
                  Add
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Press Enter to add or Escape to cancel
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickAddTask;