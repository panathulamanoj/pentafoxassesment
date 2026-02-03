import {useState,useRef,useEffect} from 'react';
export default function App() {
const [darkMode, setDarkMode] = useState(false);
const nval = useRef(false);
const handleStart = () => {
setTimeout(() => {
alert(`Dark Mode is: ${nval.current}`); // BUG: Shows old state
}, 5000);
};
useEffect(()=>{
nval.current=darkMode;
},[darkMode]);
return (
<div>
<input type="checkbox" checked={darkMode} onChange={e => setDarkMode(e.target.checked)} />
<button onClick={handleStart}>Start Timer</button>
</div>
);
}