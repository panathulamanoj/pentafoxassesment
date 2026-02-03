useEffect(() => {
let ignore = false; // Hint provided
fetch(`/search?q=${query}`)
.then(res => res.json())
.then(data => {
if(!ignore){
setResults(data);
}
});
return function(){
    ignore=true;
}
}, [query]);