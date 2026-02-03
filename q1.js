async function getUsers(userIds) {
// const results = [];
// for (const id of userIds) {
// const data = await fetch(`/users/${id}`); // assumes 1 sec per call
// results.push(await data.json());
// }
const promises = userIds.map(id=>{
    const data= fetch(`/users/${id}`);
    data.then((res)=>{
      return res.json();
    })
});
return promises.all(promises);
}