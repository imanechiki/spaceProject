export type EaseCurve = [number, number, number, number]

export const EASE_CURVE: EaseCurve = [0.25, 0.46, 0.45, 0.94]

export const variants = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: EASE_CURVE },
    },
  },
  line: {
    hidden: { scaleX: 0, originX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 0.6, ease: EASE_CURVE },
    },
  },
}
