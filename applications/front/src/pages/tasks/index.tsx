import type { StepsColumnsProps } from "types/steps";
import { useDragAndDrop } from "@hooks/use-drag-and-drop";
import {
  Badge,
  Button,
  Input,
  Page,
  Search,
  SearchContainer,
  StepColumn,
  Todo,
} from "@components";
import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";
import type { ITask } from "types/task";

const TasksPage = () => {
  const { state, onDragEnd } = useDragAndDrop();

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
    <Page.Container className="flex-col bg-[#ecf0f1] md:px-20!">
      <nav className="h-[5rem] p-2"></nav>
      <SearchContainer>
        <Input
          className="md:max-w-[25rem]"
          Icon={<Search className="w-5 h-5" fill="#2c3e50" />}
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
                              >
                                <Todo.Title
                                  text={`${tasks.title} - ${tasks.id}`}
                                />
                              </Todo.Container>
                            )}
                          </Draggable>
                        ))}
                      </StepColumn.Content>
                      <div className="flex p-2! w-full">
                        <Button className="border-dashed" color={step.variant}>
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
    </Page.Container>
  );
};

export { TasksPage };
