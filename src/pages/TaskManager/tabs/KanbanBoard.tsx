import React, { useEffect, useState } from 'react';
import { Card, Col, Row } from 'antd';
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from 'react-beautiful-dnd';
import { getTasks, saveTasks } from '../utils/storage';
import { Task } from '../types';

interface Props {
  reload: boolean;
  onChange: () => void;
}

const columns = {
  todo: 'Cần làm',
  inprogress: 'Đang làm',
  done: 'Hoàn thành',
};

const KanbanBoard: React.FC<Props> = ({ reload, onChange }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTasks(getTasks());
  }, [reload]);

  const getColumnTasks = (status: string) =>
    tasks.filter((t) => t.status === status);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;

    const newTasks = tasks.map((task) =>
      task.id === draggableId
        ? { ...task, status: destination.droppableId as any }
        : task,
    );

    setTasks(newTasks);
    saveTasks(newTasks);
    onChange();
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Row gutter={16}>
        {Object.entries(columns).map(([key, title]) => (
          <Col span={8} key={key}>
            <Card title={title}>
              <Droppable droppableId={key}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{
                      minHeight: 400,
                      background: '#f5f5f5',
                      padding: 8,
                    }}
                  >
                    {getColumnTasks(key).map((task, index) => (
                      <Draggable
                        key={task.id}
                        draggableId={task.id}
                        index={index}
                      >
                        {(provided) => (
                          <Card
                            size="small"
                            style={{
                              marginBottom: 8,
                              cursor: 'grab',
                            }}
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            <b>{task.title}</b>
                            <div style={{ fontSize: 12 }}>
                              {task.deadline || 'No deadline'}
                            </div>
                          </Card>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </Card>
          </Col>
        ))}
      </Row>
    </DragDropContext>
  );
};

export default KanbanBoard;