const less = () => matchMedia('(prefers-reduced-motion: reduce)');
/** True when the visitor has asked their device for less movement. */
export const calm = () => less().matches;
export function onCalmChange(tell: () => void) {
  const query = less();
  query.addEventListener('change', tell);
  return () => query.removeEventListener('change', tell);
}
