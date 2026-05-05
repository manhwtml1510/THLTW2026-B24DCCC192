import React, { useState } from 'react';
import { Tabs } from 'antd';
import Dashboard from './tabs/Dashboard';
import KanbanBoard from './tabs/KanbanBoard';
import TaskList from './tabs/TaskList';

const { TabPane } = Tabs;

const TaskManager: React.FC = () => {
  const [reload, setReload] = useState(false);

  const refresh = () => setReload(!reload);

  return (
    <Tabs defaultActiveKey="1">
      <TabPane tab="Dashboard" key="1">
        <Dashboard reload={reload} />
      </TabPane>

      <TabPane tab="Kanban Board" key="2">
        <KanbanBoard reload={reload} onChange={refresh} />
      </TabPane>

      <TabPane tab="Task List" key="3">
        <TaskList reload={reload} onChange={refresh} />
      </TabPane>
    </Tabs>
  );
};

export default TaskManager;