import { useParams, Link } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { todoAtom } from "../recoil/todoAtom";
import { voteAtom } from "../recoil/voteAtom";

export default function Detail(){
    const {id} = useParams();
    const {list} = useRecoilValue(todoAtom);
    const votes = useRecoilValue(voteAtom);

    const todo = list.find(t => t.id === Number(id));

    if (!todo) return <p>Todo tidak ditemuakn</p>

    return(
        <div>
            <h2>Detail TOdo</h2>
            <p>Judul: {todo.title}</p>
            <p>User: {todo.user}</p>
            <p>Vote: {votes[todo.id] || 0}</p>            
            <Link to="/">Kembali</Link>
        </div>
    );
}