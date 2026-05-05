import { useState } from "react";
import plus from "../src/components/img/plus.png";
import removeIcon from "../src/components/img/X.png";

function App() {
  const [todo, setTodo] = useState("");
  const [list, setList] = useState([]);

  const addTodo = () => {
    if (todo.trim() === "") return;
    setList([...list, { text: todo, done: false }]);
    setTodo("");
  };

  const toggleTodo = (index) => {
    const newList = [...list];
    newList[index].done = !newList[index].done;
    setList(newList);
  };

  const deleteTodo = (index) => {
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
  };

  return (
    <div className="container">
      <h1>TO-DO LIST</h1>

      
      <div className="input_box">
        <input
          type="text"
          placeholder="오늘 할 일을 입력해주세요!"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <img src={plus} alt="add" onClick={addTodo} />
      </div>

     
      <div className="list_box">
        {list.map((item, index) => (
          <div className="todo-item" key={index}>
            <div className="left">
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => toggleTodo(index)}
              />
              <span className={item.done ? "done" : ""}>
                {item.text}
              </span>
            </div>

            <img
              src={removeIcon}
              alt="delete"
              onClick={() => deleteTodo(index)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;