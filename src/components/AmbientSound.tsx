import { useState, useRef, useEffect, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";

const AmbientSound = () => {
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ gains: GainNode[]; master: GainNode } | null>(null);

  const createForestSound = useCallback(() => {
    const ctx = new AudioContext();
    audioContextRef.current = ctx;
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const gains: GainNode[] = [];

    // Wind noise (filtered white noise)
    const bufferSize = ctx.sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.3;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = "lowpass";
    windFilter.frequency.value = 400;
    windFilter.Q.value = 0.5;

    const windGain = ctx.createGain();
    windGain.gain.value = 0.15;
    gains.push(windGain);

    noise.connect(windFilter).connect(windGain).connect(master);
    noise.start();

    // Rustling (higher filtered noise with LFO)
    const rustleNoise = ctx.createBufferSource();
    const rustleBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const rustleData = rustleBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      rustleData[i] = (Math.random() * 2 - 1) * 0.15;
    }
    rustleNoise.buffer = rustleBuffer;
    rustleNoise.loop = true;

    const rustleFilter = ctx.createBiquadFilter();
    rustleFilter.type = "bandpass";
    rustleFilter.frequency.value = 2000;
    rustleFilter.Q.value = 0.8;

    const rustleLFO = ctx.createOscillator();
    rustleLFO.frequency.value = 0.3;
    const rustleLFOGain = ctx.createGain();
    rustleLFOGain.gain.value = 0.04;
    rustleLFO.connect(rustleLFOGain);

    const rustleGain = ctx.createGain();
    rustleGain.gain.value = 0.06;
    rustleLFOGain.connect(rustleGain.gain);
    gains.push(rustleGain);

    rustleNoise.connect(rustleFilter).connect(rustleGain).connect(master);
    rustleNoise.start();
    rustleLFO.start();

    // Deep drone (very subtle)
    const drone = ctx.createOscillator();
    drone.type = "sine";
    drone.frequency.value = 80;
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.03;
    gains.push(droneGain);
    drone.connect(droneGain).connect(master);
    drone.start();

    nodesRef.current = { gains, master };
    setReady(true);
  }, []);

  const toggle = useCallback(() => {
    if (!audioContextRef.current) {
      createForestSound();
      setPlaying(true);
      // Fade in after creation
      setTimeout(() => {
        if (nodesRef.current) {
          nodesRef.current.master.gain.linearRampToValueAtTime(
            1,
            audioContextRef.current!.currentTime + 1.5
          );
        }
      }, 100);
      return;
    }

    const ctx = audioContextRef.current;
    const master = nodesRef.current?.master;
    if (!master) return;

    if (playing) {
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
      setPlaying(false);
    } else {
      if (ctx.state === "suspended") ctx.resume();
      master.gain.linearRampToValueAtTime(1, ctx.currentTime + 1);
      setPlaying(true);
    }
  }, [playing, createForestSound]);

  useEffect(() => {
    return () => {
      audioContextRef.current?.close();
    };
  }, []);

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full flex items-center justify-center glass-card transition-all duration-300 hover:scale-110 group"
      aria-label={playing ? "Mute ambient sound" : "Play ambient sound"}
      title={playing ? "Mute forest ambience" : "Play forest ambience"}
    >
      {playing ? (
        <Volume2 className="w-5 h-5 text-emerald group-hover:scale-110 transition-transform" />
      ) : (
        <VolumeX className="w-5 h-5 text-muted-foreground group-hover:text-emerald transition-colors" />
      )}
      {playing && (
        <span className="absolute inset-0 rounded-full animate-ping opacity-20 bg-emerald" />
      )}
    </button>
  );
};

export default AmbientSound;
