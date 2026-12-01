const calcScreen = document.getElementById('calc-screen');

function appendCalc(value){
    calcScreen.value += value;
}

function clearCalc(){
    calcScreen.value = '';
}

function calculateResult(){
    try {
        calcScreen.value = eval(calcScreen.value);
    }catch (error){
        calcScreen.value = 'Error';
    }
}

const taskForm = document.getElementById('task-form');
const taskNameInput = document.getElementById('task-name');
const taskDateInput = document.getElementById('task-date');
const taskCategorySelect = document.getElementById('task-category');
const taskList = document.getElementById('task-list');
const progressText = document.getElementById('progress-text');

let tasks = JSON.parse(localStorage.getItem('calcuLust_tasks')) || [];

function saveAndRenderTasks(){
    localStorage.setItem('calcuLust_tasks', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks(){
    taskList.innerHTML = '';
    
    if (tasks.length === 0){
        taskList.innerHTML = '<p style="color: #64748b; font-size: 0.9rem; text-align: center; margin: 10px 0;">Belum ada tugas yang ditambahkan.</p>';
        progressText.textContent = '0%';
        return;
    }

    let completedCount = 0;

    tasks.forEach((task, index) => {
        if (task.completed){
            completedCount++;
        }

        const li = document.createElement('li');
        li.style.display = 'flex';
        li.style.justifyContent = 'space-between';
        li.style.alignItems = 'center';

        li.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <input type="checkbox" ${task.completed ? 'checked' : ''} onclick="toggleTask(${index})">
                <div>
                    <span style="font-weight: 500; text-decoration: ${task.completed ? 'line-through' : 'none'}; color: ${task.completed ? '#94a3b8' : '#1e293b'}">
                        ${task.name}
                    </span>
                    <div style="font-size: 0.8rem; color: #64748b;">
                        Deadline: ${task.date} | <span style="color: #0284c7; font-weight: 500;">${task.category}</span>
                    </div>
                </div>
            </div>
            <button onclick="deleteTask(${index})" style="background: #ef4444; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">Hapus</button>
        `;

        taskList.appendChild(li);
    });

    const progress = Math.round((completedCount / tasks.length) * 100);
    progressText.textContent = progress + '%';
}

taskForm.addEventListener('submit', function(e){
    e.preventDefault();

    const newTask = {
        name: taskNameInput.value,
        date: taskDateInput.value,
        category: taskCategorySelect.value,
        completed: false
    };

    tasks.push(newTask);
    taskForm.reset();
    saveAndRenderTasks();
});

window.toggleTask = function(index){
    tasks[index].completed = !tasks[index].completed;
    saveAndRenderTasks();
};

window.deleteTask = function(index){
    tasks.splice(index, 1);
    saveAndRenderTasks();
};

renderTasks();