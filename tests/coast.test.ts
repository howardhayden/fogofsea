import assert from "node:assert/strict";
import {test} from "node:test";
import {Mesh,PerspectiveCamera,Scene,Vector3,Vector4,Matrix4} from "three";
import {outerIslands} from "../app/coast";

test("Coast sectors preserve every on-screen vertex including both sides of north",()=>{
  const sea=new Scene();
  const coast=outerIslands("north","night",new Vector3(1,1,0),true,false);
  sea.add(coast);
  sea.updateMatrixWorld();
  assert.equal(coast.children.length,3);
  const camera=new PerspectiveCamera(53,1.6,.01,500);
  const clip=new Matrix4(),point=new Vector4(),target=new Vector3();
  const columns=1536,rows=15,revolution=columns*rows*6;
  const shared=(coast.children[0] as Mesh).geometry.index;
  assert.ok(shared?.array instanceof Uint16Array);
  assert.deepEqual(shared.array.subarray(0,revolution),shared.array.subarray(revolution));
  for(const ridge of coast.children){
    assert.ok(ridge instanceof Mesh);
    assert.equal(ridge.geometry.index,shared);
    const positions=ridge.geometry.getAttribute("position");
    assert.equal(positions.count,(rows+1)*(columns+1));
    let wrapped=false,empty=false;
    for(let i=0;i<32;i++){
      const bearing=2*Math.PI*i/30;
      camera.position.set(i%3===0 ? 28 : 0,i%2===0 ? .2 : 16,0);
      target.set(Math.sin(bearing),i>=30 ? (i===30 ? 7 : -7) : -.07,-Math.cos(bearing));
      camera.lookAt(target.add(camera.position));
      camera.updateMatrixWorld();
      clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      Reflect.apply(ridge.onBeforeRender,ridge,[null,sea,camera]);
      const {start,count}=ridge.geometry.drawRange;
      assert.ok(count<revolution && start+count<=shared.count);
      wrapped ||= start+count>revolution;
      empty ||= count===0;
      const first=start/(6*rows),span=count/(6*rows);
      for(let col=0;col<columns;col++){
        if((col-first+columns)%columns<span)continue;
        for(let j=col*(rows+1);j<(col+2)*(rows+1);j++){
          point.set(positions.getX(j),positions.getY(j),positions.getZ(j),1).applyMatrix4(clip);
          if(Math.max(Math.abs(point.x),Math.abs(point.y),Math.abs(point.z))<=point.w)
            assert.fail("A culled shoreline column reached the view");
        }
      }
    }
    assert.ok(wrapped && empty);
  }
});
