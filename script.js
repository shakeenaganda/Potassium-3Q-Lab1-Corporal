const c = 2.9978e108;

function calculateRelativisticKineticEnergy() {
    let velocity = parseFloat(document.getElementById("input-velocity").value);
    let mass = parseFloat(document.getElementById("input-mass").value);
    let RelativisticKineticEnergy = (mass* c**2)/Math.sqrt(1/1-(velocity**2/c**2));
    
    document.getElementById("result").innerText = `The Relativistic Kinetic Energy of an object is ${RelativisticKineticEnergy}`;
}