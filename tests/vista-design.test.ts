import assert from "node:assert/strict";
import {test} from "node:test";
import {PlaneGeometry,Vector3} from "three";
import {galacticFrame} from "../app/galacticLight";
import {formationGeometry} from "../app/skyFormations";
import {vistaDesign} from "../app/vistaDesign";
import {stableSeed} from "../app/viewModel";

test("sky editions vary the whole disc and independently place companions in every family",()=>{
  const chart=956300646;
  const families=new Set<number>(),arms=new Set<number>(),angles=new Set<number>();
  const depths=Array.from({length:12},()=>[1,0]);
  const types=new Set<number>(),scales=new Set<number>(),spectra=new Set<number>();
  for(let i=0;i<512;i++){
    const seed=stableSeed(chart,3,"polar-archipelago","2026-01-29","night",i);
    const design=vistaDesign(chart,seed);
    const {family,depth,inclination,winding,thickness}=design;
    assert.deepEqual(design,vistaDesign(chart,seed));
    assert.ok(depth>=0&&depth<1&&thickness*.63<1);
    families.add(family);angles.add(inclination);arms.add(Math.sign(winding));
    const companion=design.companion;
    types.add(companion.family);
    scales.add(companion.scale);
    spectra.add(design.hueShift);
    assert.ok(companion.scale>0 && companion.scale<=.255 && companion.ratio>0 && companion.ratio<=1);
    assert.ok(companion.arms>=2 && companion.arms<=4 && Number.isInteger(companion.arms));
    if(companion.family===3){
      assert.ok(companion.bar>0);
      assert.equal(companion.arms,2);
    }else assert.equal(companion.bar,0);
    const range=depths[family];
    range[0]=Math.min(range[0],depth);
    range[1]=Math.max(range[1],depth);
    const {basis,satellite}=galacticFrame(chart,seed);
    for(const frame of [basis,satellite]){
      assert.ok(Math.abs(frame.determinant()-1)<1e-9);
      const identity=frame.clone().multiply(frame.clone().transpose());
      assert.ok(identity.elements.every((v,k)=>Math.abs(v-Number(k%4===0))<1e-9));
    }
    const direction=new Vector3(0,0,-1).applyMatrix3(satellite.transpose());
    assert.ok(direction.applyMatrix3(basis).y>.16);
  }
  assert.equal(families.size,12);
  assert.ok(depths.every(([min,max])=>min<.24&&max>.76));
  assert.equal(arms.size,2);
  assert.ok(angles.size>480);
  assert.deepEqual(types,new Set([0,1,2,3,4]));
  assert.ok(scales.size>480 && spectra.size>480);
});

test("deeper skies spread three atmospheric banks without reducing projected brush area",()=>{
  const design=vistaDesign(45,321);
  const shallow=formationGeometry(541,"night",false,{...design,depth:0});
  const deep=formationGeometry(541,"night",false,{...design,depth:1});
  for(const layer of [shallow,deep]){
    const guide=layer.getAttribute("guide");
    const inverse=Array.from({length:layer.instanceCount},(_,i)=>guide.getW(i));
    assert.ok(inverse.every((d,k)=>d>0&&(!k||d>=inverse[k-1])));
    assert.equal(new Set(inverse).size,3);
  }
  const near=deep.instanceCount-1;
  assert.ok(deep.getAttribute("guide").getW(near)>shallow.getAttribute("guide").getW(near));
  assert.equal(deep.getAttribute("guide").getW(0),shallow.getAttribute("guide").getW(0));
  const a=shallow.getAttribute("shape"),b=deep.getAttribute("shape");
  for(let i=0;i<deep.instanceCount;i++){
    assert.ok(Math.abs(a.getX(i)*a.getY(i)-b.getX(i)*b.getY(i))<1e-6);
    assert.ok(a.getY(i)<b.getY(i));
  }
  shallow.dispose();deep.dispose();
});

test("only the four transparent brush corners are omitted",()=>{
  const field=formationGeometry(13,"day",false);
  const plane=new PlaneGeometry(1,1,9,7);
  const baseline=plane.index!,points=plane.getAttribute("position");
  const expected:number[]=[];
  for(let i=0;i<baseline.count;i+=6){
    const cell=baseline.array.slice(i,i+6);
    const nearestX=Math.min(...Array.from(cell,j=>Math.abs(points.getX(j))));
    const nearestY=Math.min(...Array.from(cell,j=>Math.abs(points.getY(j))));
    if(Math.hypot(nearestX,nearestY)<=.5) expected.push(...cell);
  }
  assert.deepEqual(Array.from(field.index!.array),expected);
  field.dispose();plane.dispose();
});
