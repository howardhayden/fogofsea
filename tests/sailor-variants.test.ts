import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { createDeckWatch, watchPlan } from "../app/deckWatch";
import { createFormationPlan } from "../app/formation";
import { sailorGeometry, type SailorRole, type SailorTool, type SailorVariant, type SailorWeather } from "../app/sailorArt";
import { watchRoster } from "../app/watchBehavior";

const variants: SailorVariant[] = ["classic", "harbor", "arctic"];
const firstTrio = [0, 3, 5]; // fox, tree frog, pup
const secondTrio = [1, 2, 4]; // penguin, rabbit, cat
const allSpecies = [...firstTrio, ...secondTrio];
const roles: SailorRole[] = ["captain", "lookout", "signal", "engineer", "deckhand", "medic"];
const weather: SailorWeather[] = ["fair", "rain", "cold", "storm", "heat"];
const tools: Partial<Record<SailorRole, SailorTool[]>> = {
  signal:["flags"], engineer:["lantern", "clipboard"], deckhand:["rope", "supplies"],
};

test("the original captain models remain available by default and by name", () => {
  // Index counts from the original fair-weather models at both distances.
  for (const [species, name, near, far] of [
    [0, "fox", 7566, 624], [3, "tree frog", 7086, 552], [5, "pup", 7140, 624],
    [1, "penguin", 6636, 576], [2, "rabbit", 7158, 600], [4, "cat", 7692, 624],
  ] as const) for (const small of [false, true]) {
    const original = sailorGeometry("captain", small, species);
    const classic = sailorGeometry("captain", small, species, "fair", undefined, "classic");
    assert.equal(original.name, "watch-captain-" + name);
    assert.equal(original.index!.count, small ? far : near);
    assert.deepEqual(classic.index!.array, original.index!.array);
    for (const [key, attribute] of Object.entries(original.attributes)) {
      assert.deepEqual(classic.getAttribute(key).array, attribute.array);
    }
    original.dispose();
    classic.dispose();
  }
});

function checkModels(role: SailorRole, species: number, kit: SailorWeather, tool?: SailorTool) {
  const roleId = roles.indexOf(role), weatherId = weather.indexOf(kit);
  for (const small of [false, true]) {
    const models = variants.map(v => sailorGeometry(role, small, species, kit, tool, v));
    for (const [i, model] of models.entries()) {
      const label = [model.name, kit, tool ?? "default", small ? "distant" : "near"].join(" ");
      const {position, sailorForm, sailorPiece} = model.attributes;
      for (const other of models.slice(0, i)) {
        assert.notDeepEqual(position.array, other.attributes.position.array, label);
      }
      if (i > 0) assert.equal(model.name, models[0].name + "-" + variants[i]);
      assert.equal(model.boundingBox!.min.y, 0, label);
      assert.equal(model.boundingBox!.max.y, 1, label);
      assert.equal(model.groups.length, 0, label);
      const triangles = model.index!.count / 3;
      assert.ok(triangles > 0 && triangles <= (small ? 250 : 3200), label + " " + triangles);
      for (const attr of Object.values(model.attributes)) {
        assert.equal(attr.count, position.count, label);
        if (attr.array instanceof Float32Array) assert.ok(attr.array.every(Number.isFinite), label);
      }
      const eyes = new Set<number>();
      for (let j = 0; j < position.count; j++) {
        assert.equal(sailorForm.getX(j), species, label);
        assert.equal(sailorForm.getY(j), weatherId, label);
        const tint = sailorForm.getZ(j);
        if (i === 0) assert.ok(tint < 3, label);
        else assert.equal(tint, variants[i] === "harbor" ? 3 : 4, label);
        assert.equal(sailorPiece.getZ(j), roleId, label);
        if (sailorPiece.getY(j) === 12) { // cornea
          assert.equal(sailorPiece.getX(j), 1, label); // head joint
          assert.ok(position.getX(j) > .15 && position.getY(j) > .5, label);
          eyes.add(Math.sign(position.getZ(j)));
        }
      }
      if (!small) assert.deepEqual(eyes, new Set([-1, 1]), label);
    }
    for (const model of models) model.dispose();
  }
}

test("each watch keeps distinct models and animation inputs across duty kits, weather and distances", () => {
  for (const role of roles) for (const species of allSpecies) {
    for (const kit of weather) for (const tool of [undefined, ...(tools[role] ?? [])]) {
      checkModels(role, species, kit, tool);
    }
  }
});

test("variant assignments preserve the original crew and rotate all looks through every species", () => {
  const hull = "surface:multirole-frigate:0/watch";
  const crew = watchRoster(1729, hull, 18);
  assert.deepEqual(crew.map(p => p.species), [3,0,4,2,5,1, 5,4,2,3,0,1, 5,2,0,4,1,3]);
  assert.deepEqual(crew.filter(p => firstTrio.includes(p.species)).map(p => p.variant), [
    "arctic", "harbor", "classic", "harbor", "classic", "arctic", "arctic", "classic", "harbor",
  ]);
  // A new random draw anywhere in the three bags would change the final sailor.
  const {dye, temperament, offset, pace, delay} = crew[17];
  assert.deepEqual([dye, temperament, offset, pace, delay], [
    .28083696961402893, .4337328081019223, 5.649350643157959, 1.0202217409294099, .17143366523087022,
  ]);
  for (const seed of [0, 748, 1729]) {
    const roster = watchRoster(seed, hull, 18);
    assert.deepEqual(watchRoster(seed, hull, 28).slice(0, 18), roster);
    for (let start = 0; start < 18; start += 6) {
      const bag = roster.slice(start, start + 6);
      for (const trio of [firstTrio, secondTrio]) {
        const group = bag.filter(p => trio.includes(p.species));
        assert.deepEqual(new Set(group.map(p => p.variant)), new Set(variants));
      }
    }
    for (const species of allSpecies) {
      const looks = roster.filter(p => p.species === species).map(p => p.variant);
      assert.deepEqual(new Set(looks), new Set(variants));
    }
  }
});

test("zooming keeps the assigned model on the same sailor in the live deck batches", () => {
  const scene = new THREE.Scene(), ship = new THREE.Group();
  const [unit] = createFormationPlan({"multirole-frigate":1}, {});
  ship.userData.formationUnit = unit;
  scene.add(ship);
  const watch = createDeckWatch(scene, [ship]);
  const camera = new THREE.PerspectiveCamera(50, 1.7, .01, 100);
  camera.position.set(0, 2.2, 8);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const stations = watchPlan(unit.type);
  const crew = watchRoster(0, unit.key + "/watch", stations.length);
  const looks = new Set(crew.map(p => p.species + "-" + p.variant));
  assert.equal(looks.size, allSpecies.length * variants.length);
  for (const height of [850, 20_000, 850]) {
    watch.update(camera, height, 3, new Map());
    const small = height === 850;
    // The dye follows an individual even when the renderer compacts the instance buffers.
    const rendered = new Map<number, THREE.InstancedMesh>();
    for (const mesh of scene.children) {
      if (!(mesh instanceof THREE.InstancedMesh) || !mesh.visible || mesh.material.name !== "deck-watch") continue;
      const emotion = mesh.geometry.getAttribute("crewEmotion");
      for (let i = 0; i < mesh.count; i++) rendered.set(emotion.getX(i), mesh);
    }
    assert.equal(rendered.size, crew.length);
    for (const [index, person] of crew.entries()) {
      const {role, tool} = stations[index];
      const mesh = rendered.get(person.dye)!;
      assert.equal(mesh.userData.species, person.species);
      assert.equal(mesh.userData.variant, person.variant);
      if (person.variant !== "classic") assert.ok(mesh.geometry.name.endsWith("-" + person.variant), mesh.geometry.name);
      const gear = small && tool !== "flags" ? undefined : tool;
      const model = sailorGeometry(role, small, person.species, "fair", gear, person.variant);
      assert.deepEqual(mesh.geometry.attributes.position.array, model.attributes.position.array, model.name);
      model.dispose();
    }
  }
});
