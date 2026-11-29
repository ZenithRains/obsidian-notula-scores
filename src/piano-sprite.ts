import {
  decodeBase64Audio,
  decodePianoSpriteBackend,
  getCachedPianoSpriteBackend,
  type LoadSampledPiano,
} from 'notula/obsidian';
import spriteBase64 from 'virtual:piano-sprite-base64';

export const loadSampledPiano: LoadSampledPiano = async (ctx, options) => {
  if (options?.signal?.aborted) {
    throw new Error('Piano sprite loading aborted');
  }
  const cached = getCachedPianoSpriteBackend(ctx);
  if (cached) return cached;

  // Lazily decode the bundled base64 MP3 sprite only on first Play click.
  // The decoded AudioBuffer is cached per AudioContext in a WeakMap, so the
  // transient Uint8Array is immediately eligible for GC after decodeAudioData.
  const backend = await decodePianoSpriteBackend(ctx, decodeBase64Audio(spriteBase64));
  if (options?.signal?.aborted) {
    throw new Error('Piano sprite loading aborted');
  }
  return backend;
};
