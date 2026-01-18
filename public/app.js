const input=document.querySelector("#addTask");
const button=document.querySelector("#addButton");

function addTask(task){
    fetch("/addTask",{
        method:"POST",
        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify({  
            task:task
        })
    }).then(r=>r.text()).then(text=>console.log(text))
    getTasks()
}

function getTasks(){
    fetch("/getTasks",{
        method:"GET"
    })
    .then(r=>r.json())
    .then(
        tasks=> {
            const template=document.querySelector("#todoTemplate")
            const list=document.querySelector(".todoList")
            if(list){
                list.innerHTML=""
            }
            for(let i=tasks.length-1;i>=0;i--){
                const element=tasks[i]
                const taskNode=template.content.cloneNode(true)
                const li=taskNode.querySelector("li")
                li.id=element.id
                taskNode.querySelector(".task").textContent=element.task;

                if (element.status === true) {
                    li.classList.add("completed");
                    li.querySelector(".complete").textContent = "Undo";
                }

                // console.log(element)
                list.appendChild(taskNode)
            };
        }
    )
}
getTasks()


function changeStatus(id,status){
    fetch("/changeStatus",{
        method:"POST",
        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify({
            id:id,
            status:status
        })
    }).then(response=>response.text()).then(text=>console.log("status changed"))
}


function dropTask(id){
    fetch("/dropTask",{
        method:"POST",
        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify({
            id:id
        })
    }).then(r=>r.text()).then(text=>{console.log(text)
        getTasks()
    })
 
}

button.addEventListener("click", function(){
    const text=input.value;
    addTask(text)
    input.value=""
})

input.addEventListener("keydown",function(e){
    if(e.key=="Enter"){
        const text=input.value;
        addTask(text)
    }
})


const list=document.querySelector(".todoList");

list.addEventListener("click",(e)=>{
    const button=e.target.closest("button")
    if(!button) return;
    // console.log("clicked")
    const li=e.target.closest("li")
    const task=li.querySelector(".task")
    
    if (button.classList.contains("complete")) {
        const isCompleted = li.classList.toggle("completed");

        button.textContent = isCompleted ? "Undo" : "Complete";

        // sync with server
        changeStatus(li.id, isCompleted);
    }
    else if(button.classList.contains("drop")){
        dropTask(li.id)
    }
})
