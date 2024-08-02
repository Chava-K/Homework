'use strict';
const pcs_daysOfWeek = (function () {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Shabbos'];

    function getDayName(index) {
        return days[index - 1];
    }
    function getDayNumber(day) {
        const index = days.findIndex(d => d === day);
        return index + 1;
    }

    return {
        getDayName,
        getDayNumber
    };
}());
const pcs_interestCalculator = (function () {

    function setRate(rate) {
        return rate;
    }
    function setYears(years) {
        return years;
    }
    return {
        calculateInterest(amount, rate, years) {
            return (amount * setRate(rate)) * setYears(years);
        }
    };
}());
console.log(pcs_daysOfWeek.getDayName(7));
console.log(pcs_daysOfWeek.getDayNumber('Friday'));
console.log(pcs_interestCalculator.calculateInterest(100, .01, 2));

