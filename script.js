// select dom element
const input = document.getElementById('todo-input')
const addbtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

const saved = localStorage.getItem('todos');
const todos = saved? JSON.parse(saved) : [];

function saveTodos(){
    //save tod0s to local storage
    localStorage.setItem('todos' , JSON.stringify(todos));

}

function createTodoNode(todo,index){
    const li = document.createElement('li');

    const checkBox = document.createElement('input');
    checkBox.type = 'checkbox';
    checkBox.checked  = !!todo.completed;
    checkBox.addEventListener("change" , () => {
        todo.completed = checkBox.checked;

        //todo: visualfeedback : strike through when comp0leted
        textSpan.style.textDecoration = todo.completed? 'line-through': "";
        saveTodos();    

    })

    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';
    if(todo.completed){
        textSpan.style.textDecoration = 'line-through';
    } 

        textSpan.addEventListener("dblclick" , ()=>{
            const newText = prompt("Edit todo",todo.text);
            if(newText !== null && newText.trim() !== ""){
                todo.text = newText.trim()
                textSpan.textContent = todo.text;
                saveTodos();
            }
        })

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click' , ()=>{
            todos.splice(index,1);
            render();
            saveTodos();
        })


        li.appendChild(checkBox);
        li.appendChild(textSpan);
        li.append(delBtn);
        return li
   

}

//render the wholw todo0 list 

function render(){
    list.innerHTML = '';

    todos.forEach((todo , index) => {
        const node = createTodoNode(todo,index);
        list.appendChild(node)
    });

}

function addTodo(){
    const text = input.value.trim();
    if(!text){
        return
    }

    todos.push({text,completed:false});
    input.value = '';
    render();
    saveTodos();
    
}

addbtn.addEventListener("click" ,addTodo);
input.addEventListener('keydown',(e) => {
    if(e.key == 'Enter'){
        addTodo();
    }
});
render();
