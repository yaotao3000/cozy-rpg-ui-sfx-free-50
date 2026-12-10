# Cozy & RPG UI SFX · 50 Free Sounds

Fifty short game UI sounds under MIT. Each cue comes as 48 kHz 16-bit PCM WAV and 48 kHz Vorbis OGG. Use them for wooden button taps, page turns, inventory, coin trades, quest rewards and dialogue.

[Play the 50 sounds in your browser](https://small-hours-assets.vercel.app/assets/cozy-rpg-ui-sfx/soundboard.html) · [Download the release ZIP](https://github.com/yaotao3000/cozy-rpg-ui-sfx-free-50/releases/latest)

Unzip and open `soundboard/index.html` to play every sound offline. Click a category or search for `wood`, `coin` or `harp`. The trace marks the current playback position. Match the stems in `wav/` and `ogg/` when switching formats. `manifest.json` lists each cue's ID, duration, channel layout and file paths. The pack contains five sounds from each of ten categories.

## Import a sound

- **Godot**. Drag the WAV or OGG into the project, assign it to an `AudioStreamPlayer` and call `play()` from a Button signal. Select an SFX bus and keep interface sounds centered.
- **Unity**. Import a WAV as an AudioClip. Use `PlayOneShot` on a 2D AudioSource. Use Decompress On Load for short menus when it suits the memory budget.
- **Unreal**. Import the WAV as a SoundWave. Trigger it through a 2D sound or a UI sound class. Use a Sound Cue or MetaSound when you need variant selection and gain control.
- **GameMaker**. Add a Sound asset for a WAV or OGG. Trigger `audio_play_sound(snd_confirm, 0, false)` from the confirm action.

See [the import guide](IMPORT.md) for more detail. Load the clips once where possible. Trigger a dialogue cue every few characters and keep repeated playback from stacking at full volume.

## Complete editions on itch.io

| Pack | What it adds | Price |
| --- | --- | --- |
| [Complete Pro Suite](https://yaotao3000.itch.io/small-hours-indie-rpg-starter-suite-ui-icons-sfx-fonts) | 5,600+ files across all four packs. [Free 4-in-1 RPG Starter Pack](https://yaotao3000.itch.io/small-hours-indie-rpg-starter-suite-ui-icons-sfx-fonts) includes one free ZIP. | $9.90 (save 40%) |
| [Cozy & RPG UI SFX](https://yaotao3000.itch.io/rpg-status-effect-icons) | 250 sounds, 25 per category, plus the Godot demo | $3.90 |
| [Complete RPG Game UI Kit](https://yaotao3000.itch.io/crafting-recipe-ui-icons) | Six UI themes with PNG, SVG and native Godot resources | $3.90 |
| [500 Vector RPG Icons](https://yaotao3000.itch.io/inventory-filter-icons) | 500 icon designs with editable SVGs and three palettes | $4.90 |
| [Dispatch UI](https://yaotao3000.itch.io/dispatch-ui) | 30 menu styles with PNG, SVG and a Godot project | $4.90 |

## License and production

This distribution's audio, code and documentation are covered by [MIT](LICENSE). It contains the 50 selected free sound designs. itch.io downloads carry their own terms.

The sounds come from deterministic digital signal processing. A seeded renderer combines damped modes, string and pipe voices and filtered noise. AI assisted the synthesis code, soundboard and documentation. The audio contains no voice synthesis or third-party recordings.
