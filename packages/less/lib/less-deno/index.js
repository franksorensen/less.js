import environment from './environment.js';
import FileManager from './file-manager.js';
import UrlFileManager from './url-file-manager.js';
import createFromEnvironment from '../less/index.js';
import lesscHelper from './lessc-helper.js';
import PluginLoader from './plugin-loader.js';
import defaultOptions from '../less/default-options.js';
import imageSize from './image-size.js';

import pkg from "../../package.json" with { type: "json" };

const less = createFromEnvironment(environment, [new FileManager(), new UrlFileManager()], pkg.version);

// allow people to create less with their own environment
less.createFromEnvironment = createFromEnvironment;
less.lesscHelper = lesscHelper;
less.PluginLoader = PluginLoader;
//less.fs = null;
less.FileManager = FileManager;
less.UrlFileManager = UrlFileManager;

// Set up options
less.options = defaultOptions();

// provide image-size functionality
imageSize(less.environment);

export default less;
