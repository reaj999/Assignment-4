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

