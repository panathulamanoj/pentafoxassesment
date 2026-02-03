import {v4 as uuid} from 'uuid';
const [todos, setTodos] = useState(["Walk dog", "Buy milk"]);
// Current Render
function mutate(data)
{
    const ndata = data.map((d)=>{
        return {id:uuid(),val:d};
    });
    return ndata;
}
useEffect(()=>{
setTodos(mutate(todos));
},[])
{todos.map((todo) => (
<li key={todo.id}>
<input defaultValue={todo.val} />
<button onClick={() => removeTodo(todo.id)}>Delete</button>
</li>
))}