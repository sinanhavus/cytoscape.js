// Hooks for SBGN (sbgnviz) support, ported from the iVis-at-Bilkent fork.
// This object is exposed as `cytoscape.sbgn` and is filled in by sbgnviz.js.
// The defaults below keep core behaviour unchanged when nothing is registered.
const sbgn = {
  // map of shape name -> truthy for node shapes defined by sbgnviz
  sbgnShapes: {},

  // called when node shapes are registered, sbgnviz replaces it to add its shapes
  registerSbgnNodeShapes: function(){},

  // true if the shape of the node handles its own draw/intersect/checkPoint (incl. multimers, infoboxes)
  isNodeShapeTotallyOverriden: function(){ return false; },

  isMultimer: function(){ return false; },

  isActive: function(){ return false; }
};

export default sbgn;
