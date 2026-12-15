const isNumber = require("is-number");
const ms = require("ms");
function describe(value) {
  return isNumber(value) ? `number ${value}` : `not a number: ${value}`;
}
module.exports = { describe, oneMinute: ms("1m") };
