/* eslint-disable */
var exec = require('child_process').exec;

exec('node -v', function (err, stdout) {
  if (err) throw err;

  var parts = String(stdout).trim().replace(/^v/, '').split('.').map(Number);
  var major = parts[0] || 0;
  var minor = parts[1] || 0;
  var patch = parts[2] || 0;
  var belowToolchain = major < 22 ||
    (major === 22 && (minor < 22 || (minor === 22 && patch < 3)));

  if (belowToolchain) {
    throw new Error('Please use Node.js 22.22.3 or greater.');
  }
});
