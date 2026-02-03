//App.jsx:
import {useState,useMemo} from 'react';
function App() {
const [count, setCount] = useState(0);
const items = useMemo(()=>{
    return [{id: 1, name: "A"}]; 
},[]);
return (
<div>
<button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
<BigList items={items} />
</div>
);
}
//BigList.jsx:
export const BigList =React.memo(function()
{
    return (
        <>
        <div class="list"></div>
        </>
    );
});