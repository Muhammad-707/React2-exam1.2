import { create } from "zustand";

export interface ZustandUser {
    id: number,
    age: number,
    job: string
}

interface ZustandState {
    data: ZustandUser[]
    addZustand: (item: ZustandUser) => void;
    deleteZustand: (id: number) => void;
    updateZustand: (item: ZustandUser) => void;
}

export const useZustandStore = create<ZustandState>((set) => ({
    data: [
        { id: 1, age: 68, job: "Business" },
        { id: 2, age: 57, job: "Boxer" },
        { id: 3, age: 55, job: "Business" },
        { id: 4, age: 60, job: "IT" },
        { id: 5, age: 40, job: "Footballer" }
    ],

    addZustand: (item) => set((state) => ({ data: [...state.data, item] })),
    deleteZustand: (id) => set((state) => ({ data: state.data.filter(e => e.id != id) })),
    updateZustand: (item) => set((state) => ({ data: state.data.map(e => e.id == item.id ? item : e) }))
}))