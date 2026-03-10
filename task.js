

const data = function (trx) {
    let totalAmount = {}

    trx.forEach(({ userId, amount, type }) => {
        if (!totalAmount[userId]) totalAmount[userId] = 0;
        if (type === "credit") {
            totalAmount[userId] +=  amount
        } else if (type === "debit") {
            totalAmount[userId] -=  amount
        }
    });
    let result = Object.entries(totalAmount).map(([userId, balance]) => ({
        userId: Number(userId),
        balance
    }));
    console.log("result---", result);

}
let trx = [
    { userId: 1, amount: 100, type: "credit" },
    { userId: 2, amount: 50, type: "debit" },
    { userId: 1, amount: 40, type: "debit" },
    { userId: 2, amount: 200, type: "credit" },
    { userId: 3, amount: 300, type: "credit" }
]

console.log("-----result-", data(trx));
