# Gemini returns a full WAV (header + audio + trailing metadata); keep only the "data" chunk, trim, join.
import wave, struct, subprocess, numpy as np
CUT = {0: (16.5, 121.0)}  # part00: model read the voice spec aloud, then repeated the last paragraph
out = []
for i in range(8):
    w = wave.open(f"tts/out/part{i:02d}.wav"); b = w.readframes(w.getnframes())
    if b[:4] == b"RIFF":
        p = 12
        while b[p:p+4] != b"data": n = struct.unpack("<I", b[p+4:p+8])[0]; p += 8 + n + (n & 1)
        n = struct.unpack("<I", b[p+4:p+8])[0]; b = b[p+8:p+8+n]
    a = np.frombuffer(b[:len(b)//2*2], np.int16).copy()
    s, e = CUT.get(i, (0, len(a)/24000)); a = a[int(s*24000):int(e*24000)]
    f = min(240, len(a)//2); r = np.linspace(0, 1, f); a[:f] = a[:f]*r; a[-f:] = a[-f:]*r[::-1]
    print(i, round(len(a)/24000, 1), "peak", int(np.abs(a.astype(int)).max()))
    out += [a, np.zeros(int(0.35*24000), np.int16)]
o = wave.open("voice_clean.wav", "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(24000); o.writeframes(np.concatenate(out).tobytes()); o.close()
subprocess.run("ffmpeg -v error -y -i voice_clean.wav -b:a 192k voice.mp3", shell=True, check=True)
