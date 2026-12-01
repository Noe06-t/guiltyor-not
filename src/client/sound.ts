let ctx: AudioContext | null = null;

/**
 * Les navigateurs bloquent l'audio tant qu'aucun geste utilisateur n'a eu lieu
 * sur cette page précise. Appeler ceci depuis un vrai clic/tap débloque le son
 * pour la suite de la partie.
 */
export function unlockAudio(): void {
  const audio = getContext();
  void audio.resume();
}

function getContext(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && ctx?.state === 'suspended') {
        void ctx.resume();
      }
    });
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

let ambienceStarted = false;

/**
 * Murmure de salle très discret, en boucle, pour que le silence entre les
 * bips et le marteau ne paraisse pas mort. Appeler une seule fois après le
 * déblocage audio.
 */
export function startAmbience(): void {
  if (ambienceStarted) return;
  ambienceStarted = true;
  const audio = getContext();

  const duration = 4;
  const bufferSize = Math.floor(audio.sampleRate * duration);
  const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
  const data = buffer.getChannelData(0);
  let brown = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    brown = (brown + white * 0.02) / 1.02;
    data[i] = brown * 3.5;
  }

  const noise = audio.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;

  const bandpass = audio.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.value = 500;
  bandpass.Q.value = 0.4;

  const gain = audio.createGain();
  gain.gain.setValueAtTime(0, audio.currentTime);
  gain.gain.linearRampToValueAtTime(0.025, audio.currentTime + 2);

  noise.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(audio.destination);
  noise.start();
}

/** Court bip synthétisé pour accompagner un mot qui s'affiche. */
export function playBip(pitch: 'high' | 'low'): void {
  const audio = getContext();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.value = pitch === 'high' ? 740 : 220;

  const now = audio.currentTime;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.08, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.07);
}

const clipCache = new Map<string, HTMLAudioElement>();

/**
 * Joue un clip audio importé (dossier public/sounds-effects). Clone l'élément
 * à chaque appel pour pouvoir le rejouer même s'il n'est pas terminé.
 */
function playClip(src: string, volume = 1): void {
  let base = clipCache.get(src);
  if (!base) {
    base = new Audio(src);
    base.preload = 'auto';
    clipCache.set(src, base);
  }
  const instance = base.cloneNode(true) as HTMLAudioElement;
  instance.volume = volume;
  void instance.play();
}

/** Verdict "coupable" : le gong funèbre façon Undertaker. */
function playGuiltySting(): void {
  playClip('/sounds-effects/undertaker-bell.mp3');
}

/** Verdict "non coupable" : le clip "aww, so cute". */
function playNotGuiltySting(): void {
  playClip('/sounds-effects/aww-so-cute.mp3');
}

/** Joue l'effet sonore propre au verdict rendu. */
export function playVerdictSting(verdict: 'guilty' | 'not_guilty'): void {
  if (verdict === 'guilty') playGuiltySting();
  else playNotGuiltySting();
}

/** Petit extrait de "parlotte rapide" joué quand un avocat commence à plaider. */
export function playPleaSting(): void {
  playClip('/sounds-effects/fast-talking.mp3', 0.6);
}

/** Effet joué quand le joueur tape l'écran pour entrer dans la salle. */
export function playEntranceSting(): void {
  playClip('/sounds-effects/entrance-tap.mp3');
}

/**
 * Petit bruit de "tampon" sur le dossier à l'ouverture du jeu : léger
 * froissement de papier suivi d'un coup de tampon grave.
 */
export function playFolderOpen(): void {
  const audio = getContext();
  const now = audio.currentTime;

  const duration = 0.2;
  const bufferSize = Math.floor(audio.sampleRate * duration);
  const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    const decay = 1 - i / bufferSize;
    data[i] = (Math.random() * 2 - 1) * decay * 0.6;
  }

  const noise = audio.createBufferSource();
  noise.buffer = buffer;

  const highpass = audio.createBiquadFilter();
  highpass.type = 'highpass';
  highpass.frequency.value = 1200;

  const rustleGain = audio.createGain();
  rustleGain.gain.setValueAtTime(0.5, now);

  noise.connect(highpass);
  highpass.connect(rustleGain);
  rustleGain.connect(audio.destination);
  noise.start(now);

  const thump = audio.createOscillator();
  thump.type = 'sine';
  thump.frequency.setValueAtTime(110, now + 0.05);
  thump.frequency.exponentialRampToValueAtTime(55, now + 0.15);

  const thumpGain = audio.createGain();
  thumpGain.gain.setValueAtTime(0.0001, now + 0.05);
  thumpGain.gain.exponentialRampToValueAtTime(0.4, now + 0.06);
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

  thump.connect(thumpGain);
  thumpGain.connect(audio.destination);
  thump.start(now + 0.05);
  thump.stop(now + 0.2);
}
