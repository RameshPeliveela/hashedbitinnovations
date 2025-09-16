function TodoItems({todoItems, handleOnDelete}){
    return(
<>
{todoItems.map((item) => (
<div className="container text-center todocontainer" key={item.name}>
  <div className="row">
    <div className="col">
      {item.name}
    </div>
    <div className="col">
      {item.date}
    </div>
    <div className="col">
      <button className="btn btn-danger" onClick={()=>{handleOnDelete(item.name)}}>Delete</button>
    </div>
  </div>
</div>))}
        
</>
    )
}

export default TodoItems
