const myNums = [1, 2, 3]

// const myTotle = myNums.reduce( function (acc, curval) {
//     console.log(`acc: ${acc} and currval: ${curval}`)
//     return acc + curval
// }, 0)

// const myTotle = myNums.reduce( (acc, curval) => acc + curval, 0)
// console.log(myTotle);


const shoppingCart = [
    {
        itemName: "js Course",
        price: 2999
    },
    {
        itemName: "py Course",
        price: 999
    },
    {
        itemName: "mobile dev Course",
        price: 5999
    },
    {
        itemName: "data science Course",
        price: 12999
    },
]

const priceToPay = shoppingCart.reduce( (acc, item) => acc + item.price, 0 )
console.log(priceToPay);