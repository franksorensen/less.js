import * as Mime from 'jsr:@geacko/deno-mimetypes'
import { getCharset } from 'jsr:@std/media-types/get-charset';

class SourceMapGeneratorFallback {
    addMapping(){}
    setSourceContent(){}
    toJSON(){
        return null;
    }
}

export default {
    encodeBase64: function encodeBase64(str) {
        const bytes = new TextEncoder().encode(str);
        return bytes.toBase64();
    },
    mimeLookup: function (filename) {
        try {
            let mimeMetaData = Mime.lookup(filename);
            return mimeMetaData.contentType();
        } catch (e) {
            return 'application/octet-stream';
        }
    },
    charsetLookup: function (mime) {
        try {
            return getCharset(mime);
        } catch (e) {
            return undefined;
        }
    },
    getSourceMapGenerator: function getSourceMapGenerator() {
        return SourceMapGeneratorFallback;
    }
};
