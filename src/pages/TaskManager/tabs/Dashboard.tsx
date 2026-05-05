import React, { useEffect, useState } from 'react';
import { Card, Row, Col } from 'antd';
import { getTasks } from '../utils/storage';
import { Task } from '../types';
import moment from 'moment';

interface Props {
  reload: boolean;
}

const Dashboard: React.FC<Props> = ({ reload }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTasks(getTasks());
  }, [reload]);

  const total = tasks.length;
  const done = tasks.filter((t) => t.status === 'done').length;
  const overdue = tasks.filter(
    (t) =>
      t.deadline &&
      moment(t.deadline).isBefore(moment()) &&
      t.status !== 'done',
  ).length;

  return (
    <Row gutter={16}>
      <Col span={8}>
        <Card title="Tổng Task">{total}</Card>
      </Col>

      <Col span={8}>
        <Card title="Hoàn thành">{done}</Card>
      </Col>

      <Col span={8}>
        <Card title="Quá hạn">{overdue}</Card>
      </Col>
    </Row>
  );
};

export default Dashboard;