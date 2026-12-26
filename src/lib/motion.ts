/** True when the visitor has asked their device for less movement. */
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
