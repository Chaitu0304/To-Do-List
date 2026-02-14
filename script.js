const button = document.getElementById('add-btn');
const display = document.getElementById('list-tasks');
const input = document.getElementById('input');
function appendTask(){
    if(input.value == ""){
        alert('Enter any task');
    }else{
        const li = document.createElement('li');
        li.innerHTML = input.value;
        display.appendChild(li);

        const span = document.createElement('span');
        span.innerHTML = '\u00d7';
        li.appendChild(span);
        span.addEventListener('click',()=>{
        })
    }
    input.value = "";
    saveData();
} 

document.addEventListener('keydown',(e)=>{
    if(e.key === "Enter"){
        appendTask();
    }
});

display.addEventListener('click',(e)=>{
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked');
        saveData();
    }else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
        saveData();
    }
});

function saveData(){
    localStorage.setItem('data',display.innerHTML);
}
function showDAta(){
    display.innerHTML = localStorage.getItem('data');
}
showDAta();
