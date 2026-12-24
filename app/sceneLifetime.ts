import { Matrix4, Mesh, type Group, type Scene } from "three";

// Fleet groups are direct children of a scene. Their position, attitude
// and scale are final as soon as the heave / takeoff pose has been applied.
// Publish that transform once for launch anchors, crew, boats, wakes, lamps
// and all render passes. Rotors, rings and moving children update normally.
export function fleetTransforms(scene:Scene, roots:readonly Group[]) {
  const identity=new Matrix4();
  let direct=true;
  for(const root of roots){
    if(root.parent!==scene)continue;
    root.matrixAutoUpdate=false;
    root.matrixWorldAutoUpdate=false;
    for(const part of root.children) {
      if(!(part instanceof Mesh) || !part.geometry.userData.fleetPart || root.userData.rotor===part)continue;
      part.updateMatrix();
      part.matrixAutoUpdate=false;
      // The hull is drawn in the group's own coordinates. Scaled aircraft
      // still require their separate parent-to-model transformation.
      if(part.matrix.equals(identity)){
        part.matrixWorldAutoUpdate=false;
        part.matrixWorld=root.matrixWorld;
      }
    }
  }
  return {
    begin(){
      scene.matrixWorldAutoUpdate=true;
      scene.updateWorldMatrix(true,false);
      direct=scene.matrixWorld.equals(identity);
      scene.matrixWorldAutoUpdate=false;
    },
    publish(root:Group){
      if(root.parent!==scene)return;
      root.matrix.compose(root.position,root.quaternion,root.scale);
      if(direct)root.matrixWorld.copy(root.matrix);
      else root.matrixWorld.multiplyMatrices(scene.matrixWorld,root.matrix);
      root.matrixWorldNeedsUpdate=true;
    }
  };
}

/** All passes for this frame see the same poses. Re-enable the root only for
 * the explicit update, including its own transform. Descendant update flags
 * remain untouched. Three otherwise walks the whole tree once per pass. */
export function prepareSceneTransforms(scene: Scene) {
  scene.matrixWorldAutoUpdate = true;
  scene.updateMatrixWorld();
  scene.matrixWorldAutoUpdate = false;
}

/** Preserve an interpolation specified at 60 Hz over any display interval. */
export function frameGain(gain: number, seconds: number) {
  return 1 - Math.pow(1 - gain, seconds * 60);
}

/** Hold one GPU resource through brief interruptions. One timer per idle
 * interval also releases storage while presentation is paused. */
export function idleResource<T extends {dispose(): void}>(create: () => T, delayMs: number) {
  let item: T | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  function cancelRelease() {
    if (timer === undefined) return;
    clearTimeout(timer);
    timer = undefined;
  }
  function dispose() {
    cancelRelease();
    item?.dispose();
    item = undefined;
  }
  return {
    acquire() {
      cancelRelease();
      return item ??= create();
    },
    idle() {
      if (item && timer === undefined) timer = setTimeout(dispose, delayMs);
    },
    dispose,
  };
}
