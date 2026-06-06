let bowling = {
    player: [
        { name: `Mario`, scores: [] },
        { name: `Luigi`, scores: [] },
        { name: `Nicola`, scores: [] }
    ],

    creaPunteggio: function () {
        this.player.forEach(player => {
            for (let i = 1; i <= 10; i++) {
                player.scores.push(Math.floor(Math.random() * (10 - 1 + 1) + 1))
            }

        })
    },


    nuovoPlayer: function (name) {
        let newPlayer = { name: name, scores: [] };
        for (let i = 1; i <= 10; i++) {
            newPlayer.scores.push(Math.floor(Math.random() * (10 - 1 + 1) + 1))
        }
        this.player.push(newPlayer);

    },

    punteggioTotale: function () {
        this.player.forEach(player => {
            let totalScore = player.scores.reduce((acc, score) => acc + score, 0);
            player.totalScore = totalScore;

        });
        this.player.sort((a, b) => b.totalScore - a.totalScore);
        console.log(`Classifica:`);
    },

    vincitore: function () {
        let winner = this.player[0];
        console.log(`Il vincitore è: ${winner.name} con un punteggio totale di ${winner.totalScore} punti`);
    },

    classifica: function () {
        this.player.forEach((player, index) => {
            console.log(`${index + 1}. ${player.name} - Punteggio Totale: ${player.totalScore}`);
        });
    }


}


bowling.creaPunteggio();
bowling.nuovoPlayer(`Giovanni`);
bowling.punteggioTotale();
bowling.vincitore();
bowling.classifica();

