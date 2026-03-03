import React, { useState } from 'react';
import { Button, Input, Card, message, List, Tag } from 'antd';

interface HistoryItem {
  guess: number;
  result: string;
}

const GuessNumber: React.FC = () => {
  const [randomNumber, setRandomNumber] = useState<number>(
    Math.floor(Math.random() * 100) + 1
  );
  const [guess, setGuess] = useState<string>('');
  const [attempts, setAttempts] = useState<number>(10);
  const [result, setResult] = useState<string>('');
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const handleGuess = () => {
    if (!guess) {
      message.warning('Chưa nhập số kìa :))');
      return;
    }

    const guessNumber = parseInt(guess);

    if (guessNumber < 1 || guessNumber > 100) {
      message.error('Vui lòng nhập số từ 1 đến 100');
      return;
    }

    if (gameOver) return;

    let currentResult = '';

    if (guessNumber === randomNumber) {
      currentResult = 'Đúng';
      setResult('Chúc mừng! Bạn đã đoán đúng!');
      setGameOver(true);
    } else if (guessNumber < randomNumber) {
      currentResult = 'Thấp';
      setResult('Bạn đoán quá thấp!');
    } else {
      currentResult = 'Cao';
      setResult('Bạn đoán quá cao!');
    }

    setHistory([...history, { guess: guessNumber, result: currentResult }]);

    setAttempts(attempts - 1);

    if (attempts - 1 === 0 && guessNumber !== randomNumber) {
      setResult(`Bạn đã hết lượt! Số đúng là ${randomNumber}`);
      setGameOver(true);
    }

    setGuess('');
  };

  const handleReset = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setAttempts(10);
    setResult('');
    setGuess('');
    setGameOver(false);
    setHistory([]);
  };

  return (
    <Card title="Game Đoán Số từ 1 - 100" style={{ maxWidth: 600, margin: '0 auto' }}>
      <p>Bạn có <b>{attempts}</b> lượt đoán.</p>

      <Input
        type="number"
        placeholder="Nhập số đê bạn:))"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        disabled={gameOver}
      />

      <div style={{ marginTop: 16 }}>
        <Button type="primary" onClick={handleGuess} disabled={gameOver}>
          Đoán
        </Button>

        <Button style={{ marginLeft: 10 }} onClick={handleReset}>
          Chơi lại
        </Button>
      </div>

      <div style={{ marginTop: 20 }}>
        <h3>{result}</h3>
      </div>

      <div style={{ marginTop: 30 }}>
        <h3>Lịch sử đoán</h3>
        <List
          bordered
          dataSource={history}
          locale={{ emptyText: 'Chưa có lượt đoán nào' }}
          renderItem={(item, index) => (
            <List.Item>
              Lượt {index + 1}: Bạn đoán{' '}
              <Tag color="blue">{item.guess}</Tag> -{' '}
              <Tag
                color={
                  item.result.includes('Đúng')
                    ? 'green'
                    : item.result.includes('Thấp')
                    ? 'orange'
                    : 'red'
                }
              >
                {item.result}
              </Tag>
            </List.Item>
          )}
        />
      </div>
    </Card>
  );
};

export default GuessNumber;