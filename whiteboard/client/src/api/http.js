const BASE = "http://localhost:3000/api";

async function http(path, opts = {}){
  const res = await fetch(`${BASE}${path}`, {
    headers: {"Content-Type":"application/json"},
    ...opts
  });
  if(!res.ok) throw new Error(await res.text());
  return res.status === 204 ? null : res.json();
}

export const api = {
  //tasks 
  listTasks: (q) => http(`/tasks${q? `?q=${encodeURIComponent(q)}`: ""}`),
  getTask : (id) => http(`/tasks/${id}`),
  createTask: (data) => http(`/tasks`, {method: "POST", body: JSON.stringify(data)}),
  updateTask: (id, data)=> http(`/tasks/${id}`,{method: "PUT", body: JSON.stringify(data)} ),
  deleteTask: (id)=> http(`/tasks/${id}`,{method: "DELETE"})
}