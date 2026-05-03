import { Component } from "react";
import { Wrapper, Card, Header, Title, Counter, InputRow, TaskInput,AddButton,List,Item,ItemNum,ItemText,DeleteButton,Empty,
} from "./TaskList.styled";

class TaskList extends Component {
  state = {
    tasks: [
      { id: 1, text: "Кушат" },
      { id: 2, text: "Спат" },
      { id: 3, text: "Кушат" },
      { id: 4, text: "Спат" },
    ],
  };
  nextId = 5;
  inputRef = { current: null };

  handleAdd = () => {
    const input = this.inputRef.current;

    const newTask = {
      id: this.nextId++,
      text: input.value,
    };
    this.setState((prevState) => ({
      tasks: [...prevState.tasks, newTask],
    }));
    input.value = "";
  };

  handleDelete = (id) => {
    this.setState((prevState) => ({
      tasks: prevState.tasks.filter((task) => task.id !== id),
    }));
  };

  handleKeyDown = (e) => {
    if (e.key === "Enter") {
      this.handleAdd();
    }
  };

  render() {
    const { tasks } = this.state;

    return (
      <Wrapper>
        <Card>
          <Header>
            <Title>Список завдань</Title>
            <Counter>{tasks.length}</Counter>
          </Header>
          <InputRow>
            <TaskInput
              ref={(el) => (this.inputRef.current = el)}
              placeholder="Нове завдання…"
              onKeyDown={this.handleKeyDown}
            />
            <AddButton onClick={this.handleAdd}>+ Додати</AddButton>
          </InputRow>
          <List>
            {tasks.length === 0 && <Empty>Завдань немає</Empty>}
            {tasks.map((task, index) => (
              <Item key={task.id}>
                <ItemNum>{String(index + 1).padStart(2, "0")}</ItemNum>
                <ItemText>{task.text}</ItemText>
                <DeleteButton onClick={() => this.handleDelete(task.id)}>
                  Видалити
                </DeleteButton>
              </Item>
            ))}
          </List>
        </Card>
      </Wrapper>
    );
  }
}

export default TaskList;
