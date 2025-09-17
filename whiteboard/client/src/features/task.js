import {api} from "../api/http.js";

export async function seedTasks(){
  await api.createTask({title: "Design UI", status: "in_progress", tags:["ui"]});
  await api.createTask({title: "Write API docs", staus: "todo"});
  return api.listTasks();
}