import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Toaster, toast } from 'react-hot-toast';
import './App.css';

function App() {
  const [todos, setTodos] = useState([
    { id: '1', content: 'Learn React', completed: false },
    { id: '2', content: 'Build a todo app', completed: false },
    { id: '3', content: 'Add drag and drop', completed: false },
  ]);
  
  const [newTodo, setNewTodo] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      const newTodoItem = {
        id: Date.now().toString(),
        content: newTodo.trim(),
        completed: false,
      };
      setTodos([...todos, newTodoItem]);
      setNewTodo('');
    }
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const { source, destination } = result;
    
    if (source.droppableId === destination.droppableId) return;

    const newTodos = [...todos];
    const [movedTodo] = newTodos.splice(source.index, 1);
    
    if (destination.droppableId === 'completed') {
      movedTodo.completed = true;
      toast.success('Task completed! 🎉');
    } else if (destination.droppableId === 'active') {
      movedTodo.completed = false;
      toast.success('Task moved back to active!');
    }
    
    newTodos.splice(destination.index, 0, movedTodo);
    setTodos(newTodos);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
    toast.error('Task deleted!');
  };

  const activeTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);

  return (
    <div className="App">
      <Toaster position="top-center" />
      
      <h1>React Todo App</h1>
      
      <form onSubmit={addTodo} className="add-todo-form">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo..."
          className="todo-input"
        />
        <button type="submit" className="add-button">Add</button>
      </form>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="columns-container">
          <div className="column">
            <h2>Active Tasks</h2>
            <Droppable droppableId="active">
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`todo-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                >
                  {activeTodos.length === 0 ? (
                    <p className="empty-message">No active tasks</p>
                  ) : (
                    activeTodos.map((todo, index) => (
                      <Draggable key={todo.id} draggableId={todo.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`todo-item ${snapshot.isDragging ? 'dragging' : ''}`}
                          >
                            <span className="todo-content">{todo.content}</span>
                            <button
                              onClick={() => deleteTodo(todo.id)}
                              className="delete-button"
                            >
                              ×
                            </button>
                          </div>
                        )}
                      </Draggable>
                    ))
                  )}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>

          <div className="column">
            <h2>Completed Tasks</h2>
            <Droppable droppableId="completed">
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`todo-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                >
                  {completedTodos.length === 0 ? (
                    <p className="empty-message">No completed tasks</p>
                  ) : (
                    completedTodos.map((todo, index) => (
                      <Draggable key={todo.id} draggableId={todo.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`todo-item completed ${snapshot.isDragging ? 'dragging' : ''}`}
                          >
                            <span className="todo-content">{todo.content}</span>
                            <button
                              onClick={() => deleteTodo(todo.id)}
                              className="delete-button"
                            >
                              ×
                            </button>
                          </div>
                        )}
                      </Draggable>
                    ))
                  )}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        </div>
      </DragDropContext>
    </div>
  );
}

export default App;