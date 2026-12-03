#!/usr/bin/env node
const {log, sum, readCharArrays, toNumber} = require("./common");

/* * * * * * * *
 * * DAY  03 * *
 * * * * * * * */

let input = readCharArrays('../inputs/03.txt', chr => chr === '#');

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

function *counting(maxSkew = 0) {
    for (let x = 0; x < input.width; x++) {
        for (let y = 0; y < input.height; y++) {
            if (input[y][x]) {
                for (let d = 1; d < input.width - x && d < input.height - y; d++) {
                    for (let skew = 0; skew <= maxSkew && skew <= x && skew < input.height - y - d; skew++) {
                        if (input[y + skew][x + d] && input[y + d][x - skew] && input[y + d + skew][x + d - skew]) {
                            yield [x, y, d, skew];
                        }
                    }
                }
            }
        }
    }
}

let squares = [...counting()];
log('solution #1:', squares.length);

log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

let squaresRotated = [...counting(input.width)];
log('solution #2:', squaresRotated.length);
