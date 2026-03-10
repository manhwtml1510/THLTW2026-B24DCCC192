import React, { useState } from "react";
import { Card, Button, Row, Col, List, Tag } from "antd";

type Choice = "Búa" | "Kéo" | "Bao";
interface GameHistory {
  player: Choice;
  computer: Choice;
  result: string;
}
const choices: Choice[] = ["Kéo", "Búa", "Bao"];
const KeoBuaBao: React.FC = () => {

  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<string>("");
  const [history, setHistory] = useState<GameHistory[]>([]);

  const getComputerChoice = (): Choice => {
    const index = Math.floor(Math.random() * 3);
    return choices[index];
  };

  const determineWinner = (player: Choice, computer: Choice) => {

    if (player === computer) return "Hòa";

    if (
      (player === "Búa" && computer === "Kéo") ||
      (player === "Kéo" && computer === "Bao") ||
      (player === "Bao" && computer === "Búa")
    ) {
      return "Thắng";
    }

    return "Thua";
  };

  const playGame = (choice: Choice) => {

    const computer = getComputerChoice();
    const gameResult = determineWinner(choice, computer);

    setPlayerChoice(choice);
    setComputerChoice(computer);
    setResult(gameResult);

    setHistory(prev => [
      {
        player: choice,
        computer,
        result: gameResult
      },
      ...prev
    ]);
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult("");
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>

      <Card title="Trò chơi Oẳn Tù Tì">

        <Row gutter={16} style={{ marginBottom: 20 }}>
          {choices.map(choice => (
            <Col key={choice}>
              <Button
                type="primary"
                onClick={() => playGame(choice)}
              >
                {choice}
              </Button>
            </Col>
          ))}
        </Row>

        {playerChoice && (
          <div style={{ marginBottom: 20 }}>
            <p><b>Bạn chọn:</b> {playerChoice}</p>
            <p><b>Máy chọn:</b> {computerChoice}</p>
            <p>
              <b>Kết quả:</b>{" "}
              <Tag
                color={
                  result === "Thắng"
                    ? "green"
                    : result === "Thua"
                    ? "red"
                    : "gold"
                }
              >
                {result}
              </Tag>
            </p>

            <Button onClick={resetGame}>
              Chơi lại
            </Button>
          </div>
        )}

      </Card>

      <Card title="Lịch sử chơi" style={{ marginTop: 20 }}>

        <List
          bordered
          dataSource={history}
          locale={{ emptyText: "Chưa chơi gì" }}
          renderItem={(item, index) => (
            <List.Item>
              Ván {history.length - index}: Bạn ra{" "}
              <Tag color="blue">{item.player}</Tag> -
              Máy ra <Tag color="purple">{item.computer}</Tag> - Kết quả:{" "}
              <Tag
                color={
                  item.result === "Thắng"
                    ? "green"
                    : item.result === "Thua"
                    ? "red"
                    : "gold"
                }
              >
                {item.result}
              </Tag>
            </List.Item>
          )}
        />

      </Card>

    </div>
  );
};

export default KeoBuaBao;