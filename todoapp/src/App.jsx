import './App.css'
import Title from './components/Title'
import AddTodo from './components/AddTodo';
import TodoItems from './components/TodoItems';
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from 'react';
function App() {

  // let intialTodoItems = [
  //   {name: 'Buy Milk', date:'25-08-2024'},
  //   {name: 'Buy Curd', date:'25-08-2024'},
  // ]

  let [todoItems, setTodoItems] = useState([]);

  function handleOnDelete(itemName){
    let arr = todoItems.filter((item) => item.name!=itemName)
    setTodoItems(arr)
  }

  function handleOnAdd(todoName, date){
    let obj = {name: todoName, date:date}
    let newItems = [...todoItems, obj]
    
    setTodoItems(newItems)
  }
  return (
    <center>
      <Title></Title>
      <AddTodo handleOnAdd = {handleOnAdd}></AddTodo>
      <TodoItems todoItems = {todoItems} handleOnDelete = {handleOnDelete}></TodoItems>
    </center>
    
  )
}

export default App
