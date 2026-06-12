import { atom } from "jotai"

export interface JotaiUser {
    id: number,
    status: boolean,
    address: string
}

export const jotaiDataAtom = atom<JotaiUser[]>([
    { id: 1, status: false, address: "Dushanbe" },
    { id: 2, status: true, address: "Khujand" },
    { id: 3, status: false, address: "Kulob" },
    { id: 4, status: true, address: "Bokhtar" },
    {id:5, status: false, address: "Kurgan-Tube"}
]);

export const addJotaiAtom = atom(null, (get, set, item: JotaiUser) => {
    set(jotaiDataAtom, [...get(jotaiDataAtom), item]);
});

export const deleteJotaiAtom = atom(null, (get, set, id: number) => {
    set(jotaiDataAtom, get(jotaiDataAtom).filter(e => e.id != id));
});

export const updateJotaiAtom = atom(null, (get, set, item: JotaiUser) => {
    set(jotaiDataAtom, get(jotaiDataAtom).map(e => e.id == item.id ? item : e))
})
