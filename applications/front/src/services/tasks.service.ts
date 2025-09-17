import type { Steps } from "types/steps";
import type { ITask } from "types/task";

async function createTask(step: Steps, task: Partial<ITask>) {
  const request = await fetch(`${import.meta.env.VITE_API_URL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task: { ...task, status: step } }),
  });
  if (request.status !== 201) throw new Error("Task not created");
  return request.json();
}

async function fetchTasks(step: Steps): Promise<ITask[]> {
  const request = await fetch(
    `${import.meta.env.VITE_API_URL}/by-status/${step}`,
    {
      method: "GET",
      headers: { Accept: "application/json" },
    }
  );
  return await request.json();
}

async function updateTasks(step: Steps, tasks: ITask[]) {
  const request = await fetch(
    `${import.meta.env.VITE_API_URL}/by-status-list/${step}`,
    {
      method: "PATCH",
      headers: {
        Accept: "application/json",
        "Content-type": "application/json",
      },
      body: JSON.stringify({ list: tasks }),
    }
  );

  if (request.status !== 200) throw new Error("Erro ao atualizar tasks");
  return await request.json();
}

export { fetchTasks, updateTasks, createTask };
