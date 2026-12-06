#!/usr/bin/env node
const {log, readLines, toNumber, sum, prod, range, shiftUntil, split} = require("./common");

/* * * * * * * *
 * * DAY  06 * *
 * * * * * * * */

const input = readLines('../inputs/06.txt', split(/\D+/g));

/**
 * @type {Object<String,{layer:Number?,position:{x:Number,y:Number}?,neighbours:Set<String>}>}
 */
const lights = {};

for (let [id, ...neighbours] of input) {
    lights[id] ??= {neighbours: new Set()};
    for (const neighbour of neighbours) {
        lights[id].neighbours.add(neighbour);
        (lights[neighbour] ??= {neighbours: new Set()}).neighbours.add(id);
    }
}

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

let lightsToCheck = new Set(Object.keys(lights));
for (let layer = 0, outermost = [...lightsToCheck].filter(x => lights[x].neighbours.size <= 3); lightsToCheck.size > 1; layer++) {
    for (const o of outermost) {
        lights[o].layer = layer;
        lightsToCheck.delete(o);
    }
    outermost = [...lightsToCheck].filter(x => [...lights[x].neighbours].filter(c => lightsToCheck.has(c)).length <= 3);
}

const [innerMostId] = lightsToCheck;

log('solution #1:', 'inner most light ID', innerMostId);

log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

log('>>> ENTER YOUR GIVEN COORDINATES IN LINE 49 <<<', '!')

// additional input: TODO enter your values here
const givenCoordinates = {1: [11,20], 2: [10,22], 3: [12,20]} /* {1: [47, 30], 2: [29, 59], 3: [56, 35]} */;
const targetLightId = 7 /* 2026 */;

log('assuming coordinates', givenCoordinates, 'for target light ID', targetLightId);


// determine relative positioning
const [cornerId] = Object.keys(lights).filter(x => lights[x].neighbours.size === 2);
lights[cornerId].position = {x: 0, y: 0};
let xCornerId, yCornerId;
for (let id = cornerId, i = 1; (id = [...lights[id].neighbours].find(c => lights[c].layer === 0 && !lights[c].position)); i++) {
    lights[id].position = {x: i, y: 0};
    xCornerId = id;
    if (lights[id].neighbours.size < 3) break;
    for (let innerId = id, j = 1; (innerId = [...lights[innerId].neighbours].find(c => lights[c].layer === lights[innerId].layer + 1 && !lights[c].position)); j++) {
        lights[innerId].position = {x: i, y: j};
    }
}
for (let id = cornerId, i = 1; (id = [...lights[id].neighbours].find(c => lights[c].layer === 0 && !lights[c].position)); i++) {
    lights[id].position = {x: 0, y: i};
    yCornerId = id;
    if (lights[id].neighbours.size < 3) break;
    for (let innerId = id, j = 1; (innerId = [...lights[innerId].neighbours].find(c => lights[c].layer === lights[innerId].layer + 1 && !lights[c].position)); j++) {
        lights[innerId].position = {x: j, y: i};
    }
}
const maxX = lights[xCornerId].position.x;
const maxY = lights[yCornerId].position.y;

for (let id = yCornerId, i = 1; (id = [...lights[id].neighbours].find(c => lights[c].layer === 0 && !lights[c].position)); i++) {
    lights[id].position = {x: i, y: maxY};
    if (lights[id].neighbours.size < 3) break;
    for (let innerId = id, j = 1; (innerId = [...lights[innerId].neighbours].find(c => lights[c].layer === lights[innerId].layer + 1 && !lights[c].position)); j++) {
        lights[innerId].position = {x: i, y: maxY - j};
    }
}
for (let id = xCornerId, i = 1; (id = [...lights[id].neighbours].find(c => lights[c].layer === 0 && !lights[c].position)); i++) {
    lights[id].position = {x: maxX, y: i};
    if (lights[id].neighbours.size < 3) break;
    for (let innerId = id, j = 1; (innerId = [...lights[innerId].neighbours].find(c => lights[c].layer === lights[innerId].layer + 1 && !lights[c].position)); j++) {
        lights[innerId].position = {x: maxX - j, y: i};
    }
}
lights[innerMostId].position = {x: (maxX + 1) / 2, y: (maxY + 1) / 2};

function needToFlipXY() {
    for (const idA in givenCoordinates) {
        const [aX, aY] = givenCoordinates[idA];
        for (const idB in givenCoordinates) {
            const [bX, bY] = givenCoordinates[idB];
            const distCoordX = Math.abs(aX - bX);
            const distCoordY = Math.abs(aY - bY);
            const distPosX = Math.abs(lights[idA].position.x - lights[idB].position.x);
            const distPosY = Math.abs(lights[idA].position.y - lights[idB].position.y);
            if (distCoordX !== distPosX || distCoordY !== distPosY) {
                return true;
            }
        }
    }
}

if (needToFlipXY()) {
    for (let id in lights) {
        lights[id].position = {x: lights[id].position.y, y: lights[id].position.x};
    }
}

function getTargetCoordinates(targetId) {
    const posTarget = lights[targetId].position;
    for (const idA in givenCoordinates) {
        const [aX, aY] = givenCoordinates[idA];
        const posA = lights[idA].position;
        for (const idB in givenCoordinates) {
            const [bX, bY] = givenCoordinates[idB];
            const posB = lights[idB].position;
            if (aX !== bX && aY !== bY) {
                const unitX = (bX - aX) / (posB.x - posA.x);
                const unitY = (bY - aY) / (posB.y - posA.y);

                const coordX = aX + unitX * (posTarget.x - posA.x)
                const coordY = aY + unitY * (posTarget.y - posA.y)
                return [coordX, coordY];
            }
        }
    }
}

log('solution #2:', 'light', targetLightId, 'located at', getTargetCoordinates(targetLightId).join(','));
