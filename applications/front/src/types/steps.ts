import type { ITask } from "./task";
import type { ColorVariants } from "./variants";

type Steps = 
| 'created'
| 'active'
| 'finished';

type StepsColumnsProps = {
  variant: ColorVariants;
  key: string;
  title: string;
  list: ITask[];
};

export {
    type Steps,
    type StepsColumnsProps
}