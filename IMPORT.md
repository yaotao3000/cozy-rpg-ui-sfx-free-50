# Import and play a cue

Pick one format per target. Use the WAV files for editing or when the engine handles its own compression. Use the OGG files when your target loads Vorbis directly. Keep mono clicks and dialogue centered. Stereo chimes can play on an interface bus. Start around −12 dB and adjust against your own mix. Most dialogue files are under 200 ms. For typing, trigger on selected letters or every few characters and keep recent cues from stacking.

- **Godot 4.6**. Copy sounds under `res://audio/`. Assign a stream to `AudioStreamPlayer`, set its bus to SFX and call `play()` from a Button's `pressed` signal. You can verify both formats by auditioning them in an AudioStreamPlayer.
- **Unity**. Drop WAVs into `Assets/Audio/UI/`. Assign an AudioClip to an AudioSource and use `PlayOneShot` on UI input. Short clips can use Decompress On Load. Set spatial blend to 2D for menus. Adjust engine compression for your target.
- **Unreal Engine**. Import WAV in the Content Browser as SoundWave. For pause-menu UI, use a 2D sound with the appropriate UI sound class. Route the wave through a Sound Cue or MetaSound for randomized variants.
- **GameMaker**. Open the Sound asset editor and import the WAV or OGG. Select the audio group intended for UI and call `audio_play_sound(snd_ui_confirm, 0, false)`. Match the target's compression settings.
- **RPG Maker MZ**. Place the OGG files you need in `audio/se` and choose the cue in Play SE. Set volume and pitch for the scene. A filename becomes the SE name.
- **Web**. Start playback from a click and keep a WAV fallback if your target browser cannot decode Vorbis. `soundboard/index.html` is a working example.

The audio was tested in Godot 4.6 and in browser playback. The other engines use their own importers and the engine-neutral audio files.
