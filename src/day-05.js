#!/usr/bin/env node
const {log, readLines, sum, toNumber} = require("./common");

/* * * * * * * *
 * * DAY  05 * *
 * * * * * * * */

const input = readLines('../inputs/05.txt', createOperation, /[\[\]\s]+/g).filter(x => x);

function createOperation(op) {
    if (/^\d$/.test(op)) {
        const digit = op;
        return x => x === '0' ? digit : String(x) + digit;
    }
    if (/^\*\d$/.test(op)) {
        const digit = Number(op.substring(1));
        return x => String(x * digit);
    }
    if (/^\/\d$/.test(op)) {
        const digit = Number(op.substring(1));
        return x => String(Math.floor(x / digit));
    }
    if (/^\d->\d$/.test(op)) {
        const digitA = op.substring(0, 1);
        const digitB = op.substring(3);
        return x => x.replaceAll(digitA, digitB);
    }
    if (/^oct$/.test(op)) {
        return x => Number(x).toString(8);
    }
    if (/^bksp$/.test(op)) {
        return x => x.length <= 1 ? '0' : x.substring(0, x.length - 1);
    }
}

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

function pushButtonsUntil(breakCondition) {
    let toVisit = [{value: '0', count: 0}];
    let targets = new Set();

    for (let visit; (visit = toVisit.shift());) {
        const {value, count} = visit;
        if (!targets.has(value)) {
            targets.add(value);
            for (let op of input) {
                const nextItem = {value: op(value), count: count + 1};
                if (!breakCondition(nextItem)) {
                    toVisit.push(nextItem);
                }
            }
        }
    }

    return [...targets].map(toNumber);
}


const valuesUpToThreeButtons = pushButtonsUntil(({count}) => count > 3);
log('solution #1:', sum(valuesUpToThreeButtons));


log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */


const valuesUpToLengthFour = pushButtonsUntil(({value}) => value.length > 4);
log('solution #2:', sum(valuesUpToLengthFour));
