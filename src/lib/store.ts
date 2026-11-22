import { create } from "zustand";

type State = {
  counter: number;
};

type Actions = {
  inc: () => void;
  dec: () => void;
};

export const useStore = create<State & Actions>((set) => ({
  counter: 0,
  inc: () =>
    set(({ counter }) => ({
      counter: counter < 100 ? counter + 1 : 100,
    })),
  dec: () => set(({ counter }) => ({ counter: counter > 0 ? counter - 1 : 0 })),
}));
