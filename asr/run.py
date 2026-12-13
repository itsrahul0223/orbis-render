from faster_whisper import WhisperModel
m=WhisperModel('small',compute_type='int8')
seg,_=m.transcribe('asr/voice.mp3',language='hi',word_timestamps=True)
for s in seg:
    print('SEG %.2f %.2f %s'%(s.start,s.end,s.text.strip()))
    print('W '+' '.join('%s@%.2f'%(w.word.strip(),w.start) for w in s.words))
