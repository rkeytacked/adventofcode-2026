#!/usr/bin/env node
const {log, readLines} = require("./common");

/* * * * * * * *
 * * DAY  01 * *
 * * * * * * * */

const input = readLines('../inputs/01.txt');

const counts = {};
for (let val of input) {
    counts[val] = 1 + (counts[val] ?? 0);
}

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

const [contraptions, gizmos, apparatuses] = Object.keys(counts).toSorted((a, b) => counts[b] - counts[a]);

log('solution #1:', `${contraptions} * ${gizmos} * ${apparatuses} =`, contraptions * gizmos * apparatuses);

log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

const [thingamabobs, thingamajigs, screws] = Object.keys(counts).toSorted((a, b) => counts[a] - counts[b]);

log('solution #2:', `${thingamabobs} * ${thingamajigs} * ${screws} =`, thingamabobs * thingamajigs * screws);
