export type CameraFocus = 'judge' | 'plaintiff' | 'defense';

export type Scene = {
  focusOn: (focus: CameraFocus) => void;
  slamGavel: (onImpact: () => void) => void;
  reactCrowd: (outcome: 'clap' | 'disappointed') => void;
  playEntrance: (onDone: () => void) => void;
};

export function createScene(): Scene {
  const sceneWrap = document.getElementById('scene-wrap') as HTMLElement;
  const flash = document.getElementById('scene-flash') as HTMLElement;
  const photoJudge = document.getElementById('photo-judge') as HTMLImageElement;
  const photoPlaintiff = document.getElementById('photo-plaintiff') as HTMLImageElement;
  const photoDefense = document.getElementById('photo-defense') as HTMLImageElement;

  const photos: Record<CameraFocus, HTMLImageElement> = {
    judge: photoJudge,
    plaintiff: photoPlaintiff,
    defense: photoDefense,
  };

  return {
    focusOn: (focus) => {
      for (const key of Object.keys(photos) as CameraFocus[]) {
        photos[key].classList.toggle('active', key === focus);
      }
    },
    slamGavel: (onImpact) => {
      setTimeout(() => {
        onImpact();
        sceneWrap.classList.add('shake');
        setTimeout(() => sceneWrap.classList.remove('shake'), 260);
      }, 260);
    },
    reactCrowd: (outcome) => {
      flash.classList.remove('flash--clap', 'flash--disappointed');
      void flash.offsetWidth; // restart the CSS animation even if the same state repeats
      flash.classList.add(outcome === 'clap' ? 'flash--clap' : 'flash--disappointed');
      setTimeout(() => {
        flash.classList.remove('flash--clap', 'flash--disappointed');
      }, 1200);
    },
    playEntrance: (onDone) => {
      sceneWrap.classList.add('scene--entered');
      setTimeout(onDone, 1000);
    },
  };
}
