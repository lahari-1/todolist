function addTask(){
    let taskInput = document.querySelector(".taskInput");//input field
    let task = taskInput.value.trim();//get the value and trim whitespace
    if(task===""){//if the input is empty
        return alert("please enter a task");//alert the user
    }
    let li=document.createElement("li");//create a new list item every time add is clicked
    li.textContent=task;//set the text content of the list item to the task
    li.onclick=function(){//when the list item is clicked}
        this.remove();//remove the clicked list item;
    }
    document.querySelector(".list").appendChild(li);//append the new list item to the ul with class list
    taskInput.value="";//clear the input field after adding the task
}