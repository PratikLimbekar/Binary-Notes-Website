import { create } from "zustand";

const useViewNote = create((set) => ({
    viewnote: null,
    setViewNote: (id) => set(({ viewnote: id}))
}));

export default useViewNote;