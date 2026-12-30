import { describe, it, afterEach } from 'mocha';
import { expect } from 'chai';
import cytoscape from '../../src/index.mjs';
import sbgn from '../../src/sbgn.mjs';
import nodeFcnCaller from '../../src/node-fcn-caller.mjs';
import BRp from '../../src/extensions/renderer/base/node-shapes.mjs';

describe('SBGN hooks (ported from the iVis fork)', function(){

  let originals = {
    sbgnShapes: sbgn.sbgnShapes,
    register: sbgn.registerSbgnNodeShapes,
    overriden: sbgn.isNodeShapeTotallyOverriden
  };

  afterEach(function(){
    sbgn.sbgnShapes = originals.sbgnShapes;
    sbgn.registerSbgnNodeShapes = originals.register;
    sbgn.isNodeShapeTotallyOverriden = originals.overriden;
  });

  it('is exposed on cytoscape and is inert by default', function(){
    expect( cytoscape.sbgn ).to.equal( sbgn );
    expect( cytoscape.baseNodeShapes ).to.equal( BRp.nodeShapes );
    expect( sbgn.isNodeShapeTotallyOverriden() ).to.be.false;
    expect( sbgn.isMultimer() ).to.be.false;
    expect( sbgn.isActive() ).to.be.false;
  });

  it('calls registerSbgnNodeShapes when node shapes are registered', function(){
    let called = 0;
    sbgn.registerSbgnNodeShapes = function(){ called++; };

    Object.create( BRp ).registerNodeShapes();

    expect( called ).to.equal( 1 );
  });

  it('uses the original (fallback) calls for regular shapes', function(){
    let render = { getNodeShape: () => 'rectangle', nodeShapes: {} };

    expect( nodeFcnCaller.intersectLine( {}, 0, 0, render, () => 'fallback' ) ).to.equal( 'fallback' );
    expect( nodeFcnCaller.checkPoint( 0, 0, {}, 0, render, () => 'fallback' ) ).to.equal( 'fallback' );

    let drawn = false;
    nodeFcnCaller.draw( {}, {}, null, render, () => { drawn = true; } );
    expect( drawn ).to.be.true;
  });

  it('dispatches to sbgn shapes with the node itself', function(){
    let calls = [];
    let node = { id: 'n' };
    let render = {
      getNodeShape: () => 'complex',
      nodeShapes: {
        complex: {
          draw: ( ctx, n, img ) => calls.push([ 'draw', n, img ]),
          intersectLine: ( n, x, y ) => [ x, y ],
          checkPoint: ( x, y, n, t ) => t === 3
        }
      }
    };

    sbgn.sbgnShapes = { complex: true };
    sbgn.isNodeShapeTotallyOverriden = () => true;

    nodeFcnCaller.draw( {}, node, 'img', render, () => { throw new Error('fallback used'); } );
    expect( calls ).to.deep.equal([ [ 'draw', node, 'img' ] ]);
    expect( nodeFcnCaller.intersectLine( node, 1, 2, render ) ).to.deep.equal([ 1, 2 ]);
    expect( nodeFcnCaller.checkPoint( 0, 0, node, 3, render ) ).to.be.true;
  });

});
