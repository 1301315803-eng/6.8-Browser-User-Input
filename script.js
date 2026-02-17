console.log("script started");

function startExample() {
    let numBoxes = prompt("how many boxes?");
    let numBadges = prompt("how many badges");
    let numhours =prompt("how many hours?");
    
    let isGold = numBoxes >= 100 || numBoxes >= 50 && numBadges >= 10 && numHours >= 25;

    alert("is gold status; " + isGold);
}