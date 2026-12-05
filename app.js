let cash = 50
let price = 40
let isStoreOpen = true

// 'give receipt' : 'do not give receipt'
/**
 * print receipt if store is open and enough cash
 * do not print receipt if store is close or not enough cash
 */

let str = cash >= price && isStoreOpen ? "give receipt" : "do not give receipt"
console.log(str)
