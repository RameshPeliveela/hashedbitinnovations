import { useRef } from "react"

function AddTodo({handleOnAdd}){
    let todoNameElement = useRef();
    let dateElement = useRef();
    function handleOnClick(){
        let todoName = todoNameElement.current.value;
        let date = dateElement.current.value;
        handleOnAdd(todoName, date)
        todoNameElement.current.value = "";
        dateElement.current.value = "";

    }
    return(
<div className="container text-center">
  <div className="row">
    <div className="col">
      <input type="text" ref={todoNameElement}/>
    </div>
    <div className="col">
      <input type="date" ref={dateElement}/>
    </div>
    <div className="col">
      <button className="btn btn-success" onClick={handleOnClick}>Add</button>
    </div>
  </div>
</div>
    )
}

export default AddTodo
