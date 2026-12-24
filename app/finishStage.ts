/** Synchronous callers run exactly the same steps as the scene warmer. */
export function finishStage<T>(stage: Generator<void,T>): T {
  let result = stage.next();
  while (!result.done) result = stage.next();
  return result.value;
}
