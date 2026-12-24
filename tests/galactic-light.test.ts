import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { galacticFrame } from "../app/galacticLight";

test("the galactic plane and companion are stable world directions on an orthonormal chart",()=>{
  const angles = new Set<number>();
  for(let seed=0;seed<512;seed++){
    const {basis,satellite,phase}=galacticFrame(seed);
    assert.deepEqual(galacticFrame(seed),{basis,satellite,phase});
    assert.ok(phase>=0 && phase<=1);
    for(const matrix of [basis,satellite]){
      assert.ok(Math.abs(1-matrix.determinant())<1e-9);
      const unit=matrix.clone().multiply(matrix.clone().transpose());
      unit.elements.forEach((v,i)=>assert.ok(Math.abs(v-Number(i%4===0))<1e-9));
    }
    const centre=new Vector3(0,0,-1).applyMatrix3(basis.clone().transpose());
    const companion=new Vector3(0,0,-1).applyMatrix3(satellite.clone().transpose());
    assert.ok(centre.y>0 && centre.z<-.96);
    assert.ok(centre.angleTo(companion)>.25);
    assert.ok(companion.applyMatrix3(basis).y>.16);
    angles.add(basis.elements[1]);
  }
  assert.ok(angles.size>500);
});
