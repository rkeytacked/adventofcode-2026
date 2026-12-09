#!/usr/bin/env node
const {log, readLines, max, toNumber, split, sort, unique, map, readCharArrays, forEach2D} = require("./common");

/* * * * * * * *
 * * DAY  09 * *
 * * * * * * * */

const input = readCharArrays('../inputs/09.txt');
const {width, height} = input;


/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

let unknownSpots = [];
forEach2D(input, '.', (x, y) => unknownSpots.push([x, y]));

let loops = [];

function connectWires() {
    let nextUnknowns = [];
    for (const [x, y] of unknownSpots) {
        if (input[y][x] !== '.') continue;
        let connectsLeft = x > 0 && '-FL'.includes(input[y][x - 1]);
        let connectsRight = x < width - 1 && '-7J'.includes(input[y][x + 1]);
        let connectsTop = y > 0 && '|7F'.includes(input[y - 1][x]);
        let connectsBottom = y < height - 1 && '|JL'.includes(input[y + 1][x]);
        if (connectsLeft && connectsRight) {
            input[y][x] = '-';
            continue;
        }
        if (connectsTop && connectsBottom) {
            input[y][x] = '|';
            continue;
        }
        if (connectsLeft && connectsBottom) {
            input[y][x] = '7';
            continue;
        }
        if (connectsLeft && connectsTop) {
            input[y][x] = 'J';
            continue;
        }
        if (connectsRight && connectsBottom) {
            input[y][x] = 'F';
            continue;
        }
        if (connectsRight && connectsTop) {
            input[y][x] = 'L';
            continue;
        }
        let canConnectLeft = connectsLeft || (x > 0 && input[y][x - 1] === '.');
        let canConnectRight = connectsRight || (x < width - 1 && input[y][x + 1] === '.');
        let canConnectTop = connectsTop || (y > 0 && input[y - 1][x] === '.');
        let canConnectBottom = connectsBottom || (y < height - 1 && input[y + 1][x] === '.');
        if (canConnectLeft && input[y][x - 1] === '.' && loops[y]?.[x] && loops[y]?.[x - 1] && loops[y][x - 1] === loops[y][x]) {
            canConnectLeft = false;
        }
        if (canConnectRight && input[y][x + 1] === '.' && loops[y]?.[x] && loops[y]?.[x + 1] && loops[y][x + 1] === loops[y][x]) {
            canConnectRight = false;
        }
        if (canConnectTop && input[y - 1][x] === '.' && loops[y - 1]?.[x] && loops[y]?.[x] && loops[y - 1][x] === loops[y][x]) {
            canConnectTop = false;
        }
        if (canConnectBottom && input[y + 1][x] === '.' && loops[y + 1]?.[x] && loops[y]?.[x] && loops[y + 1][x] === loops[y][x]) {
            canConnectBottom = false;
        }
        if (!canConnectLeft && !canConnectRight) {
            input[y][x] = '|';
            continue;
        }
        if (!canConnectTop && !canConnectBottom) {
            input[y][x] = '-';
            continue;
        }
        if (!canConnectLeft && !canConnectBottom) {
            input[y][x] = 'L';
            continue;
        }
        if (!canConnectLeft && !canConnectTop) {
            input[y][x] = 'F';
            continue;
        }
        if (!canConnectRight && !canConnectBottom) {
            input[y][x] = 'J';
            continue;
        }
        if (!canConnectRight && !canConnectTop) {
            input[y][x] = '7';
            continue;
        }
        nextUnknowns.push([x, y]);
    }
    if (nextUnknowns.length !== unknownSpots.length) {
        unknownSpots = nextUnknowns;
        return true;
    }
}

function determineCosts() {
    let totalCosts = 0;
    forEach2D(input, '|', (x, y) => totalCosts += (1 + y + 1000 * x) * 2);
    forEach2D(input, '-', (x, y) => totalCosts += (1 + y + 1000 * x) * 3);
    forEach2D(input, 'F', (x, y) => totalCosts += (1 + y + 1000 * x) * 5);
    forEach2D(input, '7', (x, y) => totalCosts += (1 + y + 1000 * x) * 7);
    forEach2D(input, 'L', (x, y) => totalCosts += (1 + y + 1000 * x) * 11);
    forEach2D(input, 'J', (x, y) => totalCosts += (1 + y + 1000 * x) * 13);
    return totalCosts;
}

while (connectWires()) {
}

log('solution #1:', determineCosts());


log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

function findLoops() {
    loops = [];
    loops.count = 0;

    function followLoop(x, y, dir) {
        const id = ++loops.count;
        loop: do {
            (loops[y] ??= [])[x] = id;
            switch (dir) {
                case 'left':
                    x--;
                    break;
                case 'right':
                    x++;
                    break;
                case 'up':
                    y--;
                    break;
                case 'down':
                    y++;
                    break;
            }
            switch (input[y][x]) {
                case '-':
                    dir = dir === 'left' ? 'left' : 'right';
                    break;
                case '|':
                    dir = dir === 'up' ? 'up' : 'down';
                    break;
                case 'F':
                    dir = dir === 'left' ? 'down' : 'right';
                    break;
                case 'L':
                    dir = dir === 'down' ? 'right' : 'up';
                    break;
                case '7':
                    dir = dir === 'right' ? 'down' : 'left';
                    break;
                case 'J':
                    dir = dir === 'down' ? 'left' : 'up';
                    break;
                default:
                    break loop;
            }
        } while (true);
        (loops[y] ??= [])[x] = id;
    }

    for (let y = 0; y < input.length; y++) {
        loops[y] ??= [];
        for (let x = 0; x < input[y].length; x++) {
            if (loops[y][x]) continue;
            if ('|LJ'.includes(input[y][x]) && input[y - 1][x] === '.') {
                followLoop(x, y - 1, 'down');
            } else if ('|F7'.includes(input[y][x]) && input[y + 1][x] === '.') {
                followLoop(x, y + 1, 'up');
            } else if ('-7J'.includes(input[y][x]) && input[y][x - 1] === '.') {
                followLoop(x - 1, y, 'right');
            } else if ('-FL'.includes(input[y][x]) && input[y][x + 1] === '.') {
                followLoop(x + 1, y, 'left');
            }
        }
    }
    log('loops found:', loops.count);
    return loops.count;
}

do {
    while (connectWires()) {
    }
} while (findLoops());

log('solution #2:', determineCosts());