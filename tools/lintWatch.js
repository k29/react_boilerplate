var spawn = require('child_process').spawn;
var watch = require('fs').watch;
var path = require('path');

var eslint = path.resolve(__dirname, '../node_modules/.bin/eslint');
var args = ['webpack.config.dev.js', 'webpack.config.prod.js', 'src', 'tools'];
var child = null;
var queued = false;

function run() {
  if (child) {
    queued = true;
    child.kill();
    return;
  }

  queued = false;
  child = spawn(eslint, args, {stdio: 'inherit'});
  child.on('exit', function () {
    child = null;
    if (queued) run();
  });
}

function watchTarget(target) {
  watch(target, {recursive: true}, function () {
    run();
  });
}

run();
watchTarget(path.resolve(__dirname, '../src'));
watchTarget(path.resolve(__dirname, '../tools'));
watchTarget(path.resolve(__dirname, '../webpack.config.dev.js'));
watchTarget(path.resolve(__dirname, '../webpack.config.prod.js'));
