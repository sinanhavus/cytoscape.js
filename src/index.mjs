import * as is from './is.mjs';
import Core from './core/index.mjs';
import extension from './extension.mjs';
import Stylesheet from './stylesheet.mjs';
import version from './version.mjs';
import { warnings } from './util/index.mjs';
import baseNodeShapesImpl from './extensions/renderer/base/node-shapes.mjs';
import CanvasExportImpl from './extensions/renderer/canvas/export-image.mjs';
import * as math from './math.mjs';
import styleProperties from './style/properties.mjs';
import sbgn from './sbgn.mjs';

let cytoscape = function( options ){
  // if no options specified, use default
  if( options === undefined ){
    options = {};
  }

  // create instance
  if( is.plainObject( options ) ){
    return new Core( options );
  }

  // allow for registration of extensions
  else if( is.string( options ) ){
    return extension.apply( extension, arguments );
  }
};

// e.g. cytoscape.use( require('cytoscape-foo'), bar )
cytoscape.use = function( ext ){
  let args = Array.prototype.slice.call( arguments, 1 ); // args to pass to ext

  args.unshift( cytoscape ); // cytoscape is first arg to ext

  ext.apply( null, args );

  return this;
};

cytoscape.warnings = function(bool){
  return warnings(bool);
};

// replaced by build system
cytoscape.version = version;

// expose public apis (mostly for extensions)
cytoscape.stylesheet = cytoscape.Stylesheet = Stylesheet;

// expose these apis for sbgnviz
cytoscape.baseNodeShapes = baseNodeShapesImpl.nodeShapes;
// module namespaces are read-only but sbgnviz extends math, so expose a mutable copy
cytoscape.math = Object.assign( {}, math );
cytoscape.styleProperties = styleProperties;
cytoscape.sbgn = sbgn;

// optional peer dependency for svg export, set with `cytoscape.canvas2svg = C2S`
Object.defineProperty( cytoscape, 'canvas2svg', {
  get: function(){ return CanvasExportImpl.canvas2svg; },
  set: function( C2S ){ CanvasExportImpl.canvas2svg = C2S; }
} );

export default cytoscape;
