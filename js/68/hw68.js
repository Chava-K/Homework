(function () {
    'use strict';
    const bankAccount = {
        balance: 0,
        performTransaction(amount) {
            return this.balance += amount;
        }
    };
    bankAccount.performTransaction(100);
    console.log(bankAccount.balance);

    /////////////////////////////////////

    const bankAccount2 = {
        balance: 0
    };
    function performTransaction(amount) {
        return this.balance += amount;
    }
    performTransaction.apply(bankAccount2, [40]);
    performTransaction.call(bankAccount2, 400);
    console.log(bankAccount2.balance);

    const depositEightyInSavings = performTransaction.bind(bankAccount2, 80);
    depositEightyInSavings();
    console.log(bankAccount2.balance);

}());