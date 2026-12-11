#!/usr/bin/env node
const {log, sum, readCharArrays, forEach, readLines, split, key} = require("./common");

/* * * * * * * *
 * * DAY  07 * *
 * * * * * * * */

const input = readLines('../inputs/07.txt', split(/[^A-Z0-9+-]+/g));

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

function solveGaussJordan(targetId) {
    const equations = [];
    for (const [id, a, b, c] of input) {
        if (c) {
            equations.push({variables: {[id]: 1, [c]: -1}, value: [+a, +b]});
        } else if (/^[A-Z]/.test(a)) {
            equations.push({variables: {[id]: 2, [a]: -1, [b]: -1}, value: [0, 0]});
        } else {
            equations.push({variables: {[id]: 1}, value: [+a, +b]});
        }
    }

    const isZero = n => Math.abs(n) < 1e-12;

    function divide(equation, divisor) {
        for (let name in equation.variables) equation.variables[name] /= divisor;
        equation.value = equation.value.map(v => v / divisor);
    }

    function subtract(equation, other, factor) {
        for (let id in other.variables) {
            let coefficient = (equation.variables[id] || 0) - factor * other.variables[id];
            if (isZero(coefficient)) delete equation.variables[id];
            else equation.variables[id] = coefficient;
        }
        equation.value = equation.value.map((v, i) => v - factor * other.value[i]);
    }

    let solved = [];
    let ids = new Set(equations.flatMap(equation => Object.keys(equation.variables)));

    for (let id of ids) {
        let index = equations.findIndex(equation => id in equation.variables);
        if (index === -1) continue;

        let [pivot] = equations.splice(index, 1);
        divide(pivot, pivot.variables[id]);
        for (let equation of [...(equations), ...solved]) {
            if (id in equation.variables) {
                subtract(equation, pivot, equation.variables[id]);
            }
        }
        solved.push(pivot);
    }

    let equation = solved.find(e => key(Object.keys(e.variables)) === targetId);
    return equation.value.map(Math.round).join(",");
}

log('solution #1:', solveGaussJordan('SHOVEL'));

log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

log('solution #2:', solveGaussJordan('X'));
