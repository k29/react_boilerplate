// More info on Webpack's Node API here: https://webpack.js.org/api/node/
// Allowing console calls below since this is a build file.
/* eslint-disable no-console */
import webpack from 'webpack';
import config from '../webpack.config.prod';
import {chalkError, chalkSuccess, chalkWarning, chalkProcessing} from './chalkConfig';

process.env.NODE_ENV = 'production'; // this assures React is built in prod mode and that the Babel dev config doesn't apply.

console.log(chalkProcessing('Generating minified bundle. This will take a moment...'));

webpack(config).run((error, stats) => {
  if (error) {
    console.log(chalkError(error));
    process.exitCode = 1;
    return;
  }

  if (stats.hasErrors()) {
    console.log(chalkError(stats.toString({colors: true, errors: true, errorDetails: true})));
    process.exitCode = 1;
    return;
  }

  if (stats.hasWarnings()) {
    console.log(chalkWarning(stats.toString({colors: true, warnings: true})));
  }

  console.log(stats.toString({colors: true, chunks: false, modules: false}));
  console.log(chalkSuccess('Your app is compiled in production mode in /dist. It\'s ready to roll!'));
});
