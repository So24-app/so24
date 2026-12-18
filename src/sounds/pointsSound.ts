// Two quick rising notes, like picking up an item in a video game. The sound is made in the
// browser instead of played from a file, so it starts at once even when tapping fast.
const notes = [
  { frequency: 880, start: 0, duration: 0.07 },
  { frequency: 1320, start: 0.06, duration: 0.16 },
];
const volume = 0.25;

let audioContext: AudioContext | null = null;

export function playPointsSound() {
  try {
    // Browsers only allow sound after a tap, so this waits for the first one
    audioContext ??= new AudioContext();

    if (audioContext.state !== "running") {
      audioContext.resume().catch(logError);
    }

    for (const note of notes) {
      playNote(audioContext, note);
    }
  } catch (error) {
    logError(error);
  }
}

function playNote(
  context: AudioContext,
  { frequency, start, duration }: (typeof notes)[number]
) {
  const startTime = context.currentTime + start;
  const endTime = startTime + duration;
  const gain = context.createGain();
  const oscillator = context.createOscillator();

  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, endTime);
  oscillator.type = "triangle";
  oscillator.frequency.value = frequency;

  oscillator.connect(gain).connect(context.destination);
  oscillator.start(startTime);
  oscillator.stop(endTime);
}

function logError(error: unknown) {
  console.error("Points sound failed:", error);
}
