const comments = [
{ id: 1, parentId: null, text: "Hello" },
{ id: 2, parentId: 1, text: "Hi there" },
{ id: 3, parentId: 1, text: "Greetings" },
{ id: 4, parentId: 2, text: "Welcome" }
];
function buildTree(comments)
{
const mep = {};
const roots =[];
    comments.forEach((comment)=>{
        mep[comment.id]={...comment,children:[]};
    })
    comments.forEach((comment)=>{
      if(!comment.parentId)
      {
        roots.push(mep[comment.id]);
      }
      else{
        const parent = comment.parentId;
        mep[parent].children.push(mep[comment.id]);
      }
    });
    return roots;
}
console.log(buildTree(comments));
// Expected Output Structure:
// [
// { id: 1, ..., children: [
// { id: 2, ..., children: [ { id: 4, ... } ] },