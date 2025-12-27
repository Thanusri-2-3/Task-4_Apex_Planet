// DARK MODE
function toggleDarkMode(){
  document.body.classList.toggle("dark");
}

// SECTION TOGGLE
function showTodo(){
  todoSection.classList.remove("hidden");
  notesSection.classList.add("hidden");
}

function showNotes(){
  notesSection.classList.remove("hidden");
  todoSection.classList.add("hidden");
}

// ---------- TO-DO ----------
let todos = JSON.parse(localStorage.getItem("todos")) || [];
const todoList = document.getElementById("todoList");

function renderTodos(){
  todoList.innerHTML="";
  todos.forEach((todo,index)=>{
    let li=document.createElement("li");
    li.className = todo.completed ? "completed" : "";
    li.innerHTML = `
      <span onclick="toggleComplete(${index})">${todo.text}</span>
      <div>
        <button onclick="editTodo(${index})">✏️</button>
        <button onclick="deleteTodo(${index})">❌</button>
      </div>`;
    todoList.appendChild(li);
  });
}

function addTodo(){
  let input=document.getElementById("todoInput");
  if(input.value.trim()==="") return;
  todos.push({text:input.value,completed:false});
  localStorage.setItem("todos",JSON.stringify(todos));
  input.value="";
  renderTodos();
}

function toggleComplete(index){
  todos[index].completed = !todos[index].completed;
  localStorage.setItem("todos",JSON.stringify(todos));
  renderTodos();
}

function editTodo(index){
  let newTask = prompt("Edit task:", todos[index].text);
  if(newTask){
    todos[index].text=newTask;
    localStorage.setItem("todos",JSON.stringify(todos));
    renderTodos();
  }
}

function deleteTodo(index){
  todos.splice(index,1);
  localStorage.setItem("todos",JSON.stringify(todos));
  renderTodos();
}

renderTodos();

// ---------- NOTES ----------
let notes = JSON.parse(localStorage.getItem("notes")) || [];
const notesContainer = document.getElementById("notesContainer");

function renderNotes(filtered=notes){
  notesContainer.innerHTML="";
  filtered.forEach((note,index)=>{
    let div=document.createElement("div");
    div.className="note";
    div.innerHTML=`
      <p>${note}</p>
      <button onclick="editNote(${index})">Edit</button>
      <button onclick="deleteNote(${index})">Delete</button>`;
    notesContainer.appendChild(div);
  });
}

function addNote(){
  let input=document.getElementById("noteInput");
  if(input.value.trim()==="") return;
  notes.push(input.value);
  localStorage.setItem("notes",JSON.stringify(notes));
  input.value="";
  renderNotes();
}

function editNote(index){
  let newNote = prompt("Edit note:", notes[index]);
  if(newNote){
    notes[index]=newNote;
    localStorage.setItem("notes",JSON.stringify(notes));
    renderNotes();
  }
}

function deleteNote(index){
  notes.splice(index,1);
  localStorage.setItem("notes",JSON.stringify(notes));
  renderNotes();
}

function searchNotes(){
  let query=document.getElementById("searchNote").value.toLowerCase();
  let filtered=notes.filter(n=>n.toLowerCase().includes(query));
  renderNotes(filtered);
}

renderNotes();
