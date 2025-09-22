import zod from "zod";

const TaskStatus = ["created", "in_progress", "completed"] as const;

const CreateTaskSchema = zod.object({
  title: zod.string()
    .min(2, "Title must be at least 2 characters long")
    .max(100, "Title must be less than 100 characters"),
  description: zod.string()
    .min(5, "Description must be at least 5 characters long")
    .max(500, "Description must be less than 500 characters"),
  status: zod.enum(TaskStatus).optional(),
});

const UpdateTaskSchema = zod.object({
  id: zod.string(),
  title: zod.string()
    .min(2, "Title must be at least 2 characters long")
    .max(100, "Title must be less than 100 characters"),
  description: zod.string()
    .min(5, "Description must be at least 5 characters long")
    .max(500, "Description must be less than 500 characters"),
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
