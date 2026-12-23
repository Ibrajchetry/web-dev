
// read and write in the file

const fs =require('fs');
const filePath="./tasks.json"

const loadtask= () =>{
  try {
   const dataBuffer = fs.readFileSync(filePath)
   //  DataBuffer- it is an object  but it's not a  regular string so we need to covert into string for further read
   
   const dataJSON= dataBuffer.toString(); 
   // it is a dataJSON not a regular JSON
   return JSON.parse(dataJSON);

  } catch (error) {
    return []
  }
}
const saveTask = (tasks) => {
  const dataJSON = JSON.stringify(tasks);
  fs.writeFileSync(filePath,dataJSON);
}
const addTask = (task)=>{
//  to add the task we need to load the existing task and loading will be happen thought the task dot JSON and in that array we can push it
  const tasks =loadtask();
  tasks.push({task});
  saveTask(tasks);
  console.log("Task added",task);

}

const listTask = () => {
  const tasks = loadtask();
  tasks.forEach((tasks,index) => console.log(`${index + 1} - ${tasks.task}`));
}

const removeTask = (index) => {
  const tasks = loadtask();
  tasks.splice(index, 1);
  saveTask(tasks);
};

 const command = process.argv[2];  // command                                                    
 const argument = process.argv[3]; //
 

if(command==="add"){
  addTask(argument);
}else if(command ==="list"){
  listTask();
}else if(command === "remove"){
  removeTask(parseInt(argument));
 }else{
  console.log("command not found");
}