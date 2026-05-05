import React, { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Space,
  Input,
  Select,
  Tag,
  Popconfirm,
} from 'antd';
import { getTasks, saveTasks, deleteTask } from '../utils/storage';
import { Task, TaskStatus, ColumnType } from '../types';
import TaskForm from './TaskForm';
import moment from 'moment';

const { Option } = Select;

interface Props {
  reload: boolean;
  onChange: () => void;
}

const TaskList: React.FC<Props> = ({ reload, onChange }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filtered, setFiltered] = useState<Task[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');

  const [visible, setVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    const data = getTasks();
    setTasks(data);
    setFiltered(data);
  }, [reload]);

  useEffect(() => {
    let data = [...tasks];

    if (search) {
      data = data.filter((t) =>
        t.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (statusFilter !== 'all') {
      data = data.filter((t) => t.status === statusFilter);
    }

    setFiltered(data);
  }, [search, statusFilter, tasks]);

  const handleSubmit = (task: Task) => {
    let newTasks;

    const exists = tasks.find((t) => t.id === task.id);

    if (exists) {
      newTasks = tasks.map((t) =>
        t.id === task.id ? task : t,
      );
    } else {
      newTasks = [...tasks, task];
    }

    saveTasks(newTasks);
    setVisible(false);
    setEditingTask(null);
    onChange();
  };

  const handleDelete = (id: string) => {
    deleteTask(id);
    onChange();
  };

  const statusMap: Record<ColumnType, string> = {
    todo: 'Cần làm',
    inprogress: 'Đang làm',
    done: 'Hoàn thành',
  };

  const columns = [
    {
      title: 'Tên',
      dataIndex: 'title',
    },
    {
      title: 'Deadline',
      dataIndex: 'deadline',
      sorter: (a: Task, b: Task) =>
        moment(a.deadline).unix() -
        moment(b.deadline).unix(),
      render: (d?: string) => d || '-',
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      render: (p: Task['priority']) => {
        const color =
          p === 'high' ? 'red' : p === 'medium' ? 'orange' : 'green';
        return <Tag color={color}>{p}</Tag>;
      },
    },
    {
      title: 'Status',
      dataIndex: 'status',
      render: (s: TaskStatus) => {
        return <Tag>{statusMap[s]}</Tag>;
      },
    },
    {
      title: 'Tags',
      dataIndex: 'tags',
      render: (tags?: string[]) =>
        tags?.map((t) => <Tag key={t}>{t}</Tag>),
    },
    {
      title: 'Action',
      render: (_: any, record: Task) => (
        <Space>
          <Button
            onClick={() => {
              setEditingTask(record);
              setVisible(true);
            }}
          >
            Sửa
          </Button>

          <Popconfirm
            title="Xoá?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger>Xoá</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Tìm task..."
          onSearch={setSearch}
          allowClear
        />

        <Select<TaskStatus | 'all'>
          value={statusFilter}
          onChange={setStatusFilter}
          style={{ width: 150 }}
        >
          <Option value="all">Tất cả</Option>
          <Option value="todo">Cần làm</Option>
          <Option value="inprogress">Đang làm</Option>
          <Option value="done">Hoàn thành</Option>
        </Select>

        <Button
          type="primary"
          onClick={() => {
            setEditingTask(null);
            setVisible(true);
          }}
        >
          + Thêm Task
        </Button>
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filtered}
      />

      <TaskForm
        visible={visible}
        onCancel={() => setVisible(false)}
        onSubmit={handleSubmit}
        editingTask={editingTask}
      />
    </>
  );
};

export default TaskList;