document.querySelector('#push').onclick = function(){

    if(document.querySelector('#newtask input').value.length == 0){
        alert("Please enter a task!!");
    }
    else{
        document.querySelector('#tasks').innerHTML += `
        <div class="task">
            <span class="taskname">
                ${document.querySelector('#newtask input').value}
            </span>

            <button class="delete">
                <span class="material-symbols-outlined">delete</span>
            </button>

        </div>
        `;

        document.querySelector('#newtask input').value = "";
        var current_tasks=document.querySelectorAll(".delete");
        for(var i=0;i<current_tasks.length;i++){
            current_tasks[i].onclick=function(){
                this.parentNode.remove();
            }
        }
        var tasks = document.querySelectorAll(".taskname");
        for (var i = 0; i < tasks.length; i++) {
            tasks[i].onclick = function () {
                this.classList.toggle("completed");
            }
        }
    }
}
