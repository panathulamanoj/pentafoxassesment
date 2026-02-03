// // Usage example to guide you:
// const [text, setText] = useState("");
// const debouncedText = useDebounce(text, 500);
// useEffect(() => {
// // API call happens only when debouncedText changes
// }, [debouncedText]);
import {useState,useEffect} from 'react';
function useDebounce(value,delay){
const [deboval,setdeboval] = useState(value);
      useEffect(()=>{
        const timer = setTimeout(()=>{
            setdeboval(value)
        },delay);
        return ()=>{
            clearTimeout(timer);
        }
      },[value,delay]);
      return deboval;
}