function totalFine( fare ) {
 if (typeof fare !== "number" || fare <= 0) {
  return "Invalid";
 }
  let fine = fare + (fare * 20 / 100) + 30;
    return fine;
}



function onlyCharacter(str) {
    if (typeof str !== "string") {
        return "Invalid";
    }
    let cleaned = str.split(" ").join("");
    cleaned = cleaned.toUpperCase();
    return cleaned;
}



function bestTeam(player1, player2) {
 
    if (
        typeof player1 !== "object" || player1 === null || Array.isArray(player1) ||
        typeof player2 !== "object" || player2 === null || Array.isArray(player2)
    ) {
        return "Invalid";
    }

    const keys = ["foul", "cardY", "cardR"];
    for (const key of keys) {
        if (
            typeof player1[key] !== "number" ||
            typeof player2[key] !== "number"
        ) {
            return "Invalid";
        }
    }

    let total1 = player1.foul + player1.cardY + player1.cardR;
    let total2 = player2.foul + player2.cardY + player2.cardR;

    if (total1 < total2) {
        return player1.name;
    } else if (total2 < total1) {
        return player2.name;
    } else {
        return "Tie";
    }
}




function isSame(arr1, arr2) {
    
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }

    
    if (arr1.length !== arr2.length) {
        return false;
    }

   
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }

    return true;
}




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





