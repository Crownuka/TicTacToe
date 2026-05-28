const players = [
    {name: "David", symbol: "X"},
    {name: "Elizabeth", symbol: "O"}
]
document.getElementById("p1-name").textContent = players[0].name
document.getElementById("p2-name").textContent = players[1].name


function multiply(casesWon, averagePay) {
    return casesWon * averagePay;
}

console.log(multiply(5, 200000));


function yell(courtroomArgument) {
    console.log(courtroomArgument.toUpperCase());
}

yell("objection, your honor!");

function longerThan(queensCases, courtPremisesTrees) {
    return queensCases.length > courtPremisesTrees.length;
}

let cases = ["Case 1", "Case 2", "Case 3", "Case 4", "Case 5"];
let trees = ["meliana", "Mangoes", "Dogoyaro"];

console.log(longerThan(cases, trees));