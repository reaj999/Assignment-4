// Problem-01
function totalFine( fare ) {
    if (typeof fare !== "number" || fare <= 0) {
        return "Invalid";   
    }
    else{
        const Fine = fare + (fare*20/100)+30;
        return Fine;
    }    
}

// Problem-02
function  onlyCharacter( str ) {
          if (typeof str !== "string"){
                return "Invalid";
          }
        let result = "";

        for (let i = 0; i < str.length; i++) {
            let char = str[i];
            if (char !== " "){
                result += char.toUpperCase();
            }
        }
        return result;
}

// Problem-03
function  bestTeam( player1, player2 ) {
        if(typeof player1 !== "object" || player1 === null || Array.isArray(player1) || 
            typeof player2 !== "object" || player2 === null || Array.isArray(player2)) {
            return "Invalid";
        }

        let totalplayer1 = player1.foul + player1.cardY + player1.cardR;
        let totalplayer2 = player2.foul + player2.cardY + player2.cardR;

        if (totalplayer1 < totalplayer2) {
            return player1.name;
        } else if (totalplayer1 > totalplayer2) {
            return player2.name;
        } else {
            return "tie";
        }
}

// Problem-04
function  isSame(arr1 , arr2 ) {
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

// Problem-05
function  resultReport( marks ) {
    if (!Array.isArray(marks)){
        return "Invalid";
    }
    if (marks.length === 0) {
        return {finalScore: 0, pass: 0, fail: 0};
    }

    let totalScore = 0;
    let pass = 0;   
    let fail = 0;

    for (let i = 0; i < marks.length; i++) {
        let score = marks[i];
        totalScore += score;
        if (score >= 40) {
            pass++;
        } else {
            fail++;
        }
    }
    let avg = totalScore / marks.length;
    return {finalScore: Math.round(avg), pass: pass, fail: fail}
}