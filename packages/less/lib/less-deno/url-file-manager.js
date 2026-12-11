/* eslint-disable no-unused-vars */
/**
 * @todo - remove top eslint rule when FileManagers have JSDoc type
 * and are TS-type-checked
 */

const isUrlRe = /^(?:https?:)?\/\//i;
import url from 'url';
let request;
import AbstractFileManager from '../less/environment/abstract-file-manager.js';
import logger from '../less/logger.js';

const UrlFileManager = function() {}
UrlFileManager.prototype = Object.assign(new AbstractFileManager(), {
    supports(filename, currentDirectory, options, environment) {
        return isUrlRe.test( filename ) || isUrlRe.test(currentDirectory);
    },

    loadFile(filename, currentDirectory, options, environment) {
        return new Promise((fulfill, reject) => {

            let urlStr = isUrlRe.test( filename ) ? filename : url.resolve(currentDirectory, filename);

			fetch(urlStr).then(function(response) {

	            if (response.ok) {
	                response.body().then(function(body) {
		                fulfill({ contents: body || '', filename: urlStr });
					});
	                return;
	            }
	            
	            response.text().then(function(errorText) {
		            if (response.status >= 400 && response.status <= 599) {
		                const message = response.status === 404
		                    ? `resource '${urlStr}' was not found\n`
		                    : `resource '${urlStr}' gave this Error:\n  ${errorMessage || response.statusText || response.status}\n`;
		                reject({ type: 'File', message : errorText });
		                return;				
		            }
		            if (response.status >= 300) {
		                reject({ type: 'File', message: `resource '${urlStr}' caused too many redirects` });
		                return;
		            }
		
		            reject({ type: 'File', message: errorMessage });
				});

				
			}, function(err) {
                reject({ type: 'Net', message : ("" + err) });
			});



            

        });
    }
});

export default UrlFileManager;
