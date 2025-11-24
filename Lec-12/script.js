// let arr = [1, 2, 3, 4, 5];

// function int(x) {
// 	return x * 2;
// }
// arr = arr.map(int);
// console.log(arr);



// find even and odd and no use transform by using filter
// let arr = [1, 2, 3, 4, 5];
// let even = arr.filter((x) => x % 2 == 0);
// let odd = arr.filter((x) => x % 2 != 0);
// console.log(even);
// console.log(odd);




// let arr=[1,2,3,4,5,6];
// let even=arr.filter(function(x){
// 	return x%2==0;
// });

// let odd=arr.filter(function(x){
// 	return x%2!=0;
// });
// console.log(even);
// console.log(odd);





// You have an array of user objects. Each user has a list of orders. You need to:
// Filter only the users who have at least one order with status = "delivered".
// For those users, produce a new array where each item is an object containing:
// userId
// deliveredOrders (number of delivered orders)
// totalDeliveredValue (sum of delivered order amounts)
 

let users=[]
users= [
	{
		userId: 1,
		name: "Mohit",
		orders: [
			{ orderId: 101, amount: 250, status: "delivered" },
			{ orderId: 102, amount: 450, status: "pending" },
			{ orderId: 103, amount: 150, status: "delivered" },
		],
	},
	{
		userId: 2,
		name: "Krishna",
		orders: [
			{orderId: 201, amount: 550, status: "pending" },
			{orderId: 202, amount: 650, status: "pending" },
		],
	}
	,
	{
		userId: 3,
		name: "Raghav",
		orders: [
			{ orderId: 301, amount: 350, status: "delivered" },
			{ orderId: 302, amount: 250, status: "delivered" },
			{ orderId: 303, amount: 450, status: "delivered" },
		],
	},
];

const result = users
	.filter(user => user.orders.some(order => order.status === "delivered"))
	.map(user => {
		const deliveredOrders = user.orders.filter(order => order.status === "delivered");
		return {
			userId: user.userId,
			deliveredOrders: deliveredOrders.length,
			totalDeliveredValue: deliveredOrders.reduce((sum, order) => sum + order.amount, 0)
		};
	});	
console.log(result);


