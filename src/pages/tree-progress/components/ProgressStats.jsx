import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressStats = ({ stats }) => {
  // Calculate missed deadlines in last 5 days
  const getMissedDeadlinesInLast5Days = () => {
    if (!stats?.missedDeadlines || !Array.isArray(stats.missedDeadlines)) {
      return 0;
    }
    
    const fiveDaysAgo = new Date();
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
    
    return stats.missedDeadlines.filter(deadline => {
      const deadlineDate = new Date(deadline.date);
      return deadlineDate > fiveDaysAgo;
    }).length;
  };

  const recentMissedDeadlines = getMissedDeadlinesInLast5Days();

  const statCards = [
    {
      icon: 'Target',
      label: 'Tasks Completed',
      value: stats?.tasksCompleted,
      color: 'var(--color-success)',
      bgColor: 'bg-green-50'
    },
    {
      icon: 'Flame',
      label: 'Current Streak',
      value: `${stats?.currentStreak} days`,
      color: 'var(--color-warning)',
      bgColor: 'bg-orange-50'
    },
    {
      icon: 'Trophy',
      label: 'Best Streak',
      value: `${stats?.bestStreak} days`,
      color: 'var(--color-secondary)',
      bgColor: 'bg-blue-50'
    },
    {
      icon: 'Calendar',
      label: 'Days Active',
      value: stats?.daysActive,
      color: 'var(--color-primary)',
      bgColor: 'bg-green-50'
    },
    {
      icon: 'AlertTriangle',
      label: 'Missed Deadlines',
      value: `${recentMissedDeadlines}/5`,
      color: recentMissedDeadlines >= 5 ? 'var(--color-error)' : recentMissedDeadlines >= 3 ? 'var(--color-warning)' : 'var(--color-muted-foreground)',
      bgColor: recentMissedDeadlines >= 5 ? 'bg-red-50' : recentMissedDeadlines >= 3 ? 'bg-yellow-50' : 'bg-gray-50',
      subtitle: 'Last 5 days'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
      {statCards?.map((stat, index) => (
        <div key={index} className={`${stat?.bgColor} rounded-xl p-4 border border-border`}>
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <Icon name={stat?.icon} size={24} color={stat?.color} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-muted-foreground truncate">
                {stat?.label}
              </p>
              <p className="text-lg font-semibold text-foreground">
                {stat?.value}
              </p>
              {stat?.subtitle && (
                <p className="text-xs text-muted-foreground">
                  {stat?.subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProgressStats;