function createCharcters() {

    const name = ["Ray", "Nghĩa", "Minh", "Phương", "Bảo", "Thanh"];
    let level = [1, 2, 3, 4, 5, 6];
    let health = [1150, 350, 250, 1200, 1000, 400];

    let nameUpper = name.map(name => name.toUpperCase());
    let levelx2 = level.map(newlevel => newlevel * 2);
    let healthx3 = health.map(newhealth => newhealth * 3);

    console.log(`Tên nhân vật : ${nameUpper}`);
    console.log(`Level nhân vật : ${levelx2}`);
    console.log(`Health nhân vật : ${healthx3}`);

    let possibleWinners = health.filter(health => health > 1000);
    console.log(`Nhân vật có Health > 1000 : ${possibleWinners}`);
}
createCharcters();


function printLeaderboard(players) {
    players.sort((a, b) => b.score - a.score);

    for (let i = 0; i < players.length; i++) {
        let medal = "";
        if (i === 0) {
            medal = "🥇"
        } else if (i === 1) {
            medal = "🥈"
        } else if (i === 2) {
            medal = "🥉"
        } else { medal = "  " }
        console.log(`${medal} ${i + 1}. ${players[i].name + "-" + players[i].score}`);
    }

}

const players = [
    { name: "Mario", score: 1000 },
    { name: "Yugio", score: 500 },
    { name: "Minio", score: 700 },
    { name: "Lamda", score: 1540 },
    { name: "Yoshi", score: 450 },
]
printLeaderboard(players);