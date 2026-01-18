const fs= require("fs")
const path = require("path")
const { json } = require("stream/consumers")

express= require("express")

let app=express()

app.use(express.json())

app.get("/",function(req,res){
    res.sendFile(path.join(__dirname,"public","index.html"))
})
app.get("/style.css",function(req,res){
    res.sendFile(path.join(__dirname,"public","style.css"))
})
app.get("/app.js",function(req,res){
    res.sendFile(path.join(__dirname,"public","app.js"))
})
app.get("/favicon.ico",function(req,res){
    console.log("requested")
    res.sendFile(path.join(__dirname,"public","favicon.ico"))
})

// app.use(express.static(path.join(__dirname, "public")));



app.post("/addTask",function(req,res){
    const task=req.body;
    const taskPath=path.join(__dirname,"tasks.json")
    const taskFile=fs.readFileSync(taskPath,"utf-8")
    const data=JSON.parse(taskFile)
    const newTask={
        id:Date.now(),
        task:task.task,
        status:false
    }
    if(newTask.task)
     data.push(newTask)
    const updatedJson = JSON.stringify(data, null, 2);
    fs.writeFileSync(taskPath,updatedJson)

    res.send("Done")

})

app.get("/getTasks",function(req,res){
  try {
        const taskPath=path.join(__dirname,"tasks.json")
        const data = fs.readFileSync(taskPath, "utf-8");
        const dataJson = JSON.parse(data);
        res.json(dataJson);
    } catch (err) {
        res.status(500).json({ error: "Failed to read tasks" });
    }

})


app.post("/changeStatus",function(req,res){
    // console.log("got the request for the status")
    try{
    const data=req.body;
    const id=data.id;
    const status=data.status;
    const taskPath=path.join(__dirname,"tasks.json")
    const tasksRaw=fs.readFileSync(taskPath,"utf-8");
    const tasksArray=JSON.parse(tasksRaw);
    let found=false;
    tasksArray.forEach(task => {
        if(task.id==id){
            task.status=status;
            found=true;
        }
    });
    fs.writeFileSync(taskPath,JSON.stringify(tasksArray,null,2));
    if(found){
        res.send("Changed Successfully")
        // console.log("changged ")
    }
    else{
        res.send("item not found")
        // console.log("not found")
    }}
    catch(err){
        console.log(err)
    }
})

app.post("/dropTask",function(req,res){
    // console.log("got the request for the drop ")
    const taskPath=path.join(__dirname,"tasks.json")
    const id=req.body.id;
    // console.log(req.body)
    const newTasks=[];
    const tasksRaw=fs.readFileSync(taskPath,"utf-8");
    const tasks=JSON.parse(tasksRaw)
    // console.log(id+" requested")
    tasks.forEach(task=>{
        // console.log(task.id)
        if(task.id!=id){
            newTasks.push(task);
        }
    })
    fs.writeFileSync(taskPath,JSON.stringify(newTasks,null,2))

    res.send("dropped")

    
    
})
app.listen(3000)

