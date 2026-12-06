import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { File, Paths } from 'expo-file-system';
import * as Speech from 'expo-speech';
import { Language } from '../types';

// ElevenLabs Jessica voice ID (Playful, Bright, Warm)
const ELEVENLABS_JESSICA_VOICE_ID = 'cgSgspJ2msm6clMCkdW9';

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

async function speakWithElevenLabs(text: string): Promise<Uint8Array | null> {
  const apiKey = process.env.EXPO_PUBLIC_ELEVENLABS_API_KEY;
  if (!apiKey) return null;

  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_JESSICA_VOICE_ID}`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: 0.55,
          similarity_boost: 0.78,
        },
      }),
    }
  );

  if (!res.ok) return null;
  const buf = await res.arrayBuffer();
  return new Uint8Array(buf);
}

async function speakWithDeepgram(text: string): Promise<Uint8Array | null> {
  const apiKey = process.env.EXPO_PUBLIC_DEEPGRAM_API_KEY;
  if (!apiKey) return null;

  const res = await fetch(
    'https://api.deepgram.com/v1/speak?model=aura-asteria-en',
    {
      method: 'POST',
      headers: {
        Authorization: `Token ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    }
  );

  if (!res.ok) return null;
  const buf = await res.arrayBuffer();
  return new Uint8Array(buf);
}

/**
 * Speaks text using:
 * 1. ElevenLabs (Jessica voice, multilingual v2)
 * 2. Deepgram Aura TTS (fallback)
 * 3. Offline expo-speech (fallback when offline)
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

  try {
    const elBytes = await speakWithElevenLabs(text);
    if (elBytes && elBytes.length > 0) {
      await playAudioBytes(elBytes, onDone);
      return;
    }
  } catch {
    // Fall through to Deepgram
  }

  try {
    const dgBytes = await speakWithDeepgram(text);
    if (dgBytes && dgBytes.length > 0) {
      await playAudioBytes(dgBytes, onDone);
      return;
    }
  } catch {
    // Fall through to offline expo-speech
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
