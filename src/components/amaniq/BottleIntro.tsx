import { useEffect } from "react";

const INTRO_DURATION = 0;

type BottleIntroProps = { onFinish: () => void };

/** Intro désactivée : la page d'accueil (titre AMANIQ + intro de la solution) s'affiche directement. */
export function BottleIntro({ onFinish }: BottleIntroProps) {
  useEffect(() => {
    onFinish();
  }, [onFinish]);
  return null;
}

export { INTRO_DURATION };