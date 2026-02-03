const orders = [
{ id: 1, status: 'pending' },
{ id: 2, status: 'shipped' },
{ id: 3, status: 'pending' },
{ id: 4, status: 'delivered' }
];
function summarise(orders)
{
const data = orders.reduce((acc,ele)=>{
   acc[ele.status] = (acc[ele.status] || 0)+ 1;
   return acc;
},{});
return data;
}
console.log(summarise(orders));
// Expected Output: { pending: 2, shipped: 1, delivered: 1 }