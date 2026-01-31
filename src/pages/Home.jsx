import { useRecoilState } from "recoil";
import { todoAtom } from "../recoil/todoAtom";
import { voteAtom } from "../recoil/voteAtom";
import { Link } from "react-router-dom";

export default function Home(){
    const [todoState, setTodoState] = useRecoilState(todoAtom);
    const [votes, setVotes] = useRecoilState(voteAtom);

    const {list, selectedUser} = todoState;

    const filteredTodos = selectedUser === "All"
    ? list
    : list.filter(todo => todo.user === selectedUser);

    const voteUp = (id) => {
        setVotes(prev => ({...prev, [id]: (prev[id] || 0) +1 }));
    };
    const voteDown = (id) => {
        setVotes(prev => ({...prev, [id]: (prev[id] || 0) -1 }));
    };

    return(
        <div>
            <h2>Todo List</h2>
            <select value={selectedUser} onChange={e => setTodoState({...todoState, selectedUser: e.target.value})}>
                <option value="All">All</option>
                <option value="Ardha">Ardha</option>
                <option value="Riffi">Riffi</option>
                <option value="Ana">Ana</option>
            </select>

            <ul>
                {filteredTodos.map(todo => (
                    <li key={todo.id}>
                        <Link to={`/detail/${todo.id}`}>{todo.title}</Link>
                        <br/>
                        Vote: {votes[todo.id] || 0}
                        <button onClick={() => voteUp(todo.id)}>+</button>
                        <button onClick={() => voteDown(todo.id)}>-</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}