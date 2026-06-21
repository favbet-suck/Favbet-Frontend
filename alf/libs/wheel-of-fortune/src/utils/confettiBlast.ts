import confetti, { Options } from 'canvas-confetti';

type OuterOptionsType = Record<string, number>;

const count = 200;
const defaults = {
  origin: { y: 0.7 }
};

const fire = (
  particleRatio: number,
  opts: Options
): Promise<undefined> | null =>
  confetti({
    ...defaults,
    ...opts,
    particleCount: Math.floor(count * particleRatio)
  });

export const confettiBlast = (options: OuterOptionsType = {}): void => {
  const {
    spread1 = 26,
    startVelocity1 = 55,
    spread2 = 60,
    spread3 = 100,
    decay3 = 0.91,
    scalar3 = 0.8,
    spread4 = 120,
    startVelocity4 = 25,
    decay4 = 0.92,
    scalar4 = 1.2,
    spread5 = 120,
    startVelocity5 = 45
  } = options;

  fire(0.25, {
    spread: spread1,
    startVelocity: startVelocity1
  });
  fire(0.2, {
    spread: spread2
  });
  fire(0.35, {
    spread: spread3,
    decay: decay3,
    scalar: scalar3
  });
  fire(0.1, {
    spread: spread4,
    startVelocity: startVelocity4,
    decay: decay4,
    scalar: scalar4
  });
  fire(0.1, {
    spread: spread5,
    startVelocity: startVelocity5
  });
};
