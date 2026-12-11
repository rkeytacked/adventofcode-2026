#!/usr/bin/env node
const {log, readLines, sum, split, map, cache, key} = require("./common");

/* * * * * * * *
 * * DAY  11 * *
 * * * * * * * */

const input = readLines('../inputs/11.txt', split(/[^\d<>+-]/g));

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

function runCode(code, acc) {
    for (let [a, b, cmp, value] of code) {
        if (cmp === '<' && acc >= (+value)) continue;
        if (cmp === '>' && acc <= (+value)) continue;
        if (a === '+') acc += (+b);
        if (b === '-') acc = (+a) - acc;
    }
    return acc;
}

log('solution #1:', runCode(input, 2026));

log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

function runCodeBackwards(code, result) {
    let accRanges = [[result, result]];
    for (let [a, b, cmp, value] of code.toReversed()) {
        let newRanges;
        if (a === '+') newRanges = add(accRanges, -b);
        if (b === '-') newRanges = add(negate(accRanges), +a);
        if (cmp === '<') newRanges = combine(below(newRanges, +value), above(accRanges, +value - 1));
        if (cmp === '>') newRanges = combine(below(accRanges, +value + 1), above(newRanges, +value));
        accRanges = newRanges;
    }
    return accRanges;
}

function add(ranges, value) {
    return ranges.map(([a, b]) => [a + value, b + value]);
}

function negate(ranges) {
    return ranges.toReversed().map(([a, b]) => [-b, -a]);
}

function above(ranges, value) {
    return ranges.filter(([, b]) => b > value).map(([a, b]) => [Math.max(a, value + 1), b]);
}

function below(ranges, value) {
    return ranges.filter(([a,]) => a < value).map(([a, b]) => [a, Math.min(b, value - 1)]);
}

function combine(rangesA, rangesB) {
    if (!rangesA.length) return rangesB;
    if (!rangesB.length) return rangesA;
    let [a, b] = rangesA.pop();
    let [c, d] = rangesB.shift();
    if (b + 1 >= c) {
        return [...rangesA, [a, d], ...rangesB];
    } else {
        return [...rangesA, [a, b], [c, d], ...rangesB];
    }
}

const ranges = runCodeBackwards(input, 2026);
log('solution #2:', sum(ranges.map(([a, b]) => b - a + 1)));
