import sbgn from './sbgn.mjs';

// Dispatches node shape functions either to sbgn shapes (that need the node itself)
// or to the regular cytoscape.js shapes (via the provided `fallback` that keeps
// the original call and arguments untouched).
const caller = {};

function getShape( render, node ){
  return render.nodeShapes[ render.getNodeShape( node ) ];
}

caller.isSbgnShape = function( render, node ){
  return !!sbgn.sbgnShapes[ render.getNodeShape( node ) ];
};

// fallback: function() that performs the original draw call
caller.draw = function( context, node, imgObj, render, fallback ){
  if( caller.isSbgnShape( render, node ) ){
    getShape( render, node ).draw( context, node, imgObj );
  } else {
    fallback();
  }
};

// fallback: function() that performs the original intersectLine call
caller.intersectLine = function( node, x, y, render, fallback ){
  if( sbgn.isNodeShapeTotallyOverriden( render, node ) ){
    return getShape( render, node ).intersectLine( node, x, y );
  }

  return fallback();
};

// fallback: function() that performs the original checkPoint call
caller.checkPoint = function( x, y, node, threshold, render, fallback ){
  if( sbgn.isNodeShapeTotallyOverriden( render, node ) ){
    return getShape( render, node ).checkPoint( x, y, node, threshold );
  }

  return fallback();
};

export default caller;
