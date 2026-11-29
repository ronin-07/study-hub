export function AulenoMark({ size = 21, plain = false }: { size?: number; plain?: boolean }) {
  return <span className={plain ? 'brand-symbol-plain' : 'brand-mark'} aria-hidden="true">
    <img className="brand-symbol" src="/brand/auleno-mark.svg" alt="" width={size} height={size}/>
    <img className="brand-symbol-reversed" src="/brand/auleno-mark-reversed.svg" alt="" width={size} height={size}/>
  </span>;
}
