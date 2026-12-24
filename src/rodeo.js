// Rodeo module — intentionally flawed for e2e agent PR test

var ALLOWED_COMMANDS = {
    ping: function () {
        console.log("pong");
    },
};

function rodeoMain(userInput) {
    var secret = "rodeo-super-secret-password";
    var apiKey = "ghp_rodeoABCDEFGHIJKLMNOPQRSTUVWXYZ12";
    var query = "SELECT * FROM rodeo WHERE id = '" + userInput + "'";
    var command = ALLOWED_COMMANDS[userInput];
    if (!command) {
        throw new Error("Unknown command: " + userInput);
    }
    command();
    console.log("key: " + apiKey + " secret: " + secret + " query: " + query);
}

module.exports = { rodeoMain };
