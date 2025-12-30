import axios from "./axios";

export const getAllTasksRequest = () => axios.get("/tareas");

export const createTaskRequest = (task) => axios.post("/tareas", task);

export const deleteTaskRequest = (id) => axios.delete(`/tareas/${id}`);
export const getTaskRequest = (id) => axios.get(`/tareas/${id}`);

export const updateTaskRequest = (id, task) => axios.put(`/tareas/${id}`, task);