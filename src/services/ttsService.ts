import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { File, Paths } from 'expo-file-system';
import * as Speech from 'expo-speech';
import { Language } from '../types';

const TTS_TIMEOUT_MS = 2200;

let currentPlayer: AudioPlayer | null = null;

export function stopAllSpeech(): void {
  try {
    Speech.stop();
  } catch {
    // ignore
  }
  if (currentPlayer) {
    try {
      currentPlayer.pause();
      currentPlayer.remove();
    } catch {
      // ignore
    }
    currentPlayer = null;
  }
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs = TTS_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function playAudioBytes(bytes: Uint8Array, onFinish: () => void): Promise<void> {
  await setAudioModeAsync({
    playsInSilentMode: true,
  });

  const file = new File(Paths.cache, `pillsight_tts_${Date.now()}.mp3`);
  file.create({ overwrite: true });
  file.write(bytes);

  const player = createAudioPlayer(file.uri);
  currentPlayer = player;

  player.addListener('playbackStatusUpdate', (status) => {
    if (status.didJustFinish) {
      try {
        player.remove();
      } catch {
        // ignore
      }
      if (currentPlayer === player) {
        currentPlayer = null;
      }
      onFinish();
    }
  });

  player.play();
}

async function speakWithDeepgram(text: string): Promise<Uint8Array | null> {
  const apiKey = process.env.EXPO_PUBLIC_DEEPGRAM_API_KEY;
  if (!apiKey) return null;

  const res = await fetchWithTimeout(
    'https://api.deepgram.com/v1/speak?model=aura-asteria-en',
    {
      method: 'POST',
      headers: {
        Authorization: `Token ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    },
    TTS_TIMEOUT_MS
  );

  if (!res.ok) return null;
  const buf = await res.arrayBuffer();
  return new Uint8Array(buf);
}

/**
 * Speaks text using:
 * 1. Deepgram Aura TTS (English only, 2.2s timeout)
 * 2. Native expo-speech (instant Urdu ur-PK for Urdu/Roman Urdu, or en-US fallback when offline)
 */
export async function speakWithBestVoice(
  text: string,
  language: Language,
  onDone: () => void
): Promise<void> {
  stopAllSpeech();
  if (!text.trim()) {
    onDone();
    return;
  }

  // Deepgram aura-asteria-en is English-only; use it for English, and native ur-PK for Urdu
  if (language === 'en') {
    try {
      const dgBytes = await speakWithDeepgram(text);
      if (dgBytes && dgBytes.length > 0) {
        await playAudioBytes(dgBytes, onDone);
        return;
      }
    } catch {
      // Fall through to offline expo-speech within 2.2s
    }
  }

  try {
    const speechLang = language === 'en' ? 'en-US' : 'ur-PK';
    Speech.speak(text, {
      language: speechLang,
      rate: 0.88,
      onDone,
      onStopped: onDone,
      onError: onDone,
    });
  } catch {
    onDone();
  }
}
