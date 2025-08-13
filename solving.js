// function bestTeam(player1, player2) {
//     // Check if both inputs are valid objects
//     if (
//         typeof player1 !== "object" || player1 === null || Array.isArray(player1) ||
//         typeof player2 !== "object" || player2 === null || Array.isArray(player2)
//     ) {
//         return "Invalid";
//     }

//     // Check if required properties exist and are numbers
//     const keys = ["foul", "cardY", "cardR"];
//     for (const key of keys) {
//         if (
//             typeof player1[key] !== "number" ||
//             typeof player2[key] !== "number"
//         ) {
//             return "Invalid";
//         }
//     }

//     // Calculate total penalties for each team
//     let total1 = player1.foul + player1.cardY + player1.cardR;
//     let total2 = player2.foul + player2.cardY + player2.cardR;

//     // Compare totals
//     if (total1 < total2) {
//         return player1.name;
//     } else if (total2 < total1) {
//         return player2.name;
//     } else {
//         return "Tie";
//     }
// }

// // Sample tests
// console.log(bestTeam(
//     { name: "Brazil", foul: 10, cardY: 1, cardR: 0 },
//     { name: "Argentina", foul: 7, cardY: 0, cardR: 0 }
// )); // Brazil

// console.log(bestTeam(
//     { name: "Germany", foul: 12, cardY: 0, cardR: 0 },
//     { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
// )); // Tie

// console.log(bestTeam(
//     { name: "Germany", foul: 10, cardY: 1, cardR: 1 },
//     { name: "France", foul: 10, cardY: 2, cardR: 1 }
// )); // Germany

// console.log(bestTeam(
//     { name: "Germany", foul: 10, cardY: 1, cardR: 1 },"France"))

// function isSame(arr1, arr2) {
//     // Check if both inputs are arrays
//     if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
//         return "Invalid";
//     }

//     // Check if lengths are equal
//     if (arr1.length !== arr2.length) {
//         return false;
//     }

//     // Compare each value exactly (strict equality)
//     for (let i = 0; i < arr1.length; i++) {
//         if (arr1[i] !== arr2[i]) {
//             return false;
//         }
//     }

//     return true;
// }


// console.log(isSame([1, 2, 3], [1, 2, 3])); // true
// console.log(isSame([34, 5.7, 9], [34, 5, 7])); // false
// console.log(isSame([1, undefined, 3], [1, null, 3])); // false
// console.log(isSame([1, 4, 5], [1, 4, 5])); // true
// console.log(isSame([1, "4", 4], [1, 4, 4])); // false
// console.log(isSame([2, 5, 6], 256)); // Invalid
// console.log(isSame({data:[2,5,6]}, [2,5,6])); // Invalid



function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid";
    }

    if (marks.length === 0) {
        return { finalScore: 0, pass: 0, fail: 0 };
    }

    let total = 0;
    let pass = 0;
    let fail = 0;

    for (let i = 0; i < marks.length; i++) {
        total = total + marks[i];
        if (marks[i] >= 40) {
            pass = pass + 1;
        } else {
            fail = fail + 1;
        }
    }

    let avg = total / marks.length;
    avg = Math.round(avg);

    return { finalScore: avg, pass: pass, fail: fail };
}

// Example runs
console.log(resultReport([]));  
console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));  
console.log(resultReport([99, 87, 67, 12, 87]));  
console.log(resultReport([99]));  
console.log(resultReport(100));