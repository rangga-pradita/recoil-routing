import { atom } from "recoil";

export const todoAtom = atom({
    key: "todoAtom",
    default:{
        list:[
            {id: 1, title: "Belajar React", user: "Ardha"},
            {id: 2, title: "Belajar Recoil", user: "Riffi"},
            {id: 3, title: "Belajar Routing", user: "Ana"}
        ],
        selectedUser:"All"
    }
});