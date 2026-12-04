#!/usr/bin/env node
const {log, readLines, sum} = require("./common");

/* * * * * * * *
 * * DAY  04 * *
 * * * * * * * */

const input = readLines('../inputs/04.txt');

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

function charMatches(a, b) {
    return a === '?' || b === '?' || a === b;
}

function shiftMatches(string, offset) {
    for (let i = 0; i < string.length - offset; i++) {
        if (!charMatches(string.charAt(i), string.charAt(i + offset))) {
            return false;
        }
    }
    return true;
}

function minOffsetMatch(string) {
    loop: for (let i = 1; i <= string.length; i++) {
        for (let offset = i; offset <= string.length; offset += i) {
            if (!shiftMatches(string, offset)) {
                continue loop;
            }
        }
        return i;
    }
}

log('solution #1:', sum(input.map(minOffsetMatch)));

log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

log('solution #2:', minOffsetMatch(input.join('')));
