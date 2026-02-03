// async function getPostWithAuthor(postId) {
// // 1. Fetch /posts/postId
// // 2. Get authorId from result
// // 3. Fetch /users/authorId
// // 4. Return { ...post, author: user }
// }
async function getPostWithAuthor(postId)
{
 const postreq=   await fetch(`/posts/${postId}`);
 const  postdata = await postreq.json();
 const authorId = postdata.authorId;
 const response= await fetch(`/users/${authorId}`);
 const fres = await response.json();
 return {...postdata,author:fres};
}