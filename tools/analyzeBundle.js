import webpack from 'webpack';
import {BundleAnalyzerPlugin} from 'webpack-bundle-analyzer';
import config from '../webpack.config.prod';

config.plugins.push(new BundleAnalyzerPlugin());

process.env.NODE_ENV = 'production';

const compiler = webpack(config);

compiler.run((error, stats) => {
  if (error) {
    throw error;
  }

  if (stats.hasErrors()) {
    console.error(stats.toString({colors: true, errors: true})); // eslint-disable-line no-console
    process.exitCode = 1;
    return;
  }

  console.log(stats.toString({colors: true})); // eslint-disable-line no-console
});
