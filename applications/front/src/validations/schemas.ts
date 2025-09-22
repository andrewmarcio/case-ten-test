import zod from "zod";

const TaskStatus = ["created", "in_progress", "completed"] as const;

const CreateTaskSchema = zod.object({
  title: zod.string().min(2),
  description: zod.string().min(5),
  status: zod.enum(TaskStatus).optional(),
});

const UpdateTaskSchema = zod.object({
  id: zod.string(),
  title: zod.string().min(2),
  description: zod.string().min(5),
  status: zod.enum(TaskStatus),
  index: zod.number(),
});

type CreateTaskInput = zod.infer<typeof CreateTaskSchema>;
type UpdateTaskInput = zod.infer<typeof UpdateTaskSchema>;

export {
  CreateTaskSchema,
  UpdateTaskSchema,
  type CreateTaskInput,
  type UpdateTaskInput,
};
