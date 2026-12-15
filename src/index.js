const _ = require("lodash");
const minimist = require("minimist");
module.exports = { args: minimist(process.argv.slice(2)), unique: (a) => _.uniq(a) };
