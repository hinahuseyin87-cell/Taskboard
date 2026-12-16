const taskInput = document.getElementById('taskInput');
const taskDescription = document.getElementById('taskDescription');
const taskStatus = document.getElementById('taskStatus');
const addTaskButton = document.getElementById('addTaskButton');
//function
addTaskButton.addEventListener('click', function() 
{
    const title =taskInput.value.trim();
    const description =taskDescription.value.trim();
    const status =taskStatus.value.trim();
    if (title === '') 
    {
        alert('Please enter a task.');
        return;
    }
    fetch('/api/tasks', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({ title, description, status })
    })    .then(res => res.json())
    .then(newTask => {
        createTaskCard(newTask);
     taskInput.value = '';
    taskDescription.value = '';
});
});
                          ///////
function createTaskCard(task){
//create task card
    const card = document.createElement('div');
    card.className = 'task-card';
    const cardTitle = document.createElement('h3');
    cardTitle.textContent = task.title;
    const cardDescription = document.createElement('p');
    cardDescription.textContent = task.description;
    card.appendChild(cardTitle);
    card.appendChild(cardDescription);
    //create delete button
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    card.appendChild(deleteButton);
    deleteButton.addEventListener('click', function() 
{
    card.remove();
    fetch('/api/tasks/' + task.id, { method: 'DELETE' });
});
//add task to list 
    if (task.status === 'todo') 
    {
       const todoList = document.getElementById('todoList');
       todoList.appendChild(card);}
    else if (task.status === 'inprogress')
    {
        document.getElementById('inprogressList').appendChild(card);
    }
    else{
        document.getElementById('doneList').appendChild(card);
    }
}
fetch('/api/tasks')
    .then(res => res.json())
    .then(tasks => {
        tasks.forEach(task => {
            createTaskCard(task);
        });
    });
