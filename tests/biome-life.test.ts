import test from "node:test";
import assert from "node:assert/strict";
import { marineRegions } from "../app/marineRegions";
import { getSubsurfaceLifeProfile } from "../app/viewModel";
import { seaLifeMembers } from "../app/seaLifeBehavior";
import { wildlifeChoices, wildlifeMenu } from "../app/wildlifeFocus";

const expected = new Map([
  ["pelagic-island-arc", ["reef-shelf","Bigeye scad"]],
  ["western-tropical-passage", ["reef-shelf","Fusilier"]],
  ["equatorial-convergence", ["pelagic-deep","Mackerel"]],
  ["temperate-strait", ["temperate-channel","Mackerel"]],
  ["boreal-ice-gate", ["polar-shelf","Arctic cod"]],
  ["polar-archipelago", ["polar-shelf","Arctic cod"]],
  ["southern-ice-margin", ["polar-trench","Lanternfish"]],
  ["austral-research-corridor", ["glacial-sound","Silverfish"]],
]);

test("every campaign ground keeps complete schools, foragers and the correct bottom independent of its title", () => {
  assert.deepEqual(new Set(marineRegions.map(r=>r.id)), new Set(expected.keys()));
  for(const {id,climate,name} of marineRegions) {
    for(const season of ["winter","summer"]) for(const light of ["night","dawn","day","dusk"] as const) {
      for(const seed of [1,18,363,1394]) {
        const p=getSubsurfaceLifeProfile(climate,name,seed,id,season,light);
        assert.deepEqual(p,getSubsurfaceLifeProfile(climate,"unknown",seed,id,season,light));
        assert.deepEqual([p.key,p.fishLabel],expected.get(id));
        assert.equal(p.light,light);
        assert.equal(p.seabedY===null,["polar-trench","pelagic-deep"].includes(p.key));
        assert.ok(p.schoolCount>=160 && p.schoolCount<=324);
        assert.equal(p.schoolCount%p.schoolSize!,0);
        assert.ok(p.fishLength!>=.1 && p.fishLength!<=.35);
        const members=seaLifeMembers(p);
        assert.equal(members.length,p.solitaryCount+p.schoolCount);
        assert.equal(members.some(m=>m.kind==="ray"),p.key==="reef-shelf");
        assert.ok(members.some(m=>!m.school && m.kind==="fish"));
      }
    }
  }
});

test("a school expands to its own members, including when a fish is tapped directly", () => {
  for(const {id,climate,name} of marineRegions) {
    const profile=getSubsurfaceLifeProfile(climate,name,19,id);
    const choices=wildlifeChoices([],profile);
    assert.equal(new Set(choices.map(c=>c.name)).size,choices.length);
    const overview=wildlifeMenu(choices,-1);
    const schools=overview.filter(c=>c.group);
    assert.equal(schools.length,profile.schoolCount/profile.schoolSize!);
    assert.equal(overview.length,schools.length+profile.solitaryCount);
    for(const school of schools) {
      const open=wildlifeMenu(choices,school.index);
      const members=open.filter(c=>!c.group && c.groupId===school.groupId);
      assert.equal(members.length,school.count);
      assert.equal(open.length,overview.length+school.count);
      assert.deepEqual(wildlifeMenu(choices,members[0].index),open);
    }
  }
});
