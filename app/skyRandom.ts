import {seededRandom,stableSeed} from "./viewModel";

// Keep both independent 32-bit input words through the draw. A collision
// in a decoration seed must not duplicate an entire system. Namespace
// constants separate streams without hashing the pair down to one word.
export function skyRandom(chart:number,sky:number,stream:string,index=0){
  const a=seededRandom(chart^stableSeed("a",stream,index));
  const b=seededRandom(sky^stableSeed("b",stream,index));
  return ()=>{
    const sum=a()+b();
    return sum>=1?sum-1:sum;
  };
}
