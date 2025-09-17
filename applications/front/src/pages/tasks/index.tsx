import type { StepsColumnsProps } from "types/steps";
import { useDragAndDrop } from "@hooks/use-drag-and-drop";
import {
  Badge,
  Button,
  Input,
  Page,
  SearchContainer,
  StepColumn,
  Todo,
} from "@components";
import { CheckList, Search } from "@components/icons";
import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";
import type { ITask } from "types/task";
import { TaskModal } from "@components/task-modal";
import { useTasksPageController } from "./controller";
import {
  useCreateTasksController,
  useUpdateTasksController,
} from "@components/task-modal/controller";

const TasksPage = () => {
  const { state, onDragEnd, handleSearch } = useDragAndDrop();

  const {
    selectedStep,
    selectedTaskId,
    updateModalRef,
    createModalRef,
    handleOpenCreate,
    handleOpenDetails,
  } = useTasksPageController();

  const steps: StepsColumnsProps[] = [
    {
      key: "created",
      title: "To do",
      variant: "base",
      list: state.created,
    },
    {
      key: "active",
      title: "In Progress",
      variant: "info",
      list: state.active,
    },
    {
      key: "finished",
      title: "Finished",
      variant: "success",
      list: state.finished,
    },
  ];

  return (
    <Page.Container className="flex-col bg-[#ffffff] md:px-20!">
      <nav className="flex items-center justify-center md:justify-start h-[5rem] px-4! mb-4!">
        <img
          width={330}
          height={120}
          className="w-[10rem] h-[3.5rem]  md:w-[12.5rem] md:h-[3.5rem]"
          src="https://ten.com.br/hs-fs/hubfs/Logo-horizontal-sem-espa%C3%A7o.png?width=330&height=120&name=Logo-horizontal-sem-espa%C3%A7o.png"
          aria-label="Logo"
        />
      </nav>
      <SearchContainer>
        <Input
          className="md:max-w-[25rem]"
          icon={<Search className="w-5 h-5" />}
          onChange={handleSearch}
        />
      </SearchContainer>
      <Page.Content className="flex flex-1 h-100! pt-2!">
        <div className="flex flex-1 gap-4 min-w-full min-h-full! overflow-x-auto pb-4! px-4!">
          <DragDropContext onDragEnd={onDragEnd(state)}>
            {steps.map((step) => (
              <Droppable droppableId={step.key} key={step.key}>
                {(provided) => (
                  <div className="flex">
                    <StepColumn.Container variant={step.variant}>
                      <StepColumn.Header>
                        <div className="flex flex-row gap-2 w-full">
                          <Badge>{step.list.length}</Badge>
                          <h5>{step.title}</h5>
                        </div>
                      </StepColumn.Header>
                      <StepColumn.Content ref={provided.innerRef}>
                        {step.list.map((tasks: ITask, index) => (
                          <Draggable
                            key={tasks.id}
                            draggableId={tasks.id}
                            index={index}
                          >
                            {(provided) => (
                              <Todo.Container
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                style={provided.draggableProps.style}
                                isLoading={tasks.loading}
                                onClick={handleOpenDetails(tasks.id, step.key)}
                              >
                                <Todo.Title text={tasks.title} />
                                <CheckList className="w-[1.25rem]" />
                              </Todo.Container>
                            )}
                          </Draggable>
                        ))}
                      </StepColumn.Content>
                      <div className="flex p-2! w-full">
                        <Button
                          className="border-dashed"
                          color={step.variant}
                          onClick={handleOpenCreate(step.key)}
                        >
                          <span>+</span>
                          <span>Add new task</span>
                        </Button>
                      </div>
                    </StepColumn.Container>
                  </div>
                )}
              </Droppable>
            ))}
          </DragDropContext>
        </div>
      </Page.Content>
      <TaskModal.Create
        ref={createModalRef}
        title="Create a new task"
        controller={useCreateTasksController}
      />
      <TaskModal.Update
        taskId={selectedTaskId}
        selectedStep={selectedStep}
        ref={updateModalRef}
        title="Task detail"
        controller={useUpdateTasksController}
      />
    </Page.Container>
  );
};

export { TasksPage };
