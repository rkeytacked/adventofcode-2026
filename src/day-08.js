#!/usr/bin/env node
const {log, readLines, toNumber, split, unique, prod, range} = require("./common");

/* * * * * * * *
 * * DAY  08 * *
 * * * * * * * */

const input = readLines('../inputs/08.txt', split(/:\s+/g));
let [[, seed], [, position], [, length]] = input;
position = Number(position);
length = Number(length);

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

function getCharacter(position) {
    if (position <= seed.length) {
        return seed.charAt(position - 1);
    }
    position -= seed.length;
    const iteration = Math.ceil(Math.sqrt(2 * position + 1 / 4) - 1 / 2);
    const iterationEnd = iteration * (iteration + 1) / 2;
    const offset = iterationEnd - position;
    return getCharacter(iteration + offset);
}

function getPassword(position, length) {
    return range(length).map(x => getCharacter(x + position)).join('');
}

log('solution #1:', getPassword(position, length));

log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

log('solution #2:', getPassword(position + 100000000000000, length));