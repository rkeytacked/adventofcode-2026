#!/usr/bin/env node
const {log, readLines, sum, split, unique} = require("./common");

/* * * * * * * *
 * * DAY  02 * *
 * * * * * * * */

const [[...input]] = readLines('../inputs/02.txt');

const waypointModulos = {r:6,o:1,y:2,g:3,b:4,v:5};

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

function walk(program) {
    let pos = 0;

    for (let waypoint of program) {
        let curr = pos % 6;
        let target = waypointModulos[waypoint];
        if (curr < target) {
            pos += target - curr;
        } else {
            pos += target - curr + 6;
        }
    }
    return pos;
}

log('solution #1:', walk(input));

log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

input.sort((a,b) => waypointModulos[b] - waypointModulos[a]);

log('solution #2:', walk(input));
