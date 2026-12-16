var xe = Object.defineProperty;
var Te = (p, t, e) => t in p ? xe(p, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : p[t] = e;
var c = (p, t, e) => Te(p, typeof t != "symbol" ? t + "" : t, e);
class $ {
  constructor() {
    c(this, "context", null);
    c(this, "isRunningInternal", !1);
    c(this, "isPausedInternal", !1);
  }
  async init(t) {
    this.context = t;
  }
  setCoresDirectory(t) {
    this.context && (this.context.assetBaseUrl = t);
  }
  setCanvas(t) {
    this.context && (this.context.canvas = t);
  }
  start() {
    this.isRunningInternal = !0, this.isPausedInternal = !1;
  }
  pause() {
    this.isPausedInternal = !0;
  }
  resume() {
    this.isPausedInternal = !1;
  }
  async stop() {
    this.isRunningInternal = !1, this.isPausedInternal = !1, await this.rawFlushSram();
  }
  async restart() {
    this.pause(), this.start();
  }
  async destroy() {
    await this.stop(), this.context = null;
  }
  // --- Safe Default Implementations (Overridden when natively supported) ---
  async rawSaveState(t) {
    var e;
    return (e = this.context) != null && e.debug && console.warn(
      `[BaseCoreBridge] Core "${this.id}" does not support save states.`
    ), null;
  }
  async rawLoadState(t, e) {
    var a;
    return (a = this.context) != null && a.debug && console.warn(
      `[BaseCoreBridge] Core "${this.id}" does not support loading save states.`
    ), !1;
  }
  async rawSetBios(t, e) {
  }
  rawReadMemory(t, e) {
    return null;
  }
  rawGetMemorySize() {
    return 0;
  }
  async rawGetSram() {
    return null;
  }
  async rawSetSram(t) {
    return !1;
  }
  async rawFlushSram() {
  }
  getSramPath() {
    return "";
  }
  rawGetOptions() {
    return [];
  }
  rawSetOption(t, e) {
  }
  rawSetCheat(t, e, a) {
  }
  rawResetCheats() {
  }
  rawGetDiscCount() {
    return 1;
  }
  async rawChangeDisc(t) {
    return !1;
  }
  rawSendButton(t, e, a) {
  }
  rawSendAxis(t, e, a) {
  }
  rawSetVolume(t) {
  }
  rawSetSpeed(t) {
  }
  rawGetFps() {
    return 60;
  }
  getCanvas() {
    var t;
    if (!((t = this.context) != null && t.canvas))
      throw new Error(
        `[BaseCoreBridge] Core "${this.id}" has no canvas bound.`
      );
    return this.context.canvas;
  }
}
const j = class j {
  static registerBuiltinCores() {
    this.registerCore({
      id: "play",
      name: "PlayStation 2 (Play!)",
      system: "ps2",
      family: "play",
      extensions: ["iso", "bin", "cso", "chd", "isz", "elf"],
      needsThreads: !0,
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "ppsspp",
      name: "Sony PlayStation Portable (PPSSPP)",
      system: "psp",
      family: "libretro",
      extensions: ["iso", "cso", "pbp", "elf", "prx"],
      needsThreads: !0,
      needsWebGL2: !0,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "azahar",
      name: "Nintendo 3DS (Azahar / Citra)",
      system: "3ds",
      family: "libretro",
      extensions: ["3ds", "3dsx", "cci", "cxi", "elf", "axf", "app", "cia"],
      needsThreads: !0,
      needsWebGL2: !0,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !0
      }
    }), this.registerCore({
      id: "desmume",
      name: "Nintendo DS (DeSmuME)",
      system: "nds",
      family: "libretro",
      extensions: ["nds", "bin"],
      needsWebGL2: !1,
      needsThreads: !0,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !0
      }
    }), this.registerCore({
      id: "melonds",
      name: "Nintendo DS (melonDS)",
      system: "nds",
      family: "libretro",
      extensions: ["nds", "bin"],
      needsWebGL2: !1,
      needsThreads: !0,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !0
      }
    }), this.registerCore({
      id: "dosbox_pure",
      name: "MS-DOS (DOSBox Pure)",
      system: "dos",
      family: "libretro",
      extensions: ["exe", "com", "bat", "dos", "zip", "iso", "cue"],
      needsThreads: !0,
      needsWebGL2: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !1,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "yabause",
      name: "Sega Saturn (Yabause)",
      system: "saturn",
      family: "libretro",
      extensions: ["iso", "cue", "bin", "chd", "m3u"],
      needsWebGL2: !0,
      needsThreads: !0,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "flycast",
      name: "Sega Dreamcast (Flycast)",
      system: "dc",
      family: "libretro",
      extensions: ["cdi", "gdi", "chd", "cue", "bin", "m3u"],
      needsWebGL2: !0,
      needsThreads: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "virtualjaguar",
      name: "Atari Jaguar (Virtual Jaguar)",
      system: "jaguar",
      family: "libretro",
      extensions: ["jag", "j64", "rom", "bin"],
      needsWebGL2: !1,
      needsThreads: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "puae",
      name: "Commodore Amiga (PUAE)",
      system: "amiga",
      family: "libretro",
      extensions: ["adf", "dms", "ipf", "hsp", "lha", "zip"],
      needsWebGL2: !1,
      needsThreads: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "vice_x64sc",
      name: "Commodore 64 (VICE x64sc)",
      system: "c64",
      family: "libretro",
      extensions: ["d64", "t64", "tap", "crt", "prg", "g64"],
      needsWebGL2: !1,
      needsThreads: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "freeintv",
      name: "Intellivision (FreeIntv)",
      system: "intellivision",
      family: "libretro",
      extensions: ["int", "bin", "rom"],
      needsWebGL2: !1,
      needsThreads: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "a5200",
      name: "Atari 5200 (a5200)",
      system: "atari5200",
      family: "libretro",
      extensions: ["a52", "bin", "rom"],
      needsWebGL2: !1,
      needsThreads: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "prosystem",
      name: "Atari 7800 (ProSystem)",
      system: "atari7800",
      family: "libretro",
      extensions: ["a78", "bin"],
      needsWebGL2: !1,
      needsThreads: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "same_cdi",
      name: "Philips CD-i (SAME CD-i)",
      system: "cdi",
      family: "emulatorjs",
      extensions: ["iso", "chd", "cue", "bin"],
      needsWebGL2: !1,
      needsThreads: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !0
      }
    }), this.registerCore({
      id: "mednafen_pcfx",
      name: "PC-FX (Mednafen PC-FX)",
      system: "pcfx",
      family: "libretro",
      extensions: ["cue", "chd", "iso", "bin"],
      needsWebGL2: !1,
      needsThreads: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "mednafen_psx_hw",
      name: "Sony PlayStation (Beetle PSX HW)",
      system: "psx",
      family: "libretro",
      extensions: ["iso", "bin", "cue", "chd", "pbp", "m3u"],
      needsThreads: !0,
      needsWebGL2: !0,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "fbneo",
      name: "Arcade (FinalBurn Neo)",
      system: "arcade",
      family: "libretro",
      extensions: ["zip", "7z"],
      needsWebGL2: !1,
      needsThreads: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "mame2003_plus",
      name: "Arcade (MAME 2003-Plus)",
      system: "arcade",
      family: "libretro",
      extensions: ["zip", "7z"],
      needsWebGL2: !1,
      needsThreads: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "ruffle",
      name: "Adobe Flash (Ruffle)",
      system: "flash",
      family: "ruffle",
      extensions: ["swf"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "nestopia",
      name: "Nintendo NES (Nestopia)",
      system: "nes",
      family: "libretro",
      extensions: ["nes", "fds", "unf"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "fceumm",
      name: "Nintendo NES (FCEUmm)",
      system: "nes",
      family: "libretro",
      extensions: ["nes", "fds", "unf"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "quicknes",
      name: "Nintendo NES (QuickNES)",
      system: "nes",
      family: "libretro",
      extensions: ["nes"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "snes9x",
      name: "Super Nintendo (Snes9x)",
      system: "snes",
      family: "libretro",
      extensions: ["smc", "sfc", "fig"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "snes9x2010",
      name: "Super Nintendo (Snes9x 2010)",
      system: "snes",
      family: "libretro",
      extensions: ["smc", "sfc"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "snes9x2005",
      name: "Super Nintendo (Snes9x 2005)",
      system: "snes",
      family: "libretro",
      extensions: ["smc", "sfc"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "snes9x2002",
      name: "Super Nintendo (Snes9x 2002)",
      system: "snes",
      family: "libretro",
      extensions: ["smc", "sfc"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "gambatte",
      name: "Game Boy / Color (Gambatte)",
      system: "gb",
      family: "libretro",
      extensions: ["gb", "gbc"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "gearboy",
      name: "Game Boy / Color (Gearboy)",
      system: "gb",
      family: "libretro",
      extensions: ["gb", "gbc"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "DoubleCherryGB",
      name: "Game Boy / Color 2P (DoubleCherryGB)",
      system: "gb",
      family: "libretro",
      extensions: ["gb", "gbc"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "tgbdual",
      name: "Game Boy / Color Link (TGB Dual)",
      system: "gb",
      family: "libretro",
      extensions: ["gb", "gbc"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "mgba",
      name: "Game Boy Advance (mGBA)",
      system: "gba",
      family: "libretro",
      extensions: ["gba"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "vba_next",
      name: "Game Boy Advance (VBA Next)",
      system: "gba",
      family: "libretro",
      extensions: ["gba"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "mednafen_vb",
      name: "Virtual Boy (Beetle VB)",
      system: "virtualboy",
      family: "libretro",
      extensions: ["vb", "vboy", "bin"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "mupen64plus_next",
      name: "Nintendo 64 (Mupen64Plus-Next)",
      system: "n64",
      family: "libretro",
      extensions: ["n64", "z64", "v64"],
      needsThreads: !0,
      needsWebGL2: !0,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "parallel_n64",
      name: "Nintendo 64 (ParaLLEl N64)",
      system: "n64",
      family: "libretro",
      extensions: ["n64", "z64", "v64"],
      needsThreads: !0,
      needsWebGL2: !0,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "love",
      name: "LÖVE (love.js)",
      system: "love",
      family: "love",
      extensions: ["love", "zip"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "genesis_plus_gx",
      name: "Sega Genesis / Mega Drive (Genesis Plus GX)",
      system: "genesis",
      family: "libretro",
      extensions: ["md", "smd", "gen", "bin"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "genesis_plus_gx_wide",
      name: "Sega Mega Drive Widescreen",
      system: "genesis",
      family: "libretro",
      extensions: ["md", "smd", "gen"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "picodrive",
      name: "Sega 32X / Genesis (PicoDrive)",
      system: "genesis",
      family: "libretro",
      extensions: ["32x", "md", "smd", "gen"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "clownmdemu",
      name: "Sega MD / CD (ClownMDEmu)",
      system: "genesis",
      family: "libretro",
      extensions: ["md", "smd", "gen", "bin"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "gearsystem",
      name: "Sega Master System / Game Gear (Gearsystem)",
      system: "mastersystem",
      family: "libretro",
      extensions: ["sms", "gg", "sg"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "pcsx_rearmed",
      name: "PlayStation (PCSX ReARMed)",
      system: "psx",
      family: "libretro",
      extensions: ["cue", "bin", "chd", "pbp", "m3u"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "mednafen_psx_hw",
      name: "Sony PlayStation (Beetle PSX HW)",
      system: "psx",
      family: "libretro",
      extensions: ["iso", "bin", "cue", "chd", "pbp", "m3u"],
      needsThreads: !0,
      needsWebGL2: !0,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !0,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "fbneo",
      name: "Arcade (FinalBurn Neo)",
      system: "arcade",
      family: "libretro",
      extensions: ["zip", "7z"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "fbalpha2012",
      name: "Arcade (FB Alpha 2012)",
      system: "arcade",
      family: "libretro",
      extensions: ["zip", "7z"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "fbalpha2012_cps1",
      name: "Arcade CPS-1 (FB Alpha 2012)",
      system: "arcade",
      family: "libretro",
      extensions: ["zip"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "fbalpha2012_cps2",
      name: "Arcade CPS-2 (FB Alpha 2012)",
      system: "arcade",
      family: "libretro",
      extensions: ["zip"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "fbalpha2012_neogeo",
      name: "Arcade Neo Geo (FB Alpha 2012)",
      system: "arcade",
      family: "libretro",
      extensions: ["zip"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "mame2000",
      name: "Arcade (MAME 2000)",
      system: "arcade",
      family: "libretro",
      extensions: ["zip"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "mame2003",
      name: "Arcade (MAME 2003)",
      system: "arcade",
      family: "libretro",
      extensions: ["zip"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "mame2003_plus",
      name: "Arcade (MAME 2003-Plus)",
      system: "arcade",
      family: "libretro",
      extensions: ["zip"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "dice",
      name: "Arcade (DICE)",
      system: "arcade",
      family: "libretro",
      extensions: ["zip"],
      capabilities: {
        saveStates: !1,
        sram: !1,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "tia",
      name: "Atari 2600 (Tia)",
      system: "atari2600",
      family: "libretro",
      extensions: ["a26", "bin"],
      capabilities: {
        saveStates: !0,
        sram: !1,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "handy",
      name: "Atari Lynx (Handy)",
      system: "lynx",
      family: "libretro",
      extensions: ["lnx"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "mednafen_lynx",
      name: "Atari Lynx (Beetle Lynx)",
      system: "lynx",
      family: "libretro",
      extensions: ["lnx"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "mednafen_pce_fast",
      name: "PC Engine / CD (Beetle PCE FAST)",
      system: "pce",
      family: "libretro",
      extensions: ["pce", "sgx", "cue", "chd", "ccd"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 5,
        pointer: !1
      }
    }), this.registerCore({
      id: "geargrafx",
      name: "PC Engine (Geargrafx)",
      system: "pce",
      family: "libretro",
      extensions: ["pce", "sgx"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "quasi88",
      name: "NEC PC-8800 (QUASI88)",
      system: "pc88",
      family: "libretro",
      extensions: ["d88", "t88"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "mednafen_ngp",
      name: "Neo Geo Pocket / Color (Beetle NeoPop)",
      system: "ngp",
      family: "libretro",
      extensions: ["ngp", "ngc"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "neocd",
      name: "SNK Neo Geo CD (NeoCD)",
      system: "neocd",
      family: "libretro",
      extensions: ["cue", "chd", "iso"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "mednafen_wswan",
      name: "WonderSwan / Color (Beetle Wonderswan)",
      system: "wswan",
      family: "libretro",
      extensions: ["ws", "wsc"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "tamalibretro",
      name: "Tamagotchi P1 (TamaLIBretro)",
      system: "tamagotchi",
      family: "libretro",
      extensions: ["bin"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "vice_x64",
      name: "Commodore 64 (VICE x64)",
      system: "c64",
      family: "libretro",
      extensions: ["d64", "t64", "prg", "crt", "tap"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "vice_x64sc",
      name: "Commodore 64 Accurate (VICE x64sc)",
      system: "c64",
      family: "libretro",
      extensions: ["d64", "t64", "prg", "crt"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "vice_x128",
      name: "Commodore 128 (VICE x128)",
      system: "c64",
      family: "libretro",
      extensions: ["d64", "d81", "prg"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "vice_xvic",
      name: "Commodore VIC-20 (VICE xvic)",
      system: "c64",
      family: "libretro",
      extensions: ["prg", "crt", "d64"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "vice_xplus4",
      name: "Commodore PLUS/4 (VICE xplus4)",
      system: "c64",
      family: "libretro",
      extensions: ["prg", "d64"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "vice_xpet",
      name: "Commodore PET (VICE xpet)",
      system: "c64",
      family: "libretro",
      extensions: ["prg", "d64"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "vice_xscpu64",
      name: "Commodore SuperCPU (VICE xscpu64)",
      system: "c64",
      family: "libretro",
      extensions: ["d64", "prg"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "gearcoleco",
      name: "ColecoVision (Gearcoleco)",
      system: "colecovision",
      family: "libretro",
      extensions: ["col", "bin", "cv"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "stella2014",
      name: "Atari 2600 (Stella 2014)",
      system: "atari2600",
      family: "libretro",
      extensions: ["a26", "bin"],
      capabilities: {
        saveStates: !0,
        sram: !1,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "smsplus",
      name: "Sega Master System / Game Gear (SMS Plus)",
      system: "sms",
      family: "libretro",
      extensions: ["sms", "gg", "sg"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "vecx",
      name: "Vectrex (vecx)",
      system: "vectrex",
      family: "libretro",
      extensions: ["vec", "bin"],
      capabilities: {
        saveStates: !0,
        sram: !1,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "opera",
      name: "3DO (Opera)",
      system: "3do",
      family: "libretro",
      extensions: ["iso", "chd", "cue"],
      needsWebGL2: !1,
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !0,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "freechaf",
      name: "Fairchild Channel F (FreeChaF)",
      system: "channelf",
      family: "libretro",
      extensions: ["chf", "bin"],
      capabilities: {
        saveStates: !0,
        sram: !1,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "o2em",
      name: "Magnavox Odyssey2 (O2EM)",
      system: "odyssey2",
      family: "libretro",
      extensions: ["bin"],
      capabilities: {
        saveStates: !0,
        sram: !1,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "theodore",
      name: "Thomson MO/TO (Theodore)",
      system: "thomson",
      family: "libretro",
      extensions: ["fd", "k7", "sap"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "x1",
      name: "Sharp X1 (X Millennium)",
      system: "x1",
      family: "libretro",
      extensions: ["2d", "2hd", "d88"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "minivmac",
      name: "Macintosh II (minivmac)",
      system: "mac",
      family: "libretro",
      extensions: ["dsk", "img"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !0
      }
    }), this.registerCore({
      id: "mu",
      name: "Palm OS (Mu)",
      system: "palmos",
      family: "libretro",
      extensions: ["prc", "pqa"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !0
      }
    }), this.registerCore({
      id: "numero",
      name: "TI-83 (Numero)",
      system: "ti83",
      family: "libretro",
      extensions: ["83p", "8xp"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "bk",
      name: "Elektronika BK-0010 (BK)",
      system: "bk",
      family: "libretro",
      extensions: ["bin"],
      capabilities: {
        saveStates: !0,
        sram: !1,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "galaksija",
      name: "Galaksija",
      system: "galaksija",
      family: "libretro",
      extensions: ["gtp"],
      capabilities: {
        saveStates: !0,
        sram: !1,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !0
      }
    }), this.registerCore({
      id: "m2000",
      name: "Philips P2000T (M2000)",
      system: "p2000",
      family: "libretro",
      extensions: ["cas"],
      capabilities: {
        saveStates: !0,
        sram: !1,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !0
      }
    }), this.registerCore({
      id: "pico8",
      name: "PICO-8 (Official Lexaloffle)",
      system: "pico8",
      family: "pico8",
      extensions: ["p8", "p8.png", "png"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !1,
        rewind: !1,
        variableSpeed: !1,
        maxPlayers: 8,
        pointer: !0
      }
    }), this.registerCore({
      id: "retro8",
      name: "PICO-8 (Retro8)",
      system: "pico8",
      family: "libretro",
      extensions: ["p8", "png", "p8.png"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "tic80",
      name: "TIC-80",
      system: "tic80",
      family: "libretro",
      extensions: ["tic"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "wasm4",
      name: "WASM-4",
      system: "wasm4",
      family: "libretro",
      extensions: ["wasm"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "ardens",
      name: "Arduboy (Ardens)",
      system: "arduboy",
      family: "libretro",
      extensions: ["hex"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "arduous",
      name: "Arduboy (Arduous)",
      system: "arduboy",
      family: "libretro",
      extensions: ["hex"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "jaxe",
      name: "CHIP-8 (JAXE)",
      system: "chip8",
      family: "libretro",
      extensions: ["ch8"],
      capabilities: {
        saveStates: !0,
        sram: !1,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "lowresnx",
      name: "LowRes NX",
      system: "lowresnx",
      family: "libretro",
      extensions: ["nx"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "uw8",
      name: "MicroW8",
      system: "microw8",
      family: "libretro",
      extensions: ["uw8"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "vaporspec",
      name: "VaporSpec",
      system: "vaporspec",
      family: "libretro",
      extensions: ["vaporspec"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "uzem",
      name: "Uzebox (Uzem)",
      system: "uzebox",
      family: "libretro",
      extensions: ["bin", "hex", "uze"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "chailove",
      name: "ChaiLove",
      system: "chailove",
      family: "libretro",
      extensions: ["chai", "chailove"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "lutro",
      name: "Lutro",
      system: "lutro",
      family: "libretro",
      extensions: ["lutro", "lua"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "scummvm",
      name: "ScummVM",
      system: "scummvm",
      family: "libretro",
      extensions: ["scummvm"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !0
      }
    }), this.registerCore({
      id: "prboom",
      name: "Doom (PrBoom)",
      system: "doom",
      family: "libretro",
      extensions: ["wad"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "tyrquake",
      name: "Quake (TyrQuake)",
      system: "quake",
      family: "libretro",
      extensions: ["pak"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "vitaquake2",
      name: "Quake II (vitaQuake 2)",
      system: "quake2",
      family: "libretro",
      extensions: ["pak"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "vitaquake2-rogue",
      name: "Quake II Ground Zero (vitaQuake 2)",
      system: "quake2",
      family: "libretro",
      extensions: ["pak"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "vitaquake2-xatrix",
      name: "Quake II The Reckoning (vitaQuake 2)",
      system: "quake2",
      family: "libretro",
      extensions: ["pak"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "vitaquake2-zaero",
      name: "Quake II Zaero (vitaQuake 2)",
      system: "quake2",
      family: "libretro",
      extensions: ["pak"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !0
      }
    }), this.registerCore({
      id: "ecwolf",
      name: "Wolfenstein 3D (ECWolf)",
      system: "ecwolf",
      family: "libretro",
      extensions: ["wl6", "n3d", "sod"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !0
      }
    }), this.registerCore({
      id: "nxengine",
      name: "Cave Story (NXEngine)",
      system: "cavestory",
      family: "libretro",
      extensions: ["exe", "doukutsu"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "xrick",
      name: "Rick Dangerous (XRick)",
      system: "xrick",
      family: "libretro",
      extensions: ["zip"],
      capabilities: {
        saveStates: !0,
        sram: !1,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "mrboom",
      name: "Mr.Boom Bomberman",
      system: "mrboom",
      family: "libretro",
      extensions: ["mrboom"],
      capabilities: {
        saveStates: !1,
        sram: !1,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 8,
        pointer: !1
      }
    }), this.registerCore({
      id: "jumpnbump",
      name: "Jump 'n Bump",
      system: "jumpnbump",
      family: "libretro",
      extensions: ["dat"],
      capabilities: {
        saveStates: !1,
        sram: !1,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 4,
        pointer: !1
      }
    }), this.registerCore({
      id: "anarch",
      name: "Anarch",
      system: "anarch",
      family: "libretro",
      extensions: ["anarch"],
      capabilities: {
        saveStates: !1,
        sram: !1,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "craft",
      name: "Minecraft (Craft)",
      system: "craft",
      family: "libretro",
      extensions: ["craft"],
      capabilities: {
        saveStates: !1,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !0
      }
    }), this.registerCore({
      id: "gong",
      name: "Gong Pong",
      system: "gong",
      family: "libretro",
      extensions: ["gong"],
      capabilities: {
        saveStates: !1,
        sram: !1,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 2,
        pointer: !1
      }
    }), this.registerCore({
      id: "2048",
      name: "2048",
      system: "2048",
      family: "libretro",
      extensions: ["2048"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "gw",
      name: "Game & Watch (GW)",
      system: "gw",
      family: "libretro",
      extensions: ["mgw"],
      capabilities: {
        saveStates: !0,
        sram: !0,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !0,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "gam4980",
      name: "GAM4980",
      system: "gam4980",
      family: "libretro",
      extensions: ["gam"],
      capabilities: {
        saveStates: !1,
        sram: !1,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "gme",
      name: "Game Music Emu",
      system: "gme",
      family: "libretro",
      extensions: ["nsf", "spc", "gym", "vgm", "gbs"],
      capabilities: {
        saveStates: !1,
        sram: !1,
        cheats: !1,
        coreOptions: !0,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    }), this.registerCore({
      id: "pocketcdg",
      name: "PocketCDG",
      system: "pocketcdg",
      family: "libretro",
      extensions: ["cdg"],
      capabilities: {
        saveStates: !1,
        sram: !1,
        cheats: !1,
        coreOptions: !1,
        multiDisc: !1,
        shaders: !0,
        rewind: !1,
        variableSpeed: !0,
        maxPlayers: 1,
        pointer: !1
      }
    });
  }
  static registerCore(t) {
    this._cores.set(t.id, t);
    const e = this.normalizeSystem(t.system), a = this._systemCores.get(e) || [];
    a.includes(t.id) || (a.push(t.id), this._systemCores.set(e, a));
    for (const l of t.extensions) {
      const s = l.toLowerCase().replace(/^\./, "");
      this._extensionMap.has(s) || this._extensionMap.set(s, t.id);
    }
  }
  static getCore(t) {
    return this._cores.get(t);
  }
  static normalizeSystem(t) {
    const e = t.trim().toLowerCase();
    switch (e) {
      case "ps1":
      case "psx":
      case "playstation":
      case "playstation1":
      case "sony-playstation":
        return "psx";
      case "ps2":
      case "playstation2":
      case "sony-playstation-2":
        return "ps2";
      case "snes":
      case "sfc":
      case "super-nintendo":
      case "super-famicom":
        return "snes";
      case "nes":
      case "fc":
      case "famicom":
      case "nintendo":
        return "nes";
      case "gba":
      case "gameboy-advance":
        return "gba";
      case "gb":
      case "gbc":
      case "gameboy":
      case "gameboy-color":
        return "gb";
      case "vb":
      case "virtualboy":
      case "virtual-boy":
        return "virtualboy";
      case "genesis":
      case "megadrive":
      case "mega-drive":
      case "sega-cd":
      case "32x":
        return "genesis";
      case "sms":
      case "mastersystem":
      case "master-system":
      case "gamegear":
      case "game-gear":
      case "gg":
      case "sg1000":
        return "mastersystem";
      case "arcade":
      case "mame":
      case "fba":
      case "fbneo":
      case "cps1":
      case "cps2":
        return "arcade";
      case "atari":
      case "2600":
      case "a2600":
      case "atari2600":
        return "atari2600";
      case "lynx":
      case "atarilynx":
        return "lynx";
      case "pce":
      case "tg16":
      case "turbografx":
      case "supergrafx":
      case "pcecd":
        return "pce";
      case "c64":
      case "commodore":
      case "c128":
      case "vic20":
        return "c64";
      case "3do":
        return "3do";
      case "coleco":
      case "colecovision":
        return "colecovision";
      case "vectrex":
        return "vectrex";
      case "ngp":
      case "ngpc":
      case "neogeopocket":
        return "ngp";
      case "neocd":
        return "neocd";
      case "wswan":
      case "wonderswan":
      case "wsc":
        return "wswan";
      case "doom":
      case "prboom":
        return "doom";
      case "quake":
        return "quake";
      case "quake2":
        return "quake2";
      case "wolf3d":
      case "ecwolf":
        return "ecwolf";
      case "n64":
      case "nintendo64":
        return "n64";
      case "pico":
      case "pico8":
      case "pico-8":
        return "pico8";
      case "psp":
      case "playstationportable":
      case "playstation-portable":
      case "sony-psp":
        return "psp";
      case "3ds":
      case "nintendo-3ds":
      case "n3ds":
        return "3ds";
      case "tic80":
      case "tic-80":
        return "tic80";
      case "wasm4":
      case "wasm-4":
        return "wasm4";
      case "flash":
      case "swf":
      case "ruffle":
        return "flash";
      case "love":
      case "love2d":
      case "lovejs":
        return "love";
      case "dos":
      case "msdos":
      case "ms-dos":
      case "pc":
        return "dos";
      case "saturn":
      case "segasaturn":
      case "sega-saturn":
        return "saturn";
      case "jaguar":
      case "atarijaguar":
      case "atari-jaguar":
        return "jaguar";
      case "amiga":
      case "commodore-amiga":
        return "amiga";
      case "intv":
      case "intellivision":
        return "intellivision";
      case "a5200":
      case "atari5200":
      case "atari-5200":
        return "atari5200";
      case "a7800":
      case "atari7800":
      case "atari-7800":
        return "atari7800";
      case "pcfx":
      case "pc-fx":
        return "pcfx";
      case "cdi":
      case "cd-i":
      case "philips-cdi":
        return "cdi";
      default:
        return e;
    }
  }
  static getAllCores() {
    return Array.from(this._cores.values());
  }
  static getCoresForSystem(t) {
    const e = this.normalizeSystem(t);
    return (this._systemCores.get(e) || []).map((l) => this._cores.get(l)).filter(Boolean);
  }
  static resolveCoreFromFileName(t, e) {
    const a = t.toLowerCase().split("."), l = a[a.length - 1];
    let s;
    if (a.length > 2 && (s = `${a[a.length - 2]}.${a[a.length - 1]}`), e) {
      const r = this.getCoresForSystem(e);
      if (r.length > 0) {
        if (s) {
          const o = r.find(
            (u) => u.extensions.some(
              (d) => d.toLowerCase().replace(/^\./, "") === s
            )
          );
          if (o) return o;
        }
        const n = r.find(
          (o) => o.extensions.some((u) => u.toLowerCase().replace(/^\./, "") === l)
        );
        return n || r[0];
      }
    }
    if (l === "chd" || l === "cue" || l === "pbp") {
      const r = this.getCore("pcsx_rearmed");
      if (r) return r;
    }
    if (l === "cso") {
      const r = this.getCore("ppsspp");
      if (r) return r;
    }
    if (s) {
      const r = this._extensionMap.get(s);
      if (r && this._cores.has(r))
        return this._cores.get(r);
    }
    const i = this._extensionMap.get(l);
    return i ? this._cores.get(i) : void 0;
  }
  static registerAdapterFactory(t, e) {
    this._factories.set(t, e);
  }
  static getAdapterFactory(t) {
    return this._factories.get(t);
  }
};
c(j, "_cores", /* @__PURE__ */ new Map()), c(j, "_extensionMap", /* @__PURE__ */ new Map()), c(j, "_systemCores", /* @__PURE__ */ new Map()), c(j, "_factories", /* @__PURE__ */ new Map()), j.registerBuiltinCores();
let N = j;
class Y {
  /**
   * Decompresses an archive buffer into a key-value mapping of relative file paths to Uint8Array contents.
   */
  static async decompress(t, e, a) {
    const l = await this._getWorkerScript(e), s = new Blob([l], {
      type: "application/javascript"
    }), i = URL.createObjectURL(s), r = new Worker(i);
    return new Promise((n, o) => {
      const u = {};
      r.onmessage = (f) => {
        const _ = f.data;
        if (_) {
          if (_.t === 4 && _.total && a) {
            const S = Math.floor(_.current / _.total * 100);
            a(Number.isNaN(S) ? 0 : S);
            return;
          }
          if (_.t === 2 && _.file && _.data) {
            u[_.file] = _.data;
            return;
          }
          _.t === 1 && (d(), n(u));
        }
      }, r.onerror = (f) => {
        d(), o(
          new Error(
            `[ArchiveExtractor] Failed to unpack ${e} archive: ${f.message || "Worker error"}`
          )
        );
      };
      const d = () => {
        try {
          r.terminate();
        } catch {
        }
        try {
          URL.revokeObjectURL(i);
        } catch {
        }
      }, b = t.buffer.slice(
        t.byteOffset,
        t.byteOffset + t.byteLength
      );
      r.postMessage(new Uint8Array(b), [b]);
    });
  }
  /**
   * Fetches the decompression worker script text from local proxy or CDN, caching the text in memory.
   */
  static async _getWorkerScript(t) {
    const e = this._workerScriptCache.get(t);
    if (e) return e;
    const a = t === "7z" ? "extract7z.js" : "extractzip.js", l = `/compression/${a}`, s = `https://cdn.emulatorjs.org/stable/data/compression/${a}`;
    try {
      const n = await fetch(l);
      if (n.ok) {
        const o = await n.text();
        return this._workerScriptCache.set(t, o), o;
      }
    } catch {
    }
    const i = await fetch(s);
    if (!i.ok)
      throw new Error(
        `[ArchiveExtractor] Could not retrieve decompression worker from "${s}" (status: ${i.status})`
      );
    const r = await i.text();
    return this._workerScriptCache.set(t, r), r;
  }
}
c(Y, "_workerScriptCache", /* @__PURE__ */ new Map());
const be = {
  ppsspp: {
    channel: "stable",
    bundleName: "ppsspp-thread-wasm.data",
    jsName: "ppsspp_libretro.js",
    wasmName: "ppsspp_libretro.wasm",
    assetsUrl: "https://cdn.emulatorjs.org/stable/data/cores/ppsspp-assets.zip",
    needsWebGL2: !0,
    needsThreads: !0
  },
  azahar: {
    channel: "nightly",
    bundleName: "azahar-thread-wasm.data",
    jsName: "azahar_libretro.js",
    wasmName: "azahar_libretro.wasm",
    needsWebGL2: !0,
    needsThreads: !0
  },
  desmume: {
    channel: "stable",
    bundleName: "desmume-wasm.data",
    jsName: "desmume_libretro.js",
    wasmName: "desmume_libretro.wasm",
    needsWebGL2: !0,
    needsThreads: !1
  },
  desmume2015: {
    channel: "stable",
    bundleName: "desmume2015-wasm.data",
    jsName: "desmume2015_libretro.js",
    wasmName: "desmume2015_libretro.wasm",
    needsWebGL2: !0,
    needsThreads: !1
  },
  melonds: {
    channel: "stable",
    bundleName: "melonds-wasm.data",
    jsName: "melonds_libretro.js",
    wasmName: "melonds_libretro.wasm",
    needsWebGL2: !0,
    needsThreads: !1
  },
  mupen64plus_next: {
    channel: "stable",
    bundleName: "mupen64plus_next-thread-wasm.data",
    jsName: "mupen64plus_next_libretro.js",
    wasmName: "mupen64plus_next_libretro.wasm",
    needsWebGL2: !0,
    needsThreads: !0
  },
  parallel_n64: {
    channel: "stable",
    bundleName: "parallel_n64-thread-wasm.data",
    jsName: "parallel_n64_libretro.js",
    wasmName: "parallel_n64_libretro.wasm",
    needsWebGL2: !0,
    needsThreads: !0
  },
  dosbox_pure: {
    channel: "stable",
    bundleName: "dosbox_pure-thread-wasm.data",
    jsName: "dosbox_pure_libretro.js",
    wasmName: "dosbox_pure_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !0
  },
  yabause: {
    channel: "stable",
    bundleName: "yabause-wasm.data",
    jsName: "yabause_libretro.js",
    wasmName: "yabause_libretro.wasm",
    needsWebGL2: !0,
    needsThreads: !1
  },
  virtualjaguar: {
    channel: "stable",
    bundleName: "virtualjaguar-wasm.data",
    jsName: "virtualjaguar_libretro.js",
    wasmName: "virtualjaguar_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  opera: {
    channel: "stable",
    bundleName: "opera-wasm.data",
    jsName: "opera_libretro.js",
    wasmName: "opera_libretro.wasm",
    needsWebGL2: !0,
    needsThreads: !1
  },
  puae: {
    channel: "stable",
    bundleName: "puae-wasm.data",
    jsName: "puae_libretro.js",
    wasmName: "puae_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  vice_x64sc: {
    channel: "stable",
    bundleName: "vice_x64sc-wasm.data",
    jsName: "vice_x64sc_libretro.js",
    wasmName: "vice_x64sc_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  vice_x128: {
    channel: "stable",
    bundleName: "vice_x128-wasm.data",
    jsName: "vice_x128_libretro.js",
    wasmName: "vice_x128_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  vice_xpet: {
    channel: "stable",
    bundleName: "vice_xpet-wasm.data",
    jsName: "vice_xpet_libretro.js",
    wasmName: "vice_xpet_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  vice_xplus4: {
    channel: "stable",
    bundleName: "vice_xplus4-wasm.data",
    jsName: "vice_xplus4_libretro.js",
    wasmName: "vice_xplus4_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  vice_xvic: {
    channel: "stable",
    bundleName: "vice_xvic-wasm.data",
    jsName: "vice_xvic_libretro.js",
    wasmName: "vice_xvic_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  freeintv: {
    channel: "nightly",
    bundleName: "freeintv-wasm.data",
    jsName: "freeintv_libretro.js",
    wasmName: "freeintv_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  gearcoleco: {
    channel: "stable",
    bundleName: "gearcoleco-wasm.data",
    jsName: "gearcoleco_libretro.js",
    wasmName: "gearcoleco_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  a5200: {
    channel: "stable",
    bundleName: "a5200-wasm.data",
    jsName: "a5200_libretro.js",
    wasmName: "a5200_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  prosystem: {
    channel: "stable",
    bundleName: "prosystem-wasm.data",
    jsName: "prosystem_libretro.js",
    wasmName: "prosystem_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  stella2014: {
    channel: "stable",
    bundleName: "stella2014-wasm.data",
    jsName: "stella2014_libretro.js",
    wasmName: "stella2014_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  handy: {
    channel: "stable",
    bundleName: "handy-wasm.data",
    jsName: "handy_libretro.js",
    wasmName: "handy_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  beetle_vb: {
    channel: "stable",
    bundleName: "beetle_vb-wasm.data",
    jsName: "beetle_vb_libretro.js",
    wasmName: "beetle_vb_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  same_cdi: {
    channel: "stable",
    bundleName: "same_cdi-wasm.data",
    jsName: "same_cdi_libretro.js",
    wasmName: "same_cdi_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  fbneo: {
    channel: "stable",
    bundleName: "fbneo-wasm.data",
    jsName: "fbneo_libretro.js",
    wasmName: "fbneo_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  fbalpha2012_cps1: {
    channel: "stable",
    bundleName: "fbalpha2012_cps1-wasm.data",
    jsName: "fbalpha2012_cps1_libretro.js",
    wasmName: "fbalpha2012_cps1_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  fbalpha2012_cps2: {
    channel: "stable",
    bundleName: "fbalpha2012_cps2-wasm.data",
    jsName: "fbalpha2012_cps2_libretro.js",
    wasmName: "fbalpha2012_cps2_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  mame2003_plus: {
    channel: "stable",
    bundleName: "mame2003_plus-wasm.data",
    jsName: "mame2003_plus_libretro.js",
    wasmName: "mame2003_plus_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  mame2003: {
    channel: "stable",
    bundleName: "mame2003-wasm.data",
    jsName: "mame2003_libretro.js",
    wasmName: "mame2003_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  pcsx_rearmed: {
    channel: "stable",
    bundleName: "pcsx_rearmed-wasm.data",
    jsName: "pcsx_rearmed_libretro.js",
    wasmName: "pcsx_rearmed_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  mednafen_psx_hw: {
    channel: "stable",
    bundleName: "mednafen_psx_hw-wasm.data",
    jsName: "mednafen_psx_hw_libretro.js",
    wasmName: "mednafen_psx_hw_libretro.wasm",
    needsWebGL2: !0,
    needsThreads: !1
  },
  mednafen_pce: {
    channel: "stable",
    bundleName: "mednafen_pce-wasm.data",
    jsName: "mednafen_pce_libretro.js",
    wasmName: "mednafen_pce_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  mednafen_pcfx: {
    channel: "stable",
    bundleName: "mednafen_pcfx-wasm.data",
    jsName: "mednafen_pcfx_libretro.js",
    wasmName: "mednafen_pcfx_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  mednafen_ngp: {
    channel: "stable",
    bundleName: "mednafen_ngp-wasm.data",
    jsName: "mednafen_ngp_libretro.js",
    wasmName: "mednafen_ngp_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  mednafen_wswan: {
    channel: "stable",
    bundleName: "mednafen_wswan-wasm.data",
    jsName: "mednafen_wswan_libretro.js",
    wasmName: "mednafen_wswan_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  smsplus: {
    channel: "stable",
    bundleName: "smsplus-wasm.data",
    jsName: "smsplus_libretro.js",
    wasmName: "smsplus_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  genesis_plus_gx: {
    channel: "stable",
    bundleName: "genesis_plus_gx-wasm.data",
    jsName: "genesis_plus_gx_libretro.js",
    wasmName: "genesis_plus_gx_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  genesis_plus_gx_wide: {
    channel: "nightly",
    bundleName: "genesis_plus_gx_wide-wasm.data",
    jsName: "genesis_plus_gx_wide_libretro.js",
    wasmName: "genesis_plus_gx_wide_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  picodrive: {
    channel: "stable",
    bundleName: "picodrive-wasm.data",
    jsName: "picodrive_libretro.js",
    wasmName: "picodrive_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  snes9x: {
    channel: "stable",
    bundleName: "snes9x-wasm.data",
    jsName: "snes9x_libretro.js",
    wasmName: "snes9x_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  bsnes: {
    channel: "nightly",
    bundleName: "bsnes-wasm.data",
    jsName: "bsnes_libretro.js",
    wasmName: "bsnes_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  gambatte: {
    channel: "stable",
    bundleName: "gambatte-wasm.data",
    jsName: "gambatte_libretro.js",
    wasmName: "gambatte_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  mgba: {
    channel: "stable",
    bundleName: "mgba-wasm.data",
    jsName: "mgba_libretro.js",
    wasmName: "mgba_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  fceumm: {
    channel: "stable",
    bundleName: "fceumm-wasm.data",
    jsName: "fceumm_libretro.js",
    wasmName: "fceumm_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  },
  nestopia: {
    channel: "stable",
    bundleName: "nestopia-wasm.data",
    jsName: "nestopia_libretro.js",
    wasmName: "nestopia_libretro.wasm",
    needsWebGL2: !1,
    needsThreads: !1
  }
};
function Pe(p) {
  if (be[p]) return be[p];
  const t = [
    "azahar",
    "freeintv",
    "bsnes",
    "genesis_plus_gx_wide"
  ].includes(p), e = [
    "ppsspp",
    "azahar",
    "dosbox_pure",
    "mupen64plus_next",
    "parallel_n64"
  ].includes(p), a = p === "ppsspp" || p === "azahar" || p === "dosbox_pure" ? "-thread-wasm.data" : "-wasm.data", l = [
    "ppsspp",
    "azahar",
    "desmume",
    "desmume2015",
    "melonds",
    "mupen64plus_next",
    "parallel_n64",
    "yabause",
    "opera",
    "mednafen_psx_hw"
  ].includes(p);
  return {
    channel: t ? "nightly" : "stable",
    bundleName: `${p}${a}`,
    jsName: `${p}_libretro.js`,
    wasmName: `${p}_libretro.wasm`,
    needsWebGL2: l,
    needsThreads: e
  };
}
const J = /* @__PURE__ */ new Map();
let le = null;
function he(p) {
  const t = p["core.json"];
  if (t)
    try {
      return JSON.parse(new TextDecoder().decode(t));
    } catch {
      return;
    }
}
class We extends $ {
  constructor(e, a, l, s) {
    super();
    c(this, "id");
    c(this, "name");
    c(this, "system");
    c(this, "capabilities");
    c(this, "_module", null);
    c(this, "_romData", null);
    c(this, "_romPath", "/home/web_user/retroarch/userdata/content/rom.bin");
    c(this, "_sramPath", "/home/web_user/retroarch/userdata/saves/rom.srm");
    c(this, "_fps", 60);
    c(this, "_coreOptionsMap", {});
    c(this, "_coreMeta");
    c(this, "_additionalFiles", []);
    c(this, "_started", !1);
    c(this, "_blobUrlsToRevoke", []);
    c(this, "_scriptElement", null);
    c(this, "_pendingBios", /* @__PURE__ */ new Map());
    c(this, "_isFastForward", !1);
    c(this, "_isSlowMotion", !1);
    c(this, "_isDispatchingFallback", !1);
    this.id = e, this.name = a, this.system = l, this.capabilities = s;
  }
  async init(e) {
    await super.init(e);
  }
  async loadGame(e, a) {
    var i;
    if (typeof e == "string") {
      const r = await fetch(e, { headers: (i = this.context) == null ? void 0 : i.fetchHeaders });
      if (!r.ok)
        throw new Error(
          `[EmulatorJSAdapter] Failed to fetch ROM from URL: ${e}`
        );
      const n = await r.arrayBuffer();
      this._romData = new Uint8Array(n);
    } else if (e instanceof Blob) {
      const r = await e.arrayBuffer();
      this._romData = new Uint8Array(r);
    } else e instanceof Uint8Array ? this._romData = e : this._romData = new Uint8Array(e);
    const l = (a == null ? void 0 : a.fileName) || "rom.bin";
    this._romPath = `/home/web_user/retroarch/userdata/content/${l}`;
    const s = l.replace(/\.[^.]+$/, "");
    if (this._sramPath = `/home/web_user/retroarch/userdata/saves/${s}.srm`, this._additionalFiles = [], a != null && a.additionalFiles)
      for (const r of a.additionalFiles) {
        let n;
        if (r.data instanceof Uint8Array)
          n = r.data;
        else if (r.data instanceof ArrayBuffer)
          n = new Uint8Array(r.data);
        else if (r.data instanceof Blob) {
          const o = await r.data.arrayBuffer();
          n = new Uint8Array(o);
        } else
          n = new Uint8Array(r.data);
        this._additionalFiles.push({ name: r.name, data: n });
      }
    await this._instantiateCoreModule(), a != null && a.initialSram && a.initialSram instanceof Uint8Array && await this.rawSetSram(a.initialSram), this.start();
  }
  start() {
    var e, a, l, s, i, r;
    if (super.start(), !!this._module) {
      if (this._started)
        this.resume();
      else if (this._started = !0, typeof this._module.callMain == "function")
        try {
          const n = this._romPath.split("/").pop() || "rom.bin", u = !!((e = this.context) != null && e.debug) ? ["-v", `/${n}`] : [`/${n}`];
          this._module.callMain(u), ((l = (a = this._coreMeta) == null ? void 0 : a.options) != null && l.useKeyboard || ((s = this.system) == null ? void 0 : s.toLowerCase()) === "dos") && ((r = (i = this._module.gameManager) == null ? void 0 : i.setKeyboardEnabled) == null || r.call(i, !0));
        } catch (n) {
          n && n.name !== "ExitStatus" ? console.error("[EmulatorJSAdapter] Error starting core:", n) : n != null && n.status && n.status !== 0 && console.error(
            `[EmulatorJSAdapter] Core exited with code ${n.status}`
          );
        }
    }
  }
  pause() {
    if (super.pause(), this._module)
      if (this._module.gameManager && typeof this._module.gameManager.toggleMainLoop == "function")
        this._module.gameManager.toggleMainLoop(0);
      else if (typeof this._module._toggleMainLoop == "function")
        try {
          this._module._toggleMainLoop(0);
        } catch {
        }
      else typeof this._module.pauseMainLoop == "function" ? this._module.pauseMainLoop() : typeof this._module.EmscriptenSendCommand == "function" && this._module.EmscriptenSendCommand("PAUSE_TOGGLE");
  }
  resume() {
    if (super.resume(), !this._started) {
      this.start();
      return;
    }
    if (this._module)
      if (this._module.gameManager && typeof this._module.gameManager.toggleMainLoop == "function")
        this._module.gameManager.toggleMainLoop(1);
      else if (typeof this._module._toggleMainLoop == "function")
        try {
          this._module._toggleMainLoop(1);
        } catch {
        }
      else typeof this._module.resumeMainLoop == "function" ? this._module.resumeMainLoop() : typeof this._module.EmscriptenSendCommand == "function" && this._module.EmscriptenSendCommand("PAUSE_TOGGLE");
  }
  async stop() {
    await super.stop(), this._module && typeof this._module.pauseMainLoop == "function" && this._module.pauseMainLoop(), await this.rawFlushSram();
  }
  async restart() {
    if (this._module) {
      if (this._module.gameManager && typeof this._module.gameManager.restart == "function")
        this._module.gameManager.restart();
      else if (typeof this._module._system_restart == "function")
        try {
          this._module._system_restart();
        } catch {
        }
      else typeof this._module.EmscriptenSendCommand == "function" ? this._module.EmscriptenSendCommand("RESET") : (this._dispatchKeyboardFallback(100, !0), setTimeout(() => this._dispatchKeyboardFallback(100, !1), 50));
      this.isPausedInternal && this.resume();
    }
  }
  async destroy() {
    var e, a;
    if (await super.destroy(), this._module) {
      if (typeof this._module.pauseMainLoop == "function")
        try {
          this._module.pauseMainLoop();
        } catch {
        }
      if ((e = this._module.PThread) != null && e.terminateAllThreads)
        try {
          this._module.PThread.terminateAllThreads();
        } catch {
        }
      if (typeof this._module.abort == "function")
        try {
          this._module.abort();
        } catch {
        }
      this._module = null;
    }
    if ((a = this._scriptElement) != null && a.parentNode && (this._scriptElement.parentNode.removeChild(this._scriptElement), this._scriptElement = null), typeof window < "u" && window.EJS_Runtime)
      try {
        delete window.EJS_Runtime;
      } catch {
      }
    for (const l of this._blobUrlsToRevoke)
      try {
        URL.revokeObjectURL(l);
      } catch {
      }
    this._blobUrlsToRevoke = [], this._romData = null, this._started = !1;
  }
  // --- Save States ---
  async rawSaveState(e = 0) {
    if (!this._module) return null;
    if (this._module.gameManager && typeof this._module.gameManager.getState == "function") {
      const a = this._module.gameManager.getState();
      return a ? new Uint8Array(a) : null;
    }
    if (typeof this._module._retro_serialize == "function" && typeof this._module._retro_serialize_size == "function") {
      const a = this._module._retro_serialize_size();
      if (a > 0) {
        const l = this._module._malloc(a);
        if (this._module._retro_serialize(l, a)) {
          const i = new Uint8Array(
            this._module.HEAPU8.buffer,
            l,
            a
          ).slice();
          return this._module._free(l), i;
        }
        this._module._free(l);
      }
    }
    if (this._module.FS) {
      const a = "/home/web_user/retroarch/userdata/states", l = "/home/web_user/retroarch/userdata/content";
      this._ensureDirectories(this._module.FS, a), this._ensureDirectories(this._module.FS, l);
      const s = this._findStateFiles(this._module.FS);
      for (const r of s)
        try {
          this._module.FS.unlink(r.path);
        } catch {
        }
      const i = e > 0 ? `SAVE_STATE_SLOT ${e}` : "SAVE_STATE";
      this._sendCommand(i);
      for (let r = 0; r < 40; r++) {
        await new Promise((o) => setTimeout(o, 50));
        const n = this._findStateFiles(this._module.FS);
        if (n.length > 0)
          return n[0].data;
      }
    }
    return null;
  }
  async rawLoadState(e, a = 0) {
    if (!this._module) return !1;
    if (this._module.gameManager && typeof this._module.gameManager.loadState == "function")
      return this._module.gameManager.loadState(e), !0;
    if (typeof this._module._retro_unserialize == "function") {
      const l = this._module._malloc(e.byteLength);
      this._module.HEAPU8.set(e, l);
      const s = this._module._retro_unserialize(l, e.byteLength);
      return this._module._free(l), !!s;
    }
    if (this._module.FS) {
      const l = "/home/web_user/retroarch/userdata/states", s = "/home/web_user/retroarch/userdata/content";
      this._ensureDirectories(this._module.FS, l), this._ensureDirectories(this._module.FS, s);
      const r = (this._romPath.split("/").pop() || "rom.bin").replace(/\.[^.]+$/, "");
      this._module.FS.writeFile(`${l}/${r}.state`, e), this._module.FS.writeFile(`${l}/${r}.state.auto`, e), this._module.FS.writeFile(`${l}/${r}.state0`, e), this._module.FS.writeFile(`${l}/${r}.state1`, e), a > 1 && this._module.FS.writeFile(
        `${l}/${r}.state${a}`,
        e
      ), this._module.FS.writeFile(`${s}/${r}.state`, e), this._module.FS.writeFile(`${s}/${r}.state.auto`, e), this._module.FS.writeFile(`${s}/${r}.state0`, e), this._module.FS.writeFile(`${s}/${r}.state1`, e);
      const n = a > 0 ? `LOAD_STATE_SLOT ${a}` : "LOAD_STATE";
      return this._sendCommand(n), !0;
    }
    return !1;
  }
  // --- In-Game Battery SRAM ---
  async rawGetSram() {
    if (!this._module) return null;
    if (this._module.gameManager && typeof this._module.gameManager.getSaveFile == "function") {
      const e = this._module.gameManager.getSaveFile();
      return e ? new Uint8Array(e) : null;
    }
    if (this._module.FS && this._sramPath)
      try {
        if (this._module.FS.analyzePath(this._sramPath).exists) {
          const e = this._module.FS.readFile(this._sramPath);
          return new Uint8Array(e);
        }
      } catch {
      }
    return null;
  }
  async rawSetSram(e) {
    if (!this._module || !(e instanceof Uint8Array)) return !1;
    if (this._module.FS)
      try {
        const a = this._sramPath.substring(
          0,
          this._sramPath.lastIndexOf("/")
        );
        return this._ensureDirectories(this._module.FS, a), this._module.FS.writeFile(this._sramPath, e), this._module.gameManager && typeof this._module.gameManager.loadSaveFiles == "function" && this._module.gameManager.loadSaveFiles(), !0;
      } catch (a) {
        console.warn(
          "[EmulatorJSAdapter] Failed to write SRAM to virtual FS:",
          a
        );
      }
    return !1;
  }
  async rawFlushSram() {
    var e;
    if ((e = this._module) != null && e.gameManager && typeof this._module.gameManager.saveSaveFiles == "function")
      try {
        this._module.gameManager.saveSaveFiles();
      } catch {
      }
  }
  getSramPath() {
    return this._sramPath;
  }
  // --- BIOS / System Firmware ---
  async rawSetBios(e, a) {
    var i, r, n;
    const l = e.replace(/^.*[\\/]/, "");
    this._pendingBios.set(l, a);
    const s = "/home/web_user/retroarch/userdata/system";
    (i = this._module) != null && i.FS && (this._ensureDirectories(this._module.FS, s), this._module.FS.writeFile(`${s}/${l}`, a), (n = (r = this.context) == null ? void 0 : r.onLog) == null || n.call(
      r,
      `[EmulatorJSAdapter] Injected BIOS: ${l} (${a.byteLength} bytes)`,
      "info"
    ));
  }
  // --- Memory Inspection ---
  rawReadMemory(e, a) {
    if (!this._module) return null;
    try {
      if (typeof this._module._retro_get_memory_data == "function") {
        const l = this._module._retro_get_memory_data(0), s = typeof this._module._retro_get_memory_size == "function" ? this._module._retro_get_memory_size(0) : 0;
        if (l && s > 0 && e + a <= s && this._module.HEAPU8)
          return new Uint8Array(
            this._module.HEAPU8.buffer,
            l + e,
            a
          ).slice();
      }
    } catch {
    }
    return null;
  }
  rawGetMemorySize() {
    if (!this._module) return 0;
    try {
      if (typeof this._module._retro_get_memory_size == "function")
        return this._module._retro_get_memory_size(0);
    } catch {
    }
    return 0;
  }
  // --- Core Options ---
  rawGetOptions() {
    var e;
    if ((e = this._module) != null && e.gameManager && typeof this._module.gameManager.getCoreOptions == "function")
      try {
        const a = this._module.gameManager.getCoreOptions();
        if (typeof a == "string" && a.trim().length > 0)
          return this._parseCoreOptionsString(a);
      } catch {
      }
    return [];
  }
  _parseCoreOptionsString(e) {
    var s, i;
    const a = [], l = e.split(`
`);
    for (const r of l) {
      if (!r.trim()) continue;
      const n = r.split(/;\s*/);
      if (n.length < 2) continue;
      const [o, u] = n[0].split("|"), d = n[1].split("|").map((b) => ({ value: b.trim(), label: b.trim() })).filter((b) => b.value.length > 0);
      if (o && d.length > 0) {
        const b = o.trim();
        a.push({
          id: b,
          label: b.replace(/^[^_]+_/, "").replace(/_/g, " "),
          type: "enum",
          choices: d,
          defaultValue: ((s = d[0]) == null ? void 0 : s.value) || "",
          currentValue: this._coreOptionsMap[b] ?? ((u == null ? void 0 : u.trim()) || ((i = d[0]) == null ? void 0 : i.value) || "")
        });
      }
    }
    return a;
  }
  async rawTakeScreenshot() {
    var e, a;
    if (!((e = this._module) != null && e.FS)) return null;
    try {
      try {
        this._module.FS.unlink("/screenshot.png");
      } catch {
      }
      const l = (a = this._module.gameManager) == null ? void 0 : a.screenshot;
      if (typeof l == "function")
        l();
      else if (typeof this._module._cmd_take_screenshot == "function")
        this._module._cmd_take_screenshot();
      else if (typeof this._module.ccall == "function")
        this._module.ccall("cmd_take_screenshot", null, [], []);
      else
        return null;
      for (let s = 0; s < 30; s++) {
        await new Promise((i) => setTimeout(i, 50));
        try {
          const i = this._module.FS.stat("/screenshot.png");
          if (i && i.size > 0)
            return new Uint8Array(this._module.FS.readFile("/screenshot.png"));
        } catch {
        }
      }
    } catch {
    }
    return null;
  }
  rawSetOption(e, a) {
    var l;
    if (this._coreOptionsMap[e] = a, (l = this._module) != null && l.gameManager && typeof this._module.gameManager.setVariable == "function")
      try {
        this._module.gameManager.setVariable(e, a);
      } catch {
      }
  }
  // --- Cheats ---
  rawSetCheat(e, a, l) {
    if (this._module && typeof this._module.cheatChanged == "function")
      try {
        this._module.cheatChanged(a, l, e);
      } catch {
      }
  }
  rawResetCheats() {
    if (this._module && typeof this._module._retro_cheat_reset == "function")
      try {
        this._module._retro_cheat_reset();
      } catch {
      }
  }
  // --- Multi-Disc ---
  rawGetDiscCount() {
    return 1;
  }
  async rawChangeDisc(e) {
    var a;
    if ((a = this._module) != null && a.gameManager && typeof this._module.gameManager.loadDisc == "function")
      try {
        return this._module.gameManager.loadDisc(e), !0;
      } catch {
      }
    return !1;
  }
  // --- Input Handling ---
  rawSendButton(e, a, l) {
    var s, i, r;
    (s = this._module) != null && s.gamepad && typeof this._module.gamepad.sendButton == "function" ? this._module.gamepad.sendButton(e, a, l) : (i = this._module) != null && i.gameManager && typeof this._module.gameManager.simulateInput == "function" ? this._module.gameManager.simulateInput(e, a, l ? 1 : 0) : (r = this._module) != null && r.simulateGamepadButton ? this._module.simulateGamepadButton(e, a, l) : this._dispatchKeyboardFallback(a, l);
  }
  rawSendAxis(e, a, l) {
    var s, i;
    if ((s = this._module) != null && s.gamepad && typeof this._module.gamepad.sendAxis == "function")
      this._module.gamepad.sendAxis(e, a, l);
    else if ((i = this._module) != null && i.gameManager && typeof this._module.gameManager.simulateInput == "function") {
      const n = Math.abs(l), o = n > 0.05 ? Math.round(n * 32767) : 0;
      a === 0 ? (this._module.gameManager.simulateInput(
        e,
        16,
        l > 0.05 ? o : 0
      ), this._module.gameManager.simulateInput(
        e,
        17,
        l < -0.05 ? o : 0
      )) : a === 1 ? (this._module.gameManager.simulateInput(
        e,
        18,
        l > 0.05 ? o : 0
      ), this._module.gameManager.simulateInput(
        e,
        19,
        l < -0.05 ? o : 0
      )) : a === 2 ? (this._module.gameManager.simulateInput(
        e,
        20,
        l > 0.05 ? o : 0
      ), this._module.gameManager.simulateInput(
        e,
        21,
        l < -0.05 ? o : 0
      )) : a === 3 && (this._module.gameManager.simulateInput(
        e,
        22,
        l > 0.05 ? o : 0
      ), this._module.gameManager.simulateInput(
        e,
        23,
        l < -0.05 ? o : 0
      ));
    }
  }
  /**
   * Dispatches pointer events for touchscreens (such as the Nintendo 3DS bottom screen).
   */
  rawSendPointer(e, a, l, s = 0) {
    var b;
    const i = (b = this.context) == null ? void 0 : b.canvas;
    if (!i) return;
    const r = i.getBoundingClientRect(), n = r.left + e * r.width, o = r.top + a * r.height, u = l ? "pointerdown" : "pointerup", d = new PointerEvent(u, {
      clientX: n,
      clientY: o,
      bubbles: !0,
      cancelable: !0,
      pointerType: "touch",
      isPrimary: !0,
      button: 0,
      buttons: l ? 1 : 0
    });
    i.dispatchEvent(d);
  }
  rawGetFps() {
    return this._fps;
  }
  rawSetSpeed(e) {
    const a = e > 1.05, l = e > 0 && e < 0.95;
    if (a !== this._isFastForward ? (this._isFastForward = a, a && this._callEjsNumber("set_ff_ratio", e), this._callEjsNumber("toggle_fastforward", a ? 1 : 0) || this._sendCommand("FAST_FORWARD")) : a && this._callEjsNumber("set_ff_ratio", e), l !== this._isSlowMotion) {
      if (this._isSlowMotion = l, l) {
        const s = e > 0 ? Math.max(1, 1 / e) : 2;
        this._callEjsNumber("set_sm_ratio", s);
      }
      this._callEjsNumber("toggle_slow_motion", l ? 1 : 0) || this._sendCommand("SLOWMOTION");
    } else if (l) {
      const s = e > 0 ? Math.max(1, 1 / e) : 2;
      this._callEjsNumber("set_sm_ratio", s);
    }
  }
  _callEjsNumber(e, a) {
    if (!this._module) return !1;
    try {
      const l = this._module[`_${e}`];
      if (typeof l == "function")
        return l(a), !0;
      if (typeof this._module.ccall == "function")
        return this._module.ccall(e, null, ["number"], [a]), !0;
    } catch {
    }
    return !1;
  }
  /**
   * Downloads and unpacks the core binaries, prepares the Emscripten runtime module,
   * injects assets, and boots the virtual environment.
   */
  async _instantiateCoreModule() {
    var m, h, g, x, P, O, k, R, V, I, T, G, w, W;
    const e = Pe(this.id);
    if ((h = (m = this.context) == null ? void 0 : m.onLog) == null || h.call(
      m,
      `[EmulatorJSAdapter] Initializing ${this.name} (${this.id})...`,
      "info"
    ), e.needsThreads && typeof SharedArrayBuffer > "u") {
      const B = `[EmulatorJSAdapter] Core "${this.id}" requires multi-threading (SharedArrayBuffer), but cross-origin isolation is not active. Ensure COOP: same-origin and COEP: require-corp headers are served.`;
      console.warn(B), (x = (g = this.context) == null ? void 0 : g.onLog) == null || x.call(g, B, "error");
    }
    (P = this._scriptElement) != null && P.parentNode && (this._scriptElement.parentNode.removeChild(this._scriptElement), this._scriptElement = null);
    const a = typeof window < "u" ? window : globalThis;
    delete a.EJS_Runtime;
    const { jsBytes: l, wasmBytes: s } = await this._acquireCoreBinaries(e);
    let i = null;
    this.id === "ppsspp" && (i = await this._acquirePpssppAssets(e));
    const r = new Blob([l], {
      type: "application/javascript"
    }), n = new Blob([s], {
      type: "application/wasm"
    }), o = URL.createObjectURL(r), u = URL.createObjectURL(n);
    this._blobUrlsToRevoke.push(o, u), (O = this.context) != null && O.canvas && !this.context.canvas.id && (this.context.canvas.id = "canvas");
    const d = !!((k = this.context) != null && k.debug), b = "/home/web_user/retroarch/userdata/retroarch.cfg", f = "/home/web_user/.config/retroarch/retroarch.cfg", _ = !!((R = N.getCore(this.id)) != null && R.needsWebGL2), S = {
      canvas: (V = this.context) == null ? void 0 : V.canvas,
      parent: ((T = (I = this.context) == null ? void 0 : I.canvas) == null ? void 0 : T.parentElement) || ((G = this.context) == null ? void 0 : G.canvas),
      webglContextAttributes: {
        preserveDrawingBuffer: !0,
        antialias: !1,
        powerPreference: "high-performance",
        majorVersion: _ ? 2 : 1,
        minorVersion: 0
      },
      wasmBinary: s,
      noInitialRun: !0,
      arguments: [],
      mainScriptUrlOrBlob: o,
      locateFile: (B, A) => B.endsWith(".wasm") ? u : (A || "") + B,
      callbacks: {
        setupCoreSettingFile: () => {
        }
      },
      preRun: [
        (B) => {
          var A, U, oe, ue;
          if (B.FS) {
            this._ensureDirectories(B.FS, "/home"), this._ensureDirectories(B.FS, "/home/web_user"), this._ensureDirectories(B.FS, "/home/web_user/.config"), this._ensureDirectories(B.FS, "/home/web_user/.config/retroarch"), this._ensureDirectories(B.FS, "/home/web_user/retroarch"), this._ensureDirectories(B.FS, "/home/web_user/retroarch/cores"), this._ensureDirectories(
              B.FS,
              "/home/web_user/retroarch/userdata"
            ), this._ensureDirectories(
              B.FS,
              "/home/web_user/retroarch/userdata/content"
            ), this._ensureDirectories(
              B.FS,
              "/home/web_user/retroarch/userdata/saves"
            ), this._ensureDirectories(
              B.FS,
              "/home/web_user/retroarch/userdata/states"
            ), this._ensureDirectories(
              B.FS,
              "/home/web_user/retroarch/userdata/system"
            ), i && this._injectPpssppAssets(B.FS, i);
            for (const [D, K] of this._pendingBios.entries())
              try {
                B.FS.writeFile(
                  `/home/web_user/retroarch/userdata/system/${D}`,
                  K
                ), (U = (A = this.context) == null ? void 0 : A.onLog) == null || U.call(
                  A,
                  `[EmulatorJSAdapter] Flushed queued BIOS: ${D} (${K.byteLength} bytes)`,
                  "info"
                );
              } catch (H) {
                console.warn(
                  "[EmulatorJSAdapter] Failed to flush queued BIOS:",
                  D,
                  H
                );
              }
            const ce = [
              "autosave_interval = 60",
              'screenshot_directory = "/"',
              "block_sram_overwrite = false",
              "video_gpu_screenshot = false",
              "audio_latency = 64",
              "video_top_portrait_viewport = true",
              "video_vsync = true",
              "video_smooth = false",
              "video_threaded = false",
              "video_shared_context = true",
              "fastforward_ratio = 3.0",
              "slowmotion_ratio = 3.0",
              'savefile_directory = "/home/web_user/retroarch/userdata/saves"',
              'savestate_directory = "/home/web_user/retroarch/userdata/states"',
              'system_directory = "/home/web_user/retroarch/userdata/system"',
              'content_directory = "/home/web_user/retroarch/userdata/content"',
              'input_enable_hotkey = "nul"',
              'input_save_state = "f2"',
              'input_load_state = "f4"',
              'input_reset = "h"',
              'network_cmd_enable = "true"',
              'stdin_cmd_enable = "false"',
              ...((ue = (oe = this._coreMeta) == null ? void 0 : oe.retroarchOpts) == null ? void 0 : ue.map((D) => {
                const K = D.isString === !1 ? D.default : `"${D.default}"`;
                return `${D.name} = ${K}`;
              })) || [],
              ""
            ].join(`
`);
            try {
              B.FS.writeFile(b, ce), B.FS.writeFile(f, ce);
            } catch {
            }
            if (this._romData)
              try {
                const D = this._romPath.split("/").pop() || "rom.bin";
                B.FS.writeFile(`/${D}`, this._romData);
              } catch (D) {
                console.error(
                  "[EmulatorJSAdapter] Error writing ROM to virtual FS:",
                  D
                );
              }
            for (const D of this._additionalFiles)
              try {
                const H = `/${D.name.replace(/^\/+/, "")}`, de = H.substring(
                  0,
                  H.lastIndexOf("/")
                );
                de && this._ensureDirectories(B.FS, de), B.FS.writeFile(H, D.data);
              } catch (K) {
                console.warn(
                  "[EmulatorJSAdapter] Error writing companion file:",
                  D.name,
                  K
                );
              }
          }
        }
      ],
      stdin: () => null,
      print: (B) => {
        var A, U;
        d && console.log(`[${this.id}]`, B), (U = (A = this.context) == null ? void 0 : A.onLog) == null || U.call(A, B, "info");
      },
      printErr: (B) => {
        var A, U;
        d && console.error(`[${this.id} Err]`, B), (U = (A = this.context) == null ? void 0 : A.onLog) == null || U.call(A, B, "error");
      }
    };
    await this._loadScriptTag(o);
    const y = window.EJS_Runtime;
    if (typeof y != "function")
      throw new Error(
        "[EmulatorJSAdapter] Core runtime script did not export window.EJS_Runtime."
      );
    this._module = await y(S), this._initializeGameManager(this._module), (W = (w = this.context) == null ? void 0 : w.onLog) == null || W.call(
      w,
      `[EmulatorJSAdapter] ${this.name} runtime instantiated successfully.`,
      "info"
    );
  }
  /**
   * Initializes bindings matching EJS_GameManager so simulateInput, save/load states,
   * variables, and SRAM flushing function properly across all EmulatorJS cores.
   */
  _initializeGameManager(e) {
    var a, l, s, i, r, n;
    if (!(!e || typeof e.cwrap != "function"))
      try {
        const o = {
          restart: e.cwrap("system_restart", "", []),
          saveStateInfo: e.cwrap("save_state_info", "string", []),
          loadState: e.cwrap("load_state", "number", ["string", "number"]),
          simulateInput: e.cwrap("simulate_input", "null", [
            "number",
            "number",
            "number"
          ]),
          toggleMainLoop: e.cwrap("toggleMainLoop", "null", ["number"]),
          getCoreOptions: e.cwrap("get_core_options", "string", []),
          screenshot: e.cwrap("cmd_take_screenshot", "null", []),
          setVariable: e.cwrap("ejs_set_variable", "null", [
            "string",
            "string"
          ]),
          setCheat: e.cwrap("set_cheat", "null", [
            "number",
            "number",
            "string"
          ]),
          resetCheat: e.cwrap("reset_cheat", "null", []),
          loadSaveFiles: e.cwrap("refresh_save_files", "null", []),
          saveSaveFiles: e.cwrap("cmd_savefiles", "", []),
          setKeyboardEnabled: (() => {
            try {
              return e.cwrap("ejs_set_keyboard_enabled", "null", ["number"]);
            } catch {
              return null;
            }
          })()
        };
        if (e.gameManager = {
          simulateInput: (u, d, b) => {
            var f;
            try {
              (f = o.simulateInput) == null || f.call(o, u, d, b);
            } catch {
            }
          },
          getState: () => {
            try {
              if (!o.saveStateInfo) return null;
              const u = o.saveStateInfo().split("|");
              if (u[2] !== "1") return null;
              const d = parseInt(u[0], 10), b = parseInt(u[1], 10);
              return new Uint8Array(e.HEAPU8.subarray(b, b + d));
            } catch {
              return null;
            }
          },
          loadState: (u) => {
            var d, b;
            try {
              return (d = e.FS) == null || d.writeFile("/game.state", u), (b = o.loadState) == null || b.call(o, "game.state", 0), !0;
            } catch {
              return !1;
            }
          },
          setVariable: (u, d) => {
            var b;
            try {
              (b = o.setVariable) == null || b.call(o, u, d);
            } catch {
            }
          },
          getCoreOptions: () => {
            var u;
            try {
              return ((u = o.getCoreOptions) == null ? void 0 : u.call(o)) || "";
            } catch {
              return "";
            }
          },
          screenshot: () => {
            var u;
            try {
              (u = o.screenshot) == null || u.call(o);
            } catch {
            }
          },
          restart: () => {
            var u;
            try {
              (u = o.restart) == null || u.call(o);
            } catch {
            }
          },
          toggleMainLoop: (u) => {
            var d;
            try {
              (d = o.toggleMainLoop) == null || d.call(o, u);
            } catch {
            }
          },
          saveSaveFiles: () => {
            var u;
            try {
              (u = o.saveSaveFiles) == null || u.call(o);
            } catch {
            }
          },
          loadSaveFiles: () => {
            var u;
            try {
              (u = o.loadSaveFiles) == null || u.call(o);
            } catch {
            }
          },
          setKeyboardEnabled: (u) => {
            var d;
            try {
              (d = o.setKeyboardEnabled) == null || d.call(o, u ? 1 : 0);
            } catch {
            }
          },
          setAltKeyEnabled: (u) => {
            var d;
            try {
              (d = o.setKeyboardEnabled) == null || d.call(o, u ? 3 : 2);
            } catch {
            }
          }
        }, ((l = (a = this._coreMeta) == null ? void 0 : a.options) != null && l.useKeyboard || ((s = this.system) == null ? void 0 : s.toLowerCase()) === "dos") && e.gameManager.setKeyboardEnabled(!0), (r = (i = this._coreMeta) == null ? void 0 : i.options) != null && r.supportsMouse && ((n = this.context) != null && n.canvas)) {
          const u = this.context.canvas;
          u.addEventListener("click", () => {
            var d;
            typeof document < "u" && document.pointerLockElement !== u && ((d = u.requestPointerLock) == null || d.call(u));
          });
        }
      } catch {
      }
  }
  /**
   * Fetches or decompresses the core's .js harness and .wasm binary.
   */
  async _acquireCoreBinaries(e) {
    var b, f, _, S, y;
    const a = J.get(this.id);
    if (a)
      return this._coreMeta = a.coreMeta, { jsBytes: a.js, wasmBytes: a.wasm };
    const l = (b = this.context) == null ? void 0 : b.assetBaseUrl;
    if (l) {
      const m = l.replace(/\/$/, "");
      try {
        const x = await fetch(`${m}/${e.bundleName}`);
        if (x.ok) {
          const P = new Uint8Array(await x.arrayBuffer()), O = await Y.decompress(
            P,
            "7z",
            (I) => {
              var T, G;
              (G = (T = this.context) == null ? void 0 : T.onLog) == null || G.call(
                T,
                `[EmulatorJSAdapter] Unpacking core: ${I}%`,
                "info"
              );
            }
          ), k = O[e.jsName], R = O[e.wasmName], V = he(O);
          if (k && R)
            return this._coreMeta = V, J.set(this.id, { js: k, wasm: R, coreMeta: V }), { jsBytes: k, wasmBytes: R };
        }
      } catch {
      }
      const h = `${m}/${e.jsName}`, g = `${m}/${e.wasmName}`;
      try {
        const [x, P] = await Promise.all([
          fetch(h),
          fetch(g)
        ]);
        if (x.ok && P.ok) {
          const [O, k] = await Promise.all([
            x.arrayBuffer(),
            P.arrayBuffer()
          ]), R = new Uint8Array(O), V = new Uint8Array(k);
          return J.set(this.id, { js: R, wasm: V }), { jsBytes: R, wasmBytes: V };
        }
      } catch {
      }
    }
    const s = `/emulatorjs-cores/${e.channel}/data/cores/${e.bundleName}`, i = `https://cdn.emulatorjs.org/${e.channel}/data/cores/${e.bundleName}`;
    (_ = (f = this.context) == null ? void 0 : f.onLog) == null || _.call(
      f,
      `[EmulatorJSAdapter] Downloading core archive: ${e.bundleName}...`,
      "info"
    );
    let r = null;
    try {
      const m = await fetch(s);
      m.ok && (r = new Uint8Array(await m.arrayBuffer()));
    } catch {
    }
    if (!r) {
      const m = await fetch(i);
      if (!m.ok)
        throw new Error(
          `[EmulatorJSAdapter] Failed to download core package from "${i}" (status: ${m.status})`
        );
      r = new Uint8Array(await m.arrayBuffer());
    }
    (y = (S = this.context) == null ? void 0 : S.onLog) == null || y.call(
      S,
      `[EmulatorJSAdapter] Unpacking ${e.bundleName} (7z)...`,
      "info"
    );
    const n = await Y.decompress(
      r,
      "7z",
      (m) => {
        var h, g;
        (g = (h = this.context) == null ? void 0 : h.onLog) == null || g.call(
          h,
          `[EmulatorJSAdapter] Unpacking core: ${m}%`,
          "info"
        );
      }
    ), o = n[e.jsName], u = n[e.wasmName], d = he(n);
    if (!o || !u)
      throw new Error(
        `[EmulatorJSAdapter] Archive "${e.bundleName}" is missing required files: ${e.jsName} or ${e.wasmName}`
      );
    return this._coreMeta = d, J.set(this.id, { js: o, wasm: u, coreMeta: d }), { jsBytes: o, wasmBytes: u };
  }
  /**
   * Downloads and unpacks firmware assets required by PPSSPP.
   */
  async _acquirePpssppAssets(e) {
    var r, n, o, u;
    if (le)
      return le;
    const a = "/emulatorjs-cores/stable/data/cores/ppsspp-assets.zip", l = e.assetsUrl || a;
    (n = (r = this.context) == null ? void 0 : r.onLog) == null || n.call(
      r,
      "[EmulatorJSAdapter] Downloading PPSSPP asset package...",
      "info"
    );
    let s = null;
    try {
      const d = await fetch(a);
      d.ok && (s = new Uint8Array(await d.arrayBuffer()));
    } catch {
    }
    if (!s) {
      const d = await fetch(l);
      if (!d.ok)
        throw new Error(
          `[EmulatorJSAdapter] Failed to download PPSSPP assets from "${l}"`
        );
      s = new Uint8Array(await d.arrayBuffer());
    }
    (u = (o = this.context) == null ? void 0 : o.onLog) == null || u.call(
      o,
      "[EmulatorJSAdapter] Unpacking PPSSPP system assets (ZIP)...",
      "info"
    );
    const i = await Y.decompress(
      s,
      "zip",
      (d) => {
        var b, f;
        (f = (b = this.context) == null ? void 0 : b.onLog) == null || f.call(
          b,
          `[EmulatorJSAdapter] Unpacking assets: ${d}%`,
          "info"
        );
      }
    );
    return le = i, i;
  }
  /**
   * Injects extracted PPSSPP files into the virtual filesystem.
   */
  _injectPpssppAssets(e, a) {
    this._ensureDirectories(e, "/PPSSPP"), this._ensureDirectories(
      e,
      "/home/web_user/retroarch/userdata/system/PPSSPP"
    );
    for (const [l, s] of Object.entries(a)) {
      const i = l.replace(/\\/g, "/").replace(/^\.?\/?ppsspp\//i, "");
      if (!i) continue;
      if (i.endsWith("/") || l.endsWith("/")) {
        const d = i.replace(/\/$/, "");
        d && (this._ensureDirectories(e, `/PPSSPP/${d}`), this._ensureDirectories(
          e,
          `/home/web_user/retroarch/userdata/system/PPSSPP/${d}`
        ));
        continue;
      }
      const r = `/PPSSPP/${i}`, n = `/home/web_user/retroarch/userdata/system/PPSSPP/${i}`, o = r.substring(0, r.lastIndexOf("/")), u = n.substring(0, n.lastIndexOf("/"));
      this._ensureDirectories(e, o), this._ensureDirectories(e, u);
      try {
        e.writeFile(r, s), e.writeFile(n, s);
      } catch {
      }
    }
  }
  /**
   * Appends a script element to the DOM and resolves when loaded.
   */
  _loadScriptTag(e) {
    return new Promise((a, l) => {
      var r;
      (r = this._scriptElement) != null && r.parentNode && (this._scriptElement.parentNode.removeChild(this._scriptElement), this._scriptElement = null);
      const s = typeof window < "u" ? window : globalThis;
      delete s.EJS_Runtime;
      const i = document.createElement("script");
      i.src = e, i.async = !0, i.onload = () => a(), i.onerror = () => l(
        new Error(
          `[EmulatorJSAdapter] Failed to load core script from ${e}`
        )
      ), this._scriptElement = i, document.head.appendChild(i);
    });
  }
  _ensureDirectories(e, a) {
    const l = a.split("/").filter((i) => i.length > 0);
    let s = "";
    for (const i of l) {
      s += `/${i}`;
      try {
        e.analyzePath(s).exists || e.mkdir(s);
      } catch {
      }
    }
  }
  _sendCommand(e) {
    if (this._module)
      try {
        typeof this._module.EmscriptenSendCommand == "function" ? this._module.EmscriptenSendCommand(e) : typeof this._module.ccall == "function" && this._module.ccall("EmscriptenSendCommand", null, ["string"], [e]);
      } catch {
      }
  }
  _dispatchKeyboardFallback(e, a) {
    var l;
    if (!this._isDispatchingFallback) {
      this._isDispatchingFallback = !0;
      try {
        const i = {
          4: { key: "ArrowUp", code: "ArrowUp", keyCode: 38 },
          5: { key: "ArrowDown", code: "ArrowDown", keyCode: 40 },
          6: { key: "ArrowLeft", code: "ArrowLeft", keyCode: 37 },
          7: { key: "ArrowRight", code: "ArrowRight", keyCode: 39 },
          0: { key: "z", code: "KeyZ", keyCode: 90 },
          // Circle / B
          8: { key: "x", code: "KeyX", keyCode: 88 },
          // Cross / A
          1: { key: "a", code: "KeyA", keyCode: 65 },
          // Square / Y
          9: { key: "s", code: "KeyS", keyCode: 83 },
          // Triangle / X
          2: { key: "Shift", code: "ShiftRight", keyCode: 16 },
          // Select
          3: { key: "Enter", code: "Enter", keyCode: 13 },
          // Start
          10: { key: "q", code: "KeyQ", keyCode: 81 },
          // L trigger
          11: { key: "w", code: "KeyW", keyCode: 87 },
          // R trigger
          100: { key: "h", code: "KeyH", keyCode: 72 },
          // Reset
          101: { key: "F2", code: "F2", keyCode: 113 },
          // Save State
          102: { key: "F4", code: "F4", keyCode: 115 }
          // Load State
        }[e];
        if (i && ((l = this.context) != null && l.canvas)) {
          const r = a ? "keydown" : "keyup", n = new KeyboardEvent(r, {
            key: i.key,
            code: i.code,
            keyCode: i.keyCode,
            which: i.keyCode,
            bubbles: !1,
            cancelable: !0
          });
          n._isRetroKitSynthetic = !0, this.context.canvas.dispatchEvent(n);
        }
      } finally {
        this._isDispatchingFallback = !1;
      }
    }
  }
  _findStateFiles(e) {
    const a = [], l = /* @__PURE__ */ new Set(), s = (i) => {
      if (!l.has(i)) {
        l.add(i);
        try {
          if (!e.analyzePath(i).exists) return;
          const r = e.readdir(i).filter((n) => n !== "." && n !== "..");
          for (const n of r) {
            const o = i === "/" ? `/${n}` : `${i}/${n}`;
            try {
              const u = e.stat(o);
              (e.isDir ? e.isDir(u.mode) : (u.mode & 16384) !== 0) ? o !== "/dev" && o !== "/proc" && s(o) : (o.includes(".state") || o.endsWith(".sav") || o.endsWith(".nv")) && a.push({
                path: o,
                data: new Uint8Array(e.readFile(o))
              });
            } catch {
            }
          }
        } catch {
        }
      }
    };
    return s("/home/web_user/retroarch/userdata/states"), s("/home/web_user/retroarch/userdata/content"), a;
  }
}
const Ce = {
  gambatte: [
    {
      id: "gambatte_gb_colorization",
      label: "gambatte_gb_colorization",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "auto",
          label: "auto"
        },
        {
          value: "GBC",
          label: "GBC"
        },
        {
          value: "SGB",
          label: "SGB"
        },
        {
          value: "internal",
          label: "internal"
        },
        {
          value: "custom",
          label: "custom"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "gambatte_gb_internal_palette",
      label: "Paleta interna",
      choices: [
        {
          value: "GB - DMG",
          label: "GB - DMG"
        },
        {
          value: "GB - Pocket",
          label: "GB - Pocket"
        },
        {
          value: "GB - Light",
          label: "GB - Light"
        },
        {
          value: "GBC - Blue",
          label: "GBC - Azul"
        },
        {
          value: "GBC - Brown",
          label: "GBC - Marrón"
        },
        {
          value: "GBC - Dark Blue",
          label: "GBC - Azul escuro"
        },
        {
          value: "GBC - Dark Brown",
          label: "GBC - Marrón escuro"
        },
        {
          value: "GBC - Dark Green",
          label: "GBC - Verde escuro"
        },
        {
          value: "GBC - Grayscale",
          label: "GBC - Escala de buxos"
        },
        {
          value: "GBC - Green",
          label: "GBC - Verde"
        },
        {
          value: "GBC - Inverted",
          label: "GBC - Inverted"
        },
        {
          value: "GBC - Orange",
          label: "GBC - Naranxa"
        },
        {
          value: "GBC - Pastel Mix",
          label: "GBC - Pastel Mix"
        },
        {
          value: "GBC - Red",
          label: "GBC - Coloráu"
        },
        {
          value: "GBC - Yellow",
          label: "GBC - Mariellu"
        },
        {
          value: "SGB - 1A",
          label: "SGB - 1A"
        },
        {
          value: "SGB - 1B",
          label: "SGB - 1B"
        },
        {
          value: "SGB - 1C",
          label: "SGB - 1C"
        },
        {
          value: "SGB - 1D",
          label: "SGB - 1D"
        },
        {
          value: "SGB - 1E",
          label: "SGB - 1E"
        },
        {
          value: "SGB - 1F",
          label: "SGB - 1F"
        },
        {
          value: "SGB - 1G",
          label: "SGB - 1G"
        },
        {
          value: "SGB - 1H",
          label: "SGB - 1H"
        },
        {
          value: "SGB - 2A",
          label: "SGB - 2A"
        },
        {
          value: "SGB - 2B",
          label: "SGB - 2B"
        },
        {
          value: "SGB - 2C",
          label: "SGB - 2C"
        },
        {
          value: "SGB - 2D",
          label: "SGB - 2D"
        },
        {
          value: "SGB - 2E",
          label: "SGB - 2E"
        },
        {
          value: "SGB - 2F",
          label: "SGB - 2F"
        },
        {
          value: "SGB - 2G",
          label: "SGB - 2G"
        },
        {
          value: "SGB - 2H",
          label: "SGB - 2H"
        },
        {
          value: "SGB - 3A",
          label: "SGB - 3A"
        },
        {
          value: "SGB - 3B",
          label: "SGB - 3B"
        },
        {
          value: "SGB - 3C",
          label: "SGB - 3C"
        },
        {
          value: "SGB - 3D",
          label: "SGB - 3D"
        },
        {
          value: "SGB - 3E",
          label: "SGB - 3E"
        },
        {
          value: "SGB - 3F",
          label: "SGB - 3F"
        },
        {
          value: "SGB - 3G",
          label: "SGB - 3G"
        },
        {
          value: "SGB - 3H",
          label: "SGB - 3H"
        },
        {
          value: "SGB - 4A",
          label: "SGB - 4A"
        },
        {
          value: "SGB - 4B",
          label: "SGB - 4B"
        },
        {
          value: "SGB - 4C",
          label: "SGB - 4C"
        },
        {
          value: "SGB - 4D",
          label: "SGB - 4D"
        },
        {
          value: "SGB - 4E",
          label: "SGB - 4E"
        },
        {
          value: "SGB - 4F",
          label: "SGB - 4F"
        },
        {
          value: "SGB - 4G",
          label: "SGB - 4G"
        },
        {
          value: "SGB - 4H",
          label: "SGB - 4H"
        },
        {
          value: "Special 1",
          label: "Especial 1"
        },
        {
          value: "Special 2",
          label: "Especial 2"
        },
        {
          value: "Special 3",
          label: "Especial 3"
        },
        {
          value: "Special 4 (TI-83 Legacy)",
          label: "Special 4 (TI-83 Legacy)"
        },
        {
          value: "TWB64 - Pack 1",
          label: "TWB64 - Paquete 1"
        },
        {
          value: "TWB64 - Pack 2",
          label: "TWB64 - Paquete 2"
        },
        {
          value: "TWB64 - Pack 3",
          label: "TWB64 - Paquete 3"
        },
        {
          value: "PixelShift - Pack 1",
          label: "PixelShift - Paquete 1"
        }
      ],
      defaultValue: "GB - DMG"
    },
    {
      id: "gambatte_gb_palette_twb64_1",
      label: "gambatte_gb_palette_twb64_1",
      choices: [
        {
          value: "TWB64 001 - Aqours Blue",
          label: "TWB64 001 - Aqours Blue"
        },
        {
          value: "TWB64 002 - Anime Expo Ver.",
          label: "TWB64 002 - Anime Expo Ver."
        },
        {
          value: "TWB64 003 - SpongeBob Yellow",
          label: "TWB64 003 - SpongeBob Yellow"
        },
        {
          value: "TWB64 004 - Patrick Star Pink",
          label: "TWB64 004 - Patrick Star Pink"
        },
        {
          value: "TWB64 005 - Neon Red",
          label: "TWB64 005 - Coloráu neón"
        },
        {
          value: "TWB64 006 - Neon Blue",
          label: "TWB64 006 - Azul neón"
        },
        {
          value: "TWB64 007 - Neon Yellow",
          label: "TWB64 007 - Mariellu neón"
        },
        {
          value: "TWB64 008 - Neon Green",
          label: "TWB64 008 - Verde neón"
        },
        {
          value: "TWB64 009 - Neon Pink",
          label: "TWB64 009 - Rosa neón"
        },
        {
          value: "TWB64 010 - Mario Red",
          label: "TWB64 010 - Mario Red"
        },
        {
          value: "TWB64 011 - Nick Orange",
          label: "TWB64 011 - Nick Orange"
        },
        {
          value: "TWB64 012 - Virtual Vision",
          label: "TWB64 012 - Virtual Vision"
        },
        {
          value: "TWB64 013 - Golden Wild",
          label: "TWB64 013 - Golden Wild"
        },
        {
          value: "TWB64 014 - DMG-099",
          label: "TWB64 014 - DMG-099"
        },
        {
          value: "TWB64 015 - Classic Blurple",
          label: "TWB64 015 - Classic Blurple"
        },
        {
          value: "TWB64 016 - 765 Production Ver.",
          label: "TWB64 016 - 765 Production Ver."
        },
        {
          value: "TWB64 017 - Superball Ivory",
          label: "TWB64 017 - Superball Ivory"
        },
        {
          value: "TWB64 018 - Crunchyroll Orange",
          label: "TWB64 018 - Crunchyroll Orange"
        },
        {
          value: "TWB64 019 - Muse Pink",
          label: "TWB64 019 - Muse Pink"
        },
        {
          value: "TWB64 020 - School Idol Blue",
          label: "TWB64 020 - School Idol Blue"
        },
        {
          value: "TWB64 021 - Gamate Ver.",
          label: "TWB64 021 - Gamate Ver."
        },
        {
          value: "TWB64 022 - Greenscale Ver.",
          label: "TWB64 022 - Greenscale Ver."
        },
        {
          value: "TWB64 023 - Odyssey Gold",
          label: "TWB64 023 - Odyssey Gold"
        },
        {
          value: "TWB64 024 - Super Saiyan God",
          label: "TWB64 024 - Super Saiyan God"
        },
        {
          value: "TWB64 025 - Super Saiyan Blue",
          label: "TWB64 025 - Super Saiyan Blue"
        },
        {
          value: "TWB64 026 - ANIMAX BLUE",
          label: "TWB64 026 - ANIMAX BLUE"
        },
        {
          value: "TWB64 027 - BMO Ver.",
          label: "TWB64 027 - BMO Ver."
        },
        {
          value: "TWB64 028 - Game.com Ver.",
          label: "TWB64 028 - Game.com Ver."
        },
        {
          value: "TWB64 029 - Sanrio Pink",
          label: "TWB64 029 - Sanrio Pink"
        },
        {
          value: "TWB64 030 - Timmy Turner Pink",
          label: "TWB64 030 - Timmy Turner Pink"
        },
        {
          value: "TWB64 031 - Fairly OddPalette",
          label: "TWB64 031 - Fairly OddPalette"
        },
        {
          value: "TWB64 032 - Danny Phantom Silver",
          label: "TWB64 032 - Danny Phantom Silver"
        },
        {
          value: "TWB64 033 - Link's Awakening DX Ver.",
          label: "TWB64 033 - Link's Awakening DX Ver."
        },
        {
          value: "TWB64 034 - Travel Wood",
          label: "TWB64 034 - Travel Wood"
        },
        {
          value: "TWB64 035 - Pokemon Ver.",
          label: "TWB64 035 - Pokemon Ver."
        },
        {
          value: "TWB64 036 - Game Grump Orange",
          label: "TWB64 036 - Game Grump Orange"
        },
        {
          value: "TWB64 037 - Scooby-Doo Mystery Ver.",
          label: "TWB64 037 - Scooby-Doo Mystery Ver."
        },
        {
          value: "TWB64 038 - Pokemon mini Ver.",
          label: "TWB64 038 - Pokemon mini Ver."
        },
        {
          value: "TWB64 039 - Supervision Ver.",
          label: "TWB64 039 - Supervision Ver."
        },
        {
          value: "TWB64 040 - DMG Ver.",
          label: "TWB64 040 - DMG Ver."
        },
        {
          value: "TWB64 041 - Pocket Ver.",
          label: "TWB64 041 - Pocket Ver."
        },
        {
          value: "TWB64 042 - Light Ver.",
          label: "TWB64 042 - Light Ver."
        },
        {
          value: "TWB64 043 - All Might Hero Palette",
          label: "TWB64 043 - All Might Hero Palette"
        },
        {
          value: "TWB64 044 - U.A. High School Uniform",
          label: "TWB64 044 - U.A. High School Uniform"
        },
        {
          value: "TWB64 045 - Pikachu Yellow",
          label: "TWB64 045 - Mariellu Pikachu"
        },
        {
          value: "TWB64 046 - Eevee Brown",
          label: "TWB64 046 - Marrón Eevee"
        },
        {
          value: "TWB64 047 - Microvision Ver.",
          label: "TWB64 047 - Microvision Ver."
        },
        {
          value: "TWB64 048 - TI-83 Ver.",
          label: "TWB64 048 - TI-83 Ver."
        },
        {
          value: "TWB64 049 - Aegis Cherry",
          label: "TWB64 049 - Aegis Cherry"
        },
        {
          value: "TWB64 050 - Labo Fawn",
          label: "TWB64 050 - Labo Fawn"
        },
        {
          value: "TWB64 051 - MILLION LIVE GOLD!",
          label: "TWB64 051 - MILLION LIVE GOLD!"
        },
        {
          value: "TWB64 052 - Squidward Sea Foam Green",
          label: "TWB64 052 - Squidward Sea Foam Green"
        },
        {
          value: "TWB64 053 - VMU Ver.",
          label: "TWB64 053 - VMU Ver."
        },
        {
          value: "TWB64 054 - Game Master Ver.",
          label: "TWB64 054 - Game Master Ver."
        },
        {
          value: "TWB64 055 - Android Green",
          label: "TWB64 055 - Verde Android"
        },
        {
          value: "TWB64 056 - Amazon Vision",
          label: "TWB64 056 - Amazon Vision"
        },
        {
          value: "TWB64 057 - Google Red",
          label: "TWB64 057 - Coloráu Google"
        },
        {
          value: "TWB64 058 - Google Blue",
          label: "TWB64 058 - Azul Google"
        },
        {
          value: "TWB64 059 - Google Yellow",
          label: "TWB64 059 - Mariellu Google"
        },
        {
          value: "TWB64 060 - Google Green",
          label: "TWB64 060 - Verde Google"
        },
        {
          value: "TWB64 061 - WonderSwan Ver.",
          label: "TWB64 061 - WonderSwan Ver."
        },
        {
          value: "TWB64 062 - Neo Geo Pocket Ver.",
          label: "TWB64 062 - Neo Geo Pocket Ver."
        },
        {
          value: "TWB64 063 - Dew Green",
          label: "TWB64 063 - Dew Green"
        },
        {
          value: "TWB64 064 - Coca-Cola Vision",
          label: "TWB64 064 - Coca-Cola Vision"
        },
        {
          value: "TWB64 065 - GameKing Ver.",
          label: "TWB64 065 - GameKing Ver."
        },
        {
          value: "TWB64 066 - Do The Dew Ver.",
          label: "TWB64 066 - Do The Dew Ver."
        },
        {
          value: "TWB64 067 - Digivice Ver.",
          label: "TWB64 067 - Digivice Ver."
        },
        {
          value: "TWB64 068 - Bikini Bottom Ver.",
          label: "TWB64 068 - Bikini Bottom Ver."
        },
        {
          value: "TWB64 069 - Blossom Pink",
          label: "TWB64 069 - Blossom Pink"
        },
        {
          value: "TWB64 070 - Bubbles Blue",
          label: "TWB64 070 - Bubbles Blue"
        },
        {
          value: "TWB64 071 - Buttercup Green",
          label: "TWB64 071 - Buttercup Green"
        },
        {
          value: "TWB64 072 - NASCAR Ver.",
          label: "TWB64 072 - NASCAR Ver."
        },
        {
          value: "TWB64 073 - Lemon-Lime Green",
          label: "TWB64 073 - Lemon-Lime Green"
        },
        {
          value: "TWB64 074 - Mega Man V Ver.",
          label: "TWB64 074 - Mega Man V Ver."
        },
        {
          value: "TWB64 075 - Tamagotchi Ver.",
          label: "TWB64 075 - Tamagotchi Ver."
        },
        {
          value: "TWB64 076 - Phantom Red",
          label: "TWB64 076 - Phantom Red"
        },
        {
          value: "TWB64 077 - Halloween Ver.",
          label: "TWB64 077 - Halloween Ver."
        },
        {
          value: "TWB64 078 - Christmas Ver.",
          label: "TWB64 078 - Christmas Ver."
        },
        {
          value: "TWB64 079 - Cardcaptor Pink",
          label: "TWB64 079 - Cardcaptor Pink"
        },
        {
          value: "TWB64 080 - Pretty Guardian Gold",
          label: "TWB64 080 - Pretty Guardian Gold"
        },
        {
          value: "TWB64 081 - Camouflage Ver.",
          label: "TWB64 081 - Camouflage Ver."
        },
        {
          value: "TWB64 082 - Legendary Super Saiyan",
          label: "TWB64 082 - Legendary Super Saiyan"
        },
        {
          value: "TWB64 083 - Super Saiyan Rose",
          label: "TWB64 083 - Super Saiyan Rose"
        },
        {
          value: "TWB64 084 - Super Saiyan",
          label: "TWB64 084 - Super Saiyan"
        },
        {
          value: "TWB64 085 - Perfected Ultra Instinct",
          label: "TWB64 085 - Perfected Ultra Instinct"
        },
        {
          value: "TWB64 086 - Saint Snow Red",
          label: "TWB64 086 - Saint Snow Red"
        },
        {
          value: "TWB64 087 - Yellow Banana",
          label: "TWB64 087 - Yellow Banana"
        },
        {
          value: "TWB64 088 - Green Banana",
          label: "TWB64 088 - Green Banana"
        },
        {
          value: "TWB64 089 - Super Saiyan 3",
          label: "TWB64 089 - Super Saiyan 3"
        },
        {
          value: "TWB64 090 - Super Saiyan Blue Evolved",
          label: "TWB64 090 - Super Saiyan Blue Evolved"
        },
        {
          value: "TWB64 091 - Pocket Tales Ver.",
          label: "TWB64 091 - Pocket Tales Ver."
        },
        {
          value: "TWB64 092 - Investigation Yellow",
          label: "TWB64 092 - Investigation Yellow"
        },
        {
          value: "TWB64 093 - S.E.E.S. Blue",
          label: "TWB64 093 - S.E.E.S. Blue"
        },
        {
          value: "TWB64 094 - Ultra Instinct Sign",
          label: "TWB64 094 - Ultra Instinct Sign"
        },
        {
          value: "TWB64 095 - Hokage Orange",
          label: "TWB64 095 - Hokage Orange"
        },
        {
          value: "TWB64 096 - Straw Hat Red",
          label: "TWB64 096 - Straw Hat Red"
        },
        {
          value: "TWB64 097 - Sword Art Cyan",
          label: "TWB64 097 - Sword Art Cyan"
        },
        {
          value: "TWB64 098 - Deku Alpha Emerald",
          label: "TWB64 098 - Deku Alpha Emerald"
        },
        {
          value: "TWB64 099 - Blue Stripes Ver.",
          label: "TWB64 099 - Blue Stripes Ver."
        },
        {
          value: "TWB64 100 - Precure Marble Raspberry",
          label: "TWB64 100 - Precure Marble Raspberry"
        }
      ],
      defaultValue: "TWB64 001 - Aqours Blue"
    },
    {
      id: "gambatte_gb_palette_twb64_2",
      label: "gambatte_gb_palette_twb64_2",
      choices: [
        {
          value: "TWB64 101 - 765PRO Pink",
          label: "TWB64 101 - Rosa 765PRO"
        },
        {
          value: "TWB64 102 - CINDERELLA Blue",
          label: "TWB64 102 - Azul CINDERELLA"
        },
        {
          value: "TWB64 103 - MILLION Yellow!",
          label: "TWB64 103 - MILLION Yellow!"
        },
        {
          value: "TWB64 104 - SideM Green",
          label: "TWB64 104 - Verde SideM"
        },
        {
          value: "TWB64 105 - SHINY Sky Blue",
          label: "TWB64 105 - SHINY Sky Blue"
        },
        {
          value: "TWB64 106 - Angry Volcano Ver.",
          label: "TWB64 106 - Angry Volcano Ver."
        },
        {
          value: "TWB64 107 - NBA Vision",
          label: "TWB64 107 - NBA Vision"
        },
        {
          value: "TWB64 108 - NFL Vision",
          label: "TWB64 108 - NFL Vision"
        },
        {
          value: "TWB64 109 - MLB Vision",
          label: "TWB64 109 - MLB Vision"
        },
        {
          value: "TWB64 110 - Anime Digivice Ver.",
          label: "TWB64 110 - Anime Digivice Ver."
        },
        {
          value: "TWB64 111 - Aquatic Iro",
          label: "TWB64 111 - Aquatic Iro"
        },
        {
          value: "TWB64 112 - Tea Midori",
          label: "TWB64 112 - Tea Midori"
        },
        {
          value: "TWB64 113 - Sakura Pink",
          label: "TWB64 113 - Sakura Pink"
        },
        {
          value: "TWB64 114 - Wisteria Murasaki",
          label: "TWB64 114 - Wisteria Murasaki"
        },
        {
          value: "TWB64 115 - Oni Aka",
          label: "TWB64 115 - Oni Aka"
        },
        {
          value: "TWB64 116 - Golden Kiiro",
          label: "TWB64 116 - Golden Kiiro"
        },
        {
          value: "TWB64 117 - Silver Shiro",
          label: "TWB64 117 - Silver Shiro"
        },
        {
          value: "TWB64 118 - Fruity Orange",
          label: "TWB64 118 - Fruity Orange"
        },
        {
          value: "TWB64 119 - AKB48 Pink",
          label: "TWB64 119 - Rosa AKB48"
        },
        {
          value: "TWB64 120 - Miku Blue",
          label: "TWB64 120 - Azul Miku"
        },
        {
          value: "TWB64 121 - Tri Digivice Ver.",
          label: "TWB64 121 - Tri Digivice Ver."
        },
        {
          value: "TWB64 122 - Survey Corps Uniform",
          label: "TWB64 122 - Survey Corps Uniform"
        },
        {
          value: "TWB64 123 - Island Green",
          label: "TWB64 123 - Island Green"
        },
        {
          value: "TWB64 124 - Nogizaka46 Purple",
          label: "TWB64 124 - Nogizaka46 Purple"
        },
        {
          value: "TWB64 125 - Ninja Turtle Green",
          label: "TWB64 125 - Ninja Turtle Green"
        },
        {
          value: "TWB64 126 - Slime Blue",
          label: "TWB64 126 - Slime Blue"
        },
        {
          value: "TWB64 127 - Lime Midori",
          label: "TWB64 127 - Lime Midori"
        },
        {
          value: "TWB64 128 - Ghostly Aoi",
          label: "TWB64 128 - Ghostly Aoi"
        },
        {
          value: "TWB64 129 - Retro Bogeda",
          label: "TWB64 129 - Retro Bogeda"
        },
        {
          value: "TWB64 130 - Royal Blue",
          label: "TWB64 130 - Royal Blue"
        },
        {
          value: "TWB64 131 - Neon Purple",
          label: "TWB64 131 - Moráu neón"
        },
        {
          value: "TWB64 132 - Neon Orange",
          label: "TWB64 132 - Naranxa neón"
        },
        {
          value: "TWB64 133 - Moonlight Vision",
          label: "TWB64 133 - Moonlight Vision"
        },
        {
          value: "TWB64 134 - Rising Sun Red",
          label: "TWB64 134 - Rising Sun Red"
        },
        {
          value: "TWB64 135 - Burger King Color Combo",
          label: "TWB64 135 - Burger King Color Combo"
        },
        {
          value: "TWB64 136 - Grand Zeno Coat",
          label: "TWB64 136 - Grand Zeno Coat"
        },
        {
          value: "TWB64 137 - Pac-Man Yellow",
          label: "TWB64 137 - Mariellu Pac-Man"
        },
        {
          value: "TWB64 138 - Irish Green",
          label: "TWB64 138 - Verde irlandés"
        },
        {
          value: "TWB64 139 - Goku Gi",
          label: "TWB64 139 - Goku Gi"
        },
        {
          value: "TWB64 140 - Dragon Ball Orange",
          label: "TWB64 140 - Dragon Ball Orange"
        },
        {
          value: "TWB64 141 - Christmas Gold",
          label: "TWB64 141 - Christmas Gold"
        },
        {
          value: "TWB64 142 - Pepsi Vision",
          label: "TWB64 142 - Pepsi Vision"
        },
        {
          value: "TWB64 143 - Bubblun Green",
          label: "TWB64 143 - Bubblun Green"
        },
        {
          value: "TWB64 144 - Bobblun Blue",
          label: "TWB64 144 - Bobblun Blue"
        },
        {
          value: "TWB64 145 - Baja Blast Storm",
          label: "TWB64 145 - Baja Blast Storm"
        },
        {
          value: "TWB64 146 - Olympic Gold",
          label: "TWB64 146 - Olympic Gold"
        },
        {
          value: "TWB64 147 - LisAni Orange!",
          label: "TWB64 147 - LisAni Orange!"
        },
        {
          value: "TWB64 148 - Liella Purple!",
          label: "TWB64 148 - Liella Purple!"
        },
        {
          value: "TWB64 149 - Olympic Silver",
          label: "TWB64 149 - Olympic Silver"
        },
        {
          value: "TWB64 150 - Olympic Bronze",
          label: "TWB64 150 - Olympic Bronze"
        },
        {
          value: "TWB64 151 - ANA Flight Blue",
          label: "TWB64 151 - ANA Flight Blue"
        },
        {
          value: "TWB64 152 - Nijigasaki Orange",
          label: "TWB64 152 - Nijigasaki Orange"
        },
        {
          value: "TWB64 153 - Holoblue",
          label: "TWB64 153 - Holoblue"
        },
        {
          value: "TWB64 154 - WWE White and Red",
          label: "TWB64 154 - WWE White and Red"
        },
        {
          value: "TWB64 155 - Yoshi Egg Green",
          label: "TWB64 155 - Yoshi Egg Green"
        },
        {
          value: "TWB64 156 - Pokedex Red",
          label: "TWB64 156 - Coloráu Pokédex"
        },
        {
          value: "TWB64 157 - FamilyMart Vision",
          label: "TWB64 157 - FamilyMart Vision"
        },
        {
          value: "TWB64 158 - Xbox Green",
          label: "TWB64 158 - Verde Xbox"
        },
        {
          value: "TWB64 159 - Sonic Mega Blue",
          label: "TWB64 159 - Sonic Mega Blue"
        },
        {
          value: "TWB64 160 - Sprite Green",
          label: "TWB64 160 - Sprite Green"
        },
        {
          value: "TWB64 161 - Scarlett Green",
          label: "TWB64 161 - Scarlett Green"
        },
        {
          value: "TWB64 162 - Glitchy Blue",
          label: "TWB64 162 - Glitchy Blue"
        },
        {
          value: "TWB64 163 - Classic LCD",
          label: "TWB64 163 - Classic LCD"
        },
        {
          value: "TWB64 164 - 3DS Virtual Console Ver.",
          label: "TWB64 164 - 3DS Virtual Console Ver."
        },
        {
          value: "TWB64 165 - PocketStation Ver.",
          label: "TWB64 165 - PocketStation Ver."
        },
        {
          value: "TWB64 166 - Timeless Gold and Red",
          label: "TWB64 166 - Timeless Gold and Red"
        },
        {
          value: "TWB64 167 - Smurfy Blue",
          label: "TWB64 167 - Azul estrunfín"
        },
        {
          value: "TWB64 168 - Swampy Ogre Green",
          label: "TWB64 168 - Swampy Ogre Green"
        },
        {
          value: "TWB64 169 - Sailor Spinach Green",
          label: "TWB64 169 - Sailor Spinach Green"
        },
        {
          value: "TWB64 170 - Shenron Green",
          label: "TWB64 170 - Shenron Green"
        },
        {
          value: "TWB64 171 - Berserk Blood",
          label: "TWB64 171 - Berserk Blood"
        },
        {
          value: "TWB64 172 - Super Star Pink",
          label: "TWB64 172 - Super Star Pink"
        },
        {
          value: "TWB64 173 - Gamebuino Classic Ver.",
          label: "TWB64 173 - Gamebuino Classic Ver."
        },
        {
          value: "TWB64 174 - Barbie Pink",
          label: "TWB64 174 - Rosa Barbie"
        },
        {
          value: "TWB64 175 - YOASOBI AMARANTH",
          label: "TWB64 175 - YOASOBI AMARANTH"
        },
        {
          value: "TWB64 176 - Nokia 3310 Ver.",
          label: "TWB64 176 - Nokia 3310 Ver."
        },
        {
          value: "TWB64 177 - Clover Green",
          label: "TWB64 177 - Clover Green"
        },
        {
          value: "TWB64 178 - Goku GT Gi",
          label: "TWB64 178 - Goku GT Gi"
        },
        {
          value: "TWB64 179 - Famicom Disk Yellow",
          label: "TWB64 179 - Famicom Disk Yellow"
        },
        {
          value: "TWB64 180 - Team Rocket Uniform",
          label: "TWB64 180 - Team Rocket Uniform"
        },
        {
          value: "TWB64 181 - SEIKO Timely Vision",
          label: "TWB64 181 - SEIKO Timely Vision"
        },
        {
          value: "TWB64 182 - PASTEL109",
          label: "TWB64 182 - PASTEL109"
        },
        {
          value: "TWB64 183 - Doraemon Tricolor",
          label: "TWB64 183 - Doraemon Tricolor"
        },
        {
          value: "TWB64 184 - Fury Blue",
          label: "TWB64 184 - Fury Blue"
        },
        {
          value: "TWB64 185 - GOOD SMILE VISION",
          label: "TWB64 185 - GOOD SMILE VISION"
        },
        {
          value: "TWB64 186 - Puyo Puyo Green",
          label: "TWB64 186 - Puyo Puyo Green"
        },
        {
          value: "TWB64 187 - Circle K Color Combo",
          label: "TWB64 187 - Circle K Color Combo"
        },
        {
          value: "TWB64 188 - Pizza Hut Red",
          label: "TWB64 188 - Coloráu Pizza Hut"
        },
        {
          value: "TWB64 189 - Emerald Green",
          label: "TWB64 189 - Verde esmeralda"
        },
        {
          value: "TWB64 190 - Grand Ivory",
          label: "TWB64 190 - Grand Ivory"
        },
        {
          value: "TWB64 191 - Demon's Gold",
          label: "TWB64 191 - Demon's Gold"
        },
        {
          value: "TWB64 192 - SEGA Tokyo Blue",
          label: "TWB64 192 - Azul SEGA Tokiu"
        },
        {
          value: "TWB64 193 - Champion's Tunic",
          label: "TWB64 193 - Champion's Tunic"
        },
        {
          value: "TWB64 194 - DK Barrel Brown",
          label: "TWB64 194 - DK Barrel Brown"
        },
        {
          value: "TWB64 195 - EVA-01",
          label: "TWB64 195 - EVA-01"
        },
        {
          value: "TWB64 196 - Wild West Vision",
          label: "TWB64 196 - Wild West Vision"
        },
        {
          value: "TWB64 197 - Optimus Prime Palette",
          label: "TWB64 197 - Optimus Prime Palette"
        },
        {
          value: "TWB64 198 - Niconico Sea Green",
          label: "TWB64 198 - Niconico Sea Green"
        },
        {
          value: "TWB64 199 - Duracell Copper",
          label: "TWB64 199 - Duracell Copper"
        },
        {
          value: "TWB64 200 - TOKYO SKYTREE CLOUDY BLUE",
          label: "TWB64 200 - TOKYO SKYTREE CLOUDY BLUE"
        }
      ],
      defaultValue: "TWB64 101 - 765PRO Pink"
    },
    {
      id: "gambatte_gb_palette_twb64_3",
      label: "gambatte_gb_palette_twb64_3",
      choices: [
        {
          value: "TWB64 201 - DMG-GOLD",
          label: "TWB64 201 - DMG-GOLD"
        },
        {
          value: "TWB64 202 - LCD Clock Green",
          label: "TWB64 202 - LCD Clock Green"
        },
        {
          value: "TWB64 203 - Famicom Frenzy",
          label: "TWB64 203 - Famicom Frenzy"
        },
        {
          value: "TWB64 204 - DK Arcade Blue",
          label: "TWB64 204 - DK Arcade Blue"
        },
        {
          value: "TWB64 205 - Advanced Indigo",
          label: "TWB64 205 - Advanced Indigo"
        },
        {
          value: "TWB64 206 - Ultra Black",
          label: "TWB64 206 - Ultra Black"
        },
        {
          value: "TWB64 207 - Chaos Emerald Green",
          label: "TWB64 207 - Chaos Emerald Green"
        },
        {
          value: "TWB64 208 - Blue Bomber Vision",
          label: "TWB64 208 - Blue Bomber Vision"
        },
        {
          value: "TWB64 209 - Krispy Kreme Vision",
          label: "TWB64 209 - Krispy Kreme Vision"
        },
        {
          value: "TWB64 210 - Steam Gray",
          label: "TWB64 210 - Steam Gray"
        },
        {
          value: "TWB64 211 - Dream Land GB Ver.",
          label: "TWB64 211 - Dream Land GB Ver."
        },
        {
          value: "TWB64 212 - Pokemon Pinball Ver.",
          label: "TWB64 212 - Pokemon Pinball Ver."
        },
        {
          value: "TWB64 213 - Poketch Ver.",
          label: "TWB64 213 - Poketch Ver."
        },
        {
          value: "TWB64 214 - COLLECTION of SaGa Ver.",
          label: "TWB64 214 - COLLECTION of SaGa Ver."
        },
        {
          value: "TWB64 215 - Rocky-Valley Holiday",
          label: "TWB64 215 - Rocky-Valley Holiday"
        },
        {
          value: "TWB64 216 - Giga Kiwi DMG",
          label: "TWB64 216 - Giga Kiwi DMG"
        },
        {
          value: "TWB64 217 - DMG Pea Green",
          label: "TWB64 217 - DMG Pea Green"
        },
        {
          value: "TWB64 218 - Timing Hero Ver.",
          label: "TWB64 218 - Timing Hero Ver."
        },
        {
          value: "TWB64 219 - Invincible Yellow and Blue",
          label: "TWB64 219 - Invincible Yellow and Blue"
        },
        {
          value: "TWB64 220 - Grinchy Green",
          label: "TWB64 220 - Grinchy Green"
        },
        {
          value: "TWB64 221 - Animate Vision",
          label: "TWB64 221 - Animate Vision"
        },
        {
          value: "TWB64 222 - School Idol Mix",
          label: "TWB64 222 - School Idol Mix"
        },
        {
          value: "TWB64 223 - Green Awakening",
          label: "TWB64 223 - Green Awakening"
        },
        {
          value: "TWB64 224 - Goomba Brown",
          label: "TWB64 224 - Goomba Brown"
        },
        {
          value: "TWB64 225 - WarioWare MicroBlue",
          label: "TWB64 225 - WarioWare MicroBlue"
        },
        {
          value: "TWB64 226 - KonoSuba Sherbet",
          label: "TWB64 226 - KonoSuba Sherbet"
        },
        {
          value: "TWB64 227 - Spooky Purple",
          label: "TWB64 227 - Spooky Purple"
        },
        {
          value: "TWB64 228 - Treasure Gold",
          label: "TWB64 228 - Treasure Gold"
        },
        {
          value: "TWB64 229 - Cherry Blossom Pink",
          label: "TWB64 229 - Cherry Blossom Pink"
        },
        {
          value: "TWB64 230 - Golden Trophy",
          label: "TWB64 230 - Troféu d'oru"
        },
        {
          value: "TWB64 231 - Glacial Winter Blue",
          label: "TWB64 231 - Glacial Winter Blue"
        },
        {
          value: "TWB64 232 - Leprechaun Green",
          label: "TWB64 232 - Leprechaun Green"
        },
        {
          value: "TWB64 233 - SAITAMA SUPER BLUE",
          label: "TWB64 233 - SAITAMA SUPER BLUE"
        },
        {
          value: "TWB64 234 - SAITAMA SUPER GREEN",
          label: "TWB64 234 - SAITAMA SUPER GREEN"
        },
        {
          value: "TWB64 235 - Duolingo Green",
          label: "TWB64 235 - Duolingo Green"
        },
        {
          value: "TWB64 236 - Super Mushroom Vision",
          label: "TWB64 236 - Super Mushroom Vision"
        },
        {
          value: "TWB64 237 - Ancient Hisuian Brown",
          label: "TWB64 237 - Ancient Hisuian Brown"
        },
        {
          value: "TWB64 238 - Sky Pop Ivory",
          label: "TWB64 238 - Sky Pop Ivory"
        },
        {
          value: "TWB64 239 - LAWSON BLUE",
          label: "TWB64 239 - LAWSON BLUE"
        },
        {
          value: "TWB64 240 - Anime Expo Red",
          label: "TWB64 240 - Anime Expo Red"
        },
        {
          value: "TWB64 241 - Brilliant Diamond Blue",
          label: "TWB64 241 - Brilliant Diamond Blue"
        },
        {
          value: "TWB64 242 - Shining Pearl Pink",
          label: "TWB64 242 - Shining Pearl Pink"
        },
        {
          value: "TWB64 243 - Funimation Melon",
          label: "TWB64 243 - Funimation Melon"
        },
        {
          value: "TWB64 244 - Teyvat Brown",
          label: "TWB64 244 - Teyvat Brown"
        },
        {
          value: "TWB64 245 - Chozo Blue",
          label: "TWB64 245 - Chozo Blue"
        },
        {
          value: "TWB64 246 - Spotify Green",
          label: "TWB64 246 - Verde Spotify"
        },
        {
          value: "TWB64 247 - Dr Pepper Red",
          label: "TWB64 247 - Dr Pepper Red"
        },
        {
          value: "TWB64 248 - NHK Silver Gray",
          label: "TWB64 248 - NHK Silver Gray"
        },
        {
          value: "TWB64 249 - Dunkin' Vision",
          label: "TWB64 249 - Dunkin' Vision"
        },
        {
          value: "TWB64 250 - Deku Gamma Palette",
          label: "TWB64 250 - Deku Gamma Palette"
        },
        {
          value: "TWB64 251 - Universal Studios Blue",
          label: "TWB64 251 - Universal Studios Blue"
        },
        {
          value: "TWB64 252 - Hogwarts Goldius",
          label: "TWB64 252 - Hogwarts Goldius"
        },
        {
          value: "TWB64 253 - Kentucky Fried Red",
          label: "TWB64 253 - Kentucky Fried Red"
        },
        {
          value: "TWB64 254 - Cheeto Orange",
          label: "TWB64 254 - Cheeto Orange"
        },
        {
          value: "TWB64 255 - Namco Idol Pink",
          label: "TWB64 255 - Namco Idol Pink"
        },
        {
          value: "TWB64 256 - Domino's Pizza Vision",
          label: "TWB64 256 - Domino's Pizza Vision"
        },
        {
          value: "TWB64 257 - Pac-Man Vision",
          label: "TWB64 257 - Pac-Man Vision"
        },
        {
          value: "TWB64 258 - Bill's PC Screen",
          label: "TWB64 258 - Bill's PC Screen"
        },
        {
          value: "TWB64 259 - Ebott Prolouge",
          label: "TWB64 259 - Ebott Prolouge"
        },
        {
          value: "TWB64 260 - Fool's Gold and Silver",
          label: "TWB64 260 - Fool's Gold and Silver"
        },
        {
          value: "TWB64 261 - UTA VISION",
          label: "TWB64 261 - UTA VISION"
        },
        {
          value: "TWB64 262 - Metallic Paldea Brass",
          label: "TWB64 262 - Metallic Paldea Brass"
        },
        {
          value: "TWB64 263 - Classy Christmas",
          label: "TWB64 263 - Classy Christmas"
        },
        {
          value: "TWB64 264 - Winter Christmas",
          label: "TWB64 264 - Winter Christmas"
        },
        {
          value: "TWB64 265 - IDOL WORLD TRICOLOR!!!",
          label: "TWB64 265 - IDOL WORLD TRICOLOR!!!"
        },
        {
          value: "TWB64 266 - Inkling Tricolor",
          label: "TWB64 266 - Inkling Tricolor"
        },
        {
          value: "TWB64 267 - 7-Eleven Color Combo",
          label: "TWB64 267 - 7-Eleven Color Combo"
        },
        {
          value: "TWB64 268 - PAC-PALETTE",
          label: "TWB64 268 - PAC-PALETTE"
        },
        {
          value: "TWB64 269 - Vulnerable Blue",
          label: "TWB64 269 - Vulnerable Blue"
        },
        {
          value: "TWB64 270 - Nightvision Green",
          label: "TWB64 270 - Nightvision Green"
        },
        {
          value: "TWB64 271 - Bandai Namco Tricolor",
          label: "TWB64 271 - Bandai Namco Tricolor"
        },
        {
          value: "TWB64 272 - Gold, Silver, and Bronze",
          label: "TWB64 272 - Gold, Silver, and Bronze"
        },
        {
          value: "TWB64 273 - Deku Vigilante Palette",
          label: "TWB64 273 - Deku Vigilante Palette"
        },
        {
          value: "TWB64 274 - Super Famicom Supreme",
          label: "TWB64 274 - Super Famicom Supreme"
        },
        {
          value: "TWB64 275 - Absorbent and Yellow",
          label: "TWB64 275 - Absorbent and Yellow"
        },
        {
          value: "TWB64 276 - 765PRO TRICOLOR",
          label: "TWB64 276 - 765PRO TRICOLOR"
        },
        {
          value: "TWB64 277 - GameCube Glimmer",
          label: "TWB64 277 - GameCube Glimmer"
        },
        {
          value: "TWB64 278 - 1st Vision Pastel",
          label: "TWB64 278 - 1st Vision Pastel"
        },
        {
          value: "TWB64 279 - Perfect Majin Emperor",
          label: "TWB64 279 - Perfect Majin Emperor"
        },
        {
          value: "TWB64 280 - J-Pop Idol Sherbet",
          label: "TWB64 280 - J-Pop Idol Sherbet"
        },
        {
          value: "TWB64 281 - Ryuuguu Sunset",
          label: "TWB64 281 - Ryuuguu Sunset"
        },
        {
          value: "TWB64 282 - Tropical Starfall",
          label: "TWB64 282 - Tropical Starfall"
        },
        {
          value: "TWB64 283 - Colorful Horizons",
          label: "TWB64 283 - Colorful Horizons"
        },
        {
          value: "TWB64 284 - BLACKPINK BLINK PINK",
          label: "TWB64 284 - BLACKPINK BLINK PINK"
        },
        {
          value: "TWB64 285 - DMG-SWITCH",
          label: "TWB64 285 - DMG-SWITCH"
        },
        {
          value: "TWB64 286 - POCKET SWITCH",
          label: "TWB64 286 - POCKET SWITCH"
        },
        {
          value: "TWB64 287 - Sunny Passion Paradise",
          label: "TWB64 287 - Sunny Passion Paradise"
        },
        {
          value: "TWB64 288 - Saiyan Beast Silver",
          label: "TWB64 288 - Saiyan Beast Silver"
        },
        {
          value: "TWB64 289 - RADIANT SMILE RAMP",
          label: "TWB64 289 - RADIANT SMILE RAMP"
        },
        {
          value: "TWB64 290 - A-RISE BLUE",
          label: "TWB64 290 - A-RISE BLUE"
        },
        {
          value: "TWB64 291 - TROPICAL TWICE APRICOT",
          label: "TWB64 291 - TROPICAL TWICE APRICOT"
        },
        {
          value: "TWB64 292 - Odyssey Boy",
          label: "TWB64 292 - Odyssey Boy"
        },
        {
          value: "TWB64 293 - Frog Coin Green",
          label: "TWB64 293 - Frog Coin Green"
        },
        {
          value: "TWB64 294 - Garfield Vision",
          label: "TWB64 294 - Garfield Vision"
        },
        {
          value: "TWB64 295 - Bedrock Caveman Vision",
          label: "TWB64 295 - Bedrock Caveman Vision"
        },
        {
          value: "TWB64 296 - BANGTAN ARMY PURPLE",
          label: "TWB64 296 - BANGTAN ARMY PURPLE"
        },
        {
          value: "TWB64 297 - LE SSERAFIM FEARLESS BLUE",
          label: "TWB64 297 - LE SSERAFIM FEARLESS BLUE"
        },
        {
          value: "TWB64 298 - Baja Blast Beach",
          label: "TWB64 298 - Baja Blast Beach"
        },
        {
          value: "TWB64 299 - 3DS Virtual Console Green",
          label: "TWB64 299 - 3DS Virtual Console Green"
        },
        {
          value: "TWB64 300 - Wonder Purple",
          label: "TWB64 300 - Wonder Purple"
        }
      ],
      defaultValue: "TWB64 201 - DMG-GOLD"
    },
    {
      id: "gambatte_gb_palette_pixelshift_1",
      label: "gambatte_gb_palette_pixelshift_1",
      choices: [
        {
          value: "PixelShift 01 - Arctic Green",
          label: "PixelShift 01 - Arctic Green"
        },
        {
          value: "PixelShift 02 - Arduboy",
          label: "PixelShift 02 - Arduboy"
        },
        {
          value: "PixelShift 03 - BGB 0.3 Emulator",
          label: "PixelShift 03 - BGB 0.3 Emulator"
        },
        {
          value: "PixelShift 04 - Camouflage",
          label: "PixelShift 04 - Camouflage"
        },
        {
          value: "PixelShift 05 - Chocolate Bar",
          label: "PixelShift 05 - Chocolate Bar"
        },
        {
          value: "PixelShift 06 - CMYK",
          label: "PixelShift 06 - CMYK"
        },
        {
          value: "PixelShift 07 - Cotton Candy",
          label: "PixelShift 07 - Cotton Candy"
        },
        {
          value: "PixelShift 08 - Easy Greens",
          label: "PixelShift 08 - Easy Greens"
        },
        {
          value: "PixelShift 09 - Gamate",
          label: "PixelShift 09 - Gamate"
        },
        {
          value: "PixelShift 10 - Game Boy Light",
          label: "PixelShift 10 - Game Boy Light"
        },
        {
          value: "PixelShift 11 - Game Boy Pocket",
          label: "PixelShift 11 - Game Boy Pocket"
        },
        {
          value: "PixelShift 12 - Game Boy Pocket Alt",
          label: "PixelShift 12 - Game Boy Pocket Alt"
        },
        {
          value: "PixelShift 13 - Game Pocket Computer",
          label: "PixelShift 13 - Game Pocket Computer"
        },
        {
          value: "PixelShift 14 - Game & Watch Ball",
          label: "PixelShift 14 - Game & Watch Ball"
        },
        {
          value: "PixelShift 15 - GB Backlight Blue",
          label: "PixelShift 15 - GB Backlight Blue"
        },
        {
          value: "PixelShift 16 - GB Backlight Faded",
          label: "PixelShift 16 - GB Backlight Faded"
        },
        {
          value: "PixelShift 17 - GB Backlight Orange",
          label: "PixelShift 17 - GB Backlight Orange"
        },
        {
          value: "PixelShift 18 - GB Backlight White ",
          label: "PixelShift 18 - GB Backlight White "
        },
        {
          value: "PixelShift 19 - GB Backlight Yellow Dark",
          label: "PixelShift 19 - GB Backlight Yellow Dark"
        },
        {
          value: "PixelShift 20 - GB Bootleg",
          label: "PixelShift 20 - GB Bootleg"
        },
        {
          value: "PixelShift 21 - GB Hunter",
          label: "PixelShift 21 - GB Hunter"
        },
        {
          value: "PixelShift 22 - GB Kiosk",
          label: "PixelShift 22 - GB Kiosk"
        },
        {
          value: "PixelShift 23 - GB Kiosk 2",
          label: "PixelShift 23 - GB Kiosk 2"
        },
        {
          value: "PixelShift 24 - GB New",
          label: "PixelShift 24 - GB New"
        },
        {
          value: "PixelShift 25 - GB Nuked",
          label: "PixelShift 25 - GB Nuked"
        },
        {
          value: "PixelShift 26 - GB Old",
          label: "PixelShift 26 - GB Old"
        },
        {
          value: "PixelShift 27 - GBP Bivert",
          label: "PixelShift 27 - GBP Bivert"
        },
        {
          value: "PixelShift 28 - GB Washed Yellow Backlight",
          label: "PixelShift 28 - GB Washed Yellow Backlight"
        },
        {
          value: "PixelShift 29 - Ghost",
          label: "PixelShift 29 - Ghost"
        },
        {
          value: "PixelShift 30 - Glow In The Dark",
          label: "PixelShift 30 - Glow In The Dark"
        },
        {
          value: "PixelShift 31 - Gold Bar",
          label: "PixelShift 31 - Gold Bar"
        },
        {
          value: "PixelShift 32 - Grapefruit",
          label: "PixelShift 32 - Grapefruit"
        },
        {
          value: "PixelShift 33 - Gray Green Mix",
          label: "PixelShift 33 - Gray Green Mix"
        },
        {
          value: "PixelShift 34 - Missingno",
          label: "PixelShift 34 - Missingno"
        },
        {
          value: "PixelShift 35 - MS-Dos",
          label: "PixelShift 35 - MS-DOS"
        },
        {
          value: "PixelShift 36 - Newspaper",
          label: "PixelShift 36 - Newspaper"
        },
        {
          value: "PixelShift 37 - Pip-Boy",
          label: "PixelShift 37 - Pip-Boy"
        },
        {
          value: "PixelShift 38 - Pocket Girl",
          label: "PixelShift 38 - Pocket Girl"
        },
        {
          value: "PixelShift 39 - Silhouette",
          label: "PixelShift 39 - Silhouette"
        },
        {
          value: "PixelShift 40 - Sunburst",
          label: "PixelShift 40 - Sunburst"
        },
        {
          value: "PixelShift 41 - Technicolor",
          label: "PixelShift 41 - Technicolor"
        },
        {
          value: "PixelShift 42 - Tron",
          label: "PixelShift 42 - Tron"
        },
        {
          value: "PixelShift 43 - Vaporwave",
          label: "PixelShift 43 - Vaporwave"
        },
        {
          value: "PixelShift 44 - Virtual Boy",
          label: "PixelShift 44 - Virtual Boy"
        },
        {
          value: "PixelShift 45 - Wish",
          label: "PixelShift 45 - Wish"
        }
      ],
      defaultValue: "PixelShift 01 - Arctic Green"
    },
    {
      id: "gambatte_gbc_color_correction",
      label: "gambatte_gbc_color_correction",
      choices: [
        {
          value: "GBC only",
          label: "GBC only"
        },
        {
          value: "always",
          label: "Siempre"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "GBC only"
    },
    {
      id: "gambatte_gbc_color_correction_mode",
      label: "gambatte_gbc_color_correction_mode",
      choices: [
        {
          value: "accurate",
          label: "accurate"
        },
        {
          value: "fast",
          label: "fast"
        }
      ],
      defaultValue: "accurate"
    },
    {
      id: "gambatte_gbc_frontlight_position",
      label: "gambatte_gbc_frontlight_position",
      choices: [
        {
          value: "central",
          label: "central"
        },
        {
          value: "above screen",
          label: "above screen"
        },
        {
          value: "below screen",
          label: "below screen"
        }
      ],
      defaultValue: "central"
    },
    {
      id: "gambatte_dark_filter_level",
      label: "gambatte_dark_filter_level",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "25",
          label: "25"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "35",
          label: "35"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "45",
          label: "45"
        },
        {
          value: "50",
          label: "50"
        }
      ],
      defaultValue: "0"
    },
    {
      id: "gambatte_mix_frames",
      label: "gambatte_mix_frames",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "mix",
          label: "mix"
        },
        {
          value: "lcd_ghosting",
          label: "lcd_ghosting"
        },
        {
          value: "lcd_ghosting_fast",
          label: "lcd_ghosting_fast"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "gambatte_audio_resampler",
      label: "gambatte_audio_resampler",
      choices: [
        {
          value: "sinc",
          label: "sinc"
        },
        {
          value: "cc",
          label: "cc"
        }
      ],
      defaultValue: "sinc"
    },
    {
      id: "gambatte_gb_hwmode",
      label: "gambatte_gb_hwmode",
      choices: [
        {
          value: "Auto",
          label: "Auto"
        },
        {
          value: "GB",
          label: "GB"
        },
        {
          value: "GBC",
          label: "GBC"
        },
        {
          value: "GBA",
          label: "GBA"
        }
      ],
      defaultValue: "Auto"
    },
    {
      id: "gambatte_gb_bootloader",
      label: "Usar el cargador d'arrinque oficial (ye obligatorio reaniciar)",
      description: "Activa la compatibilidá colos xestores d'arrinque de Game Boy ya Game Boy Color xunto colos sos logos animaos del aniciu.",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "gambatte_up_down_allowed",
      label: "Permitir les direiciones opuestes",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "gambatte_turbo_period",
      label: "gambatte_turbo_period",
      choices: [
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "11",
          label: "11"
        },
        {
          value: "12",
          label: "12"
        },
        {
          value: "13",
          label: "13"
        },
        {
          value: "14",
          label: "14"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "16",
          label: "16"
        },
        {
          value: "17",
          label: "17"
        },
        {
          value: "18",
          label: "18"
        },
        {
          value: "19",
          label: "19"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "21",
          label: "21"
        },
        {
          value: "22",
          label: "22"
        },
        {
          value: "23",
          label: "23"
        },
        {
          value: "24",
          label: "24"
        },
        {
          value: "25",
          label: "25"
        },
        {
          value: "26",
          label: "26"
        },
        {
          value: "27",
          label: "27"
        },
        {
          value: "28",
          label: "28"
        },
        {
          value: "29",
          label: "29"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "31",
          label: "31"
        },
        {
          value: "32",
          label: "32"
        },
        {
          value: "33",
          label: "33"
        },
        {
          value: "34",
          label: "34"
        },
        {
          value: "35",
          label: "35"
        },
        {
          value: "36",
          label: "36"
        },
        {
          value: "37",
          label: "37"
        },
        {
          value: "38",
          label: "38"
        },
        {
          value: "39",
          label: "39"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "41",
          label: "41"
        },
        {
          value: "42",
          label: "42"
        },
        {
          value: "43",
          label: "43"
        },
        {
          value: "44",
          label: "44"
        },
        {
          value: "45",
          label: "45"
        },
        {
          value: "46",
          label: "46"
        },
        {
          value: "47",
          label: "47"
        },
        {
          value: "48",
          label: "48"
        },
        {
          value: "49",
          label: "49"
        },
        {
          value: "50",
          label: "50"
        },
        {
          value: "51",
          label: "51"
        },
        {
          value: "52",
          label: "52"
        },
        {
          value: "53",
          label: "53"
        },
        {
          value: "54",
          label: "54"
        },
        {
          value: "55",
          label: "55"
        },
        {
          value: "56",
          label: "56"
        },
        {
          value: "57",
          label: "57"
        },
        {
          value: "58",
          label: "58"
        },
        {
          value: "59",
          label: "59"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "61",
          label: "61"
        },
        {
          value: "62",
          label: "62"
        },
        {
          value: "63",
          label: "63"
        },
        {
          value: "64",
          label: "64"
        },
        {
          value: "65",
          label: "65"
        },
        {
          value: "66",
          label: "66"
        },
        {
          value: "67",
          label: "67"
        },
        {
          value: "68",
          label: "68"
        },
        {
          value: "69",
          label: "69"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "71",
          label: "71"
        },
        {
          value: "72",
          label: "72"
        },
        {
          value: "73",
          label: "73"
        },
        {
          value: "74",
          label: "74"
        },
        {
          value: "75",
          label: "75"
        },
        {
          value: "76",
          label: "76"
        },
        {
          value: "77",
          label: "77"
        },
        {
          value: "78",
          label: "78"
        },
        {
          value: "79",
          label: "79"
        },
        {
          value: "80",
          label: "80"
        },
        {
          value: "81",
          label: "81"
        },
        {
          value: "82",
          label: "82"
        },
        {
          value: "83",
          label: "83"
        },
        {
          value: "84",
          label: "84"
        },
        {
          value: "85",
          label: "85"
        },
        {
          value: "86",
          label: "86"
        },
        {
          value: "87",
          label: "87"
        },
        {
          value: "88",
          label: "88"
        },
        {
          value: "89",
          label: "89"
        },
        {
          value: "90",
          label: "90"
        },
        {
          value: "91",
          label: "91"
        },
        {
          value: "92",
          label: "92"
        },
        {
          value: "93",
          label: "93"
        },
        {
          value: "94",
          label: "94"
        },
        {
          value: "95",
          label: "95"
        },
        {
          value: "96",
          label: "96"
        },
        {
          value: "97",
          label: "97"
        },
        {
          value: "98",
          label: "98"
        },
        {
          value: "99",
          label: "99"
        },
        {
          value: "100",
          label: "100"
        },
        {
          value: "101",
          label: "101"
        },
        {
          value: "102",
          label: "102"
        },
        {
          value: "103",
          label: "103"
        },
        {
          value: "104",
          label: "104"
        },
        {
          value: "105",
          label: "105"
        },
        {
          value: "106",
          label: "106"
        },
        {
          value: "107",
          label: "107"
        },
        {
          value: "108",
          label: "108"
        },
        {
          value: "109",
          label: "109"
        },
        {
          value: "110",
          label: "110"
        },
        {
          value: "111",
          label: "111"
        },
        {
          value: "112",
          label: "112"
        },
        {
          value: "113",
          label: "113"
        },
        {
          value: "114",
          label: "114"
        },
        {
          value: "115",
          label: "115"
        },
        {
          value: "116",
          label: "116"
        },
        {
          value: "117",
          label: "117"
        },
        {
          value: "118",
          label: "118"
        },
        {
          value: "119",
          label: "119"
        },
        {
          value: "120",
          label: "120"
        }
      ],
      defaultValue: "4"
    },
    {
      id: "gambatte_rumble_level",
      label: "Fuercia del vibrador del mandu",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        }
      ],
      defaultValue: "10"
    }
  ],
  mgba: [
    {
      id: "mgba_gb_model",
      label: "mgba_gb_model",
      category: "system",
      choices: [
        {
          value: "Autodetect",
          label: "Autodetect"
        },
        {
          value: "Game Boy",
          label: "Game Boy"
        },
        {
          value: "Super Game Boy",
          label: "Super Game Boy"
        },
        {
          value: "Game Boy Color",
          label: "Game Boy Color"
        },
        {
          value: "Game Boy Advance",
          label: "Game Boy Advance"
        }
      ],
      defaultValue: "Autodetect"
    },
    {
      id: "mgba_use_bios",
      label: "mgba_use_bios",
      category: "system",
      choices: [
        {
          value: "ON",
          label: "enabled"
        },
        {
          value: "OFF",
          label: "disabled"
        }
      ],
      defaultValue: "ON"
    },
    {
      id: "mgba_skip_bios",
      label: "mgba_skip_bios",
      category: "system",
      choices: [
        {
          value: "OFF",
          label: "disabled"
        },
        {
          value: "ON",
          label: "enabled"
        }
      ],
      defaultValue: "OFF"
    },
    {
      id: "mgba_gb_colors",
      label: "mgba_gb_colors",
      category: "video",
      choices: [
        {
          value: "Grayscale",
          label: "Grayscale"
        }
      ],
      defaultValue: "Grayscale"
    },
    {
      id: "mgba_gb_colors_preset",
      label: "mgba_gb_colors_preset",
      description: "Usa les paletes de los xuegos de Game Boy que tengan preaxustes en Game Boy Color o Super Game Boy.",
      category: "video",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "Namás preaxustes de Game Boy Color"
        },
        {
          value: "2",
          label: "Namás preaxustes de Super Game Boy"
        },
        {
          value: "3",
          label: "Cualesquier preaxuste disponible"
        }
      ],
      defaultValue: "0"
    },
    {
      id: "mgba_sgb_borders",
      label: "mgba_sgb_borders",
      category: "video",
      choices: [
        {
          value: "ON",
          label: "enabled"
        },
        {
          value: "OFF",
          label: "disabled"
        }
      ],
      defaultValue: "ON"
    },
    {
      id: "mgba_color_correction",
      label: "mgba_color_correction",
      category: "video",
      choices: [
        {
          value: "OFF",
          label: "disabled"
        },
        {
          value: "GBA",
          label: "GBA"
        },
        {
          value: "GBC",
          label: "GBC"
        },
        {
          value: "Auto",
          label: "Auto"
        }
      ],
      defaultValue: "OFF"
    },
    {
      id: "mgba_interframe_blending",
      label: "mgba_interframe_blending",
      category: "video",
      choices: [
        {
          value: "OFF",
          label: "disabled"
        },
        {
          value: "mix",
          label: "mix"
        },
        {
          value: "mix_smart",
          label: "mix_smart"
        },
        {
          value: "lcd_ghosting",
          label: "lcd_ghosting"
        },
        {
          value: "lcd_ghosting_fast",
          label: "lcd_ghosting_fast"
        }
      ],
      defaultValue: "OFF"
    },
    {
      id: "mgba_audio_low_pass_filter",
      label: "mgba_audio_low_pass_filter",
      category: "audio",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "mgba_audio_low_pass_range",
      label: "mgba_audio_low_pass_range",
      category: "audio",
      choices: [
        {
          value: "5",
          label: "5"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "25",
          label: "25"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "35",
          label: "35"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "45",
          label: "45"
        },
        {
          value: "50",
          label: "50"
        },
        {
          value: "55",
          label: "55"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "65",
          label: "65"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "75",
          label: "75"
        },
        {
          value: "80",
          label: "80"
        },
        {
          value: "85",
          label: "85"
        },
        {
          value: "90",
          label: "90"
        },
        {
          value: "95",
          label: "95"
        }
      ],
      defaultValue: "60"
    },
    {
      id: "mgba_allow_opposing_directions",
      label: "mgba_allow_opposing_directions",
      category: "input",
      choices: [
        {
          value: "no",
          label: "disabled"
        },
        {
          value: "yes",
          label: "enabled"
        }
      ],
      defaultValue: "no"
    },
    {
      id: "mgba_solar_sensor_level",
      label: "Nivel del sensor solar",
      category: "input",
      choices: [
        {
          value: "sensor",
          label: "sensor"
        },
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        }
      ],
      defaultValue: "0"
    },
    {
      id: "mgba_force_gbp",
      label: "mgba_force_gbp",
      category: "input",
      choices: [
        {
          value: "OFF",
          label: "disabled"
        },
        {
          value: "ON",
          label: "enabled"
        }
      ],
      defaultValue: "OFF"
    },
    {
      id: "mgba_idle_optimization",
      label: "mgba_idle_optimization",
      category: "performance",
      choices: [
        {
          value: "Remove Known",
          label: "Remove Known"
        },
        {
          value: "Detect and Remove",
          label: "Detect and Remove"
        },
        {
          value: "Don't Remove",
          label: "Don't Remove"
        }
      ],
      defaultValue: "Remove Known"
    },
    {
      id: "mgba_frameskip",
      label: "mgba_frameskip",
      category: "performance",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "auto",
          label: "auto"
        },
        {
          value: "auto_threshold",
          label: "auto_threshold"
        },
        {
          value: "fixed_interval",
          label: "fixed_interval"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "mgba_frameskip_threshold",
      label: "mgba_frameskip_threshold",
      category: "performance",
      choices: [
        {
          value: "15",
          label: "15"
        },
        {
          value: "18",
          label: "18"
        },
        {
          value: "21",
          label: "21"
        },
        {
          value: "24",
          label: "24"
        },
        {
          value: "27",
          label: "27"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "33",
          label: "33"
        },
        {
          value: "36",
          label: "36"
        },
        {
          value: "39",
          label: "39"
        },
        {
          value: "42",
          label: "42"
        },
        {
          value: "45",
          label: "45"
        },
        {
          value: "48",
          label: "48"
        },
        {
          value: "51",
          label: "51"
        },
        {
          value: "54",
          label: "54"
        },
        {
          value: "57",
          label: "57"
        },
        {
          value: "60",
          label: "60"
        }
      ],
      defaultValue: "33"
    },
    {
      id: "mgba_frameskip_interval",
      label: "mgba_frameskip_interval",
      category: "performance",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        }
      ],
      defaultValue: "0"
    }
  ],
  pcsx_rearmed: [
    {
      id: "pcsx_rearmed_region",
      label: "Region",
      description: "Specify which region the system is from. 'NTSC' is 60 Hz while 'PAL' is 50 Hz. 'Auto' will detect the region of the currently loaded content. Games may run faster or slower than normal if the incorrect region is selected.",
      category: "system",
      choices: [
        {
          value: "auto",
          label: "Auto"
        },
        {
          value: "NTSC",
          label: "NTSC"
        },
        {
          value: "PAL",
          label: "PAL"
        }
      ],
      defaultValue: "auto"
    },
    {
      id: "pcsx_rearmed_bios",
      label: "BIOS Selection",
      description: "Specify which BIOS to use. 'Auto' will attempt to load a real bios file from the frontend 'system' directory, falling back to high level emulation if unavailable. 'HLE' forces high level BIOS emulation. It is recommended to use an official bios file for better compatibility.",
      category: "system",
      choices: [
        {
          value: "auto",
          label: "Auto"
        },
        {
          value: "HLE",
          label: "HLE"
        }
      ],
      defaultValue: "auto"
    },
    {
      id: "pcsx_rearmed_show_bios_bootlogo",
      label: "Show BIOS Name/Boot Logo",
      description: "When using a custom BIOS file, enables the display of its file name in the OSD. Also specifies whether to show the BIOS logo when starting or selecting Reset. Warning: Enabling the logo may reduce game compatibility.",
      category: "system",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "enabled_no_pcsx",
          label: "ON, w/o PCSXtm"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_memcard1",
      label: "Memory Card 1 Type (Restart)",
      description: "How to emulate the memory card in slot 1. 'Libretro' passes the card data to the frontend (usually saved as .srm). 'Game Code' saves it to a file named based on the serial, such as SCUS-00001_1.mcd, for compatibility with some other emulators.",
      category: "system",
      choices: [
        {
          value: "libretro",
          label: "Libretro (Default)"
        },
        {
          value: "serial",
          label: "Game Code (Serial)"
        },
        {
          value: "shared",
          label: "Shared Between All Games"
        },
        {
          value: "none",
          label: "No Memory Card"
        }
      ],
      defaultValue: "libretro"
    },
    {
      id: "pcsx_rearmed_memcard2",
      label: "Memory Card 2 Type",
      description: "Same as above, but card in slot 2.",
      category: "system",
      choices: [
        {
          value: "serial",
          label: "Game Code (Serial)"
        },
        {
          value: "shared",
          label: "Shared Between All Games"
        },
        {
          value: "none",
          label: "No Memory Card"
        }
      ],
      defaultValue: "shared"
    },
    {
      id: "pcsx_rearmed_psxclock",
      label: "PSX CPU Clock Speed (%)",
      description: "Overclock or under-clock the PSX CPU. Should be much less than 100 (something like 57) due to some real hardware slowdowns not being emulated. Usually should be left at 'Auto', else glitches or hangs are likely.",
      category: "system",
      choices: [
        {
          value: "auto",
          label: "Auto"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "31",
          label: "31"
        },
        {
          value: "32",
          label: "32"
        },
        {
          value: "33",
          label: "33"
        },
        {
          value: "34",
          label: "34"
        },
        {
          value: "35",
          label: "35"
        },
        {
          value: "36",
          label: "36"
        },
        {
          value: "37",
          label: "37"
        },
        {
          value: "38",
          label: "38"
        },
        {
          value: "39",
          label: "39"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "41",
          label: "41"
        },
        {
          value: "42",
          label: "42"
        },
        {
          value: "43",
          label: "43"
        },
        {
          value: "44",
          label: "44"
        },
        {
          value: "45",
          label: "45"
        },
        {
          value: "46",
          label: "46"
        },
        {
          value: "47",
          label: "47"
        },
        {
          value: "48",
          label: "48"
        },
        {
          value: "49",
          label: "49"
        },
        {
          value: "50",
          label: "50"
        },
        {
          value: "51",
          label: "51"
        },
        {
          value: "52",
          label: "52"
        },
        {
          value: "53",
          label: "53"
        },
        {
          value: "54",
          label: "54"
        },
        {
          value: "55",
          label: "55"
        },
        {
          value: "56",
          label: "56"
        },
        {
          value: "57",
          label: "57"
        },
        {
          value: "58",
          label: "58"
        },
        {
          value: "59",
          label: "59"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "61",
          label: "61"
        },
        {
          value: "62",
          label: "62"
        },
        {
          value: "63",
          label: "63"
        },
        {
          value: "64",
          label: "64"
        },
        {
          value: "65",
          label: "65"
        },
        {
          value: "66",
          label: "66"
        },
        {
          value: "67",
          label: "67"
        },
        {
          value: "68",
          label: "68"
        },
        {
          value: "69",
          label: "69"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "71",
          label: "71"
        },
        {
          value: "72",
          label: "72"
        },
        {
          value: "73",
          label: "73"
        },
        {
          value: "74",
          label: "74"
        },
        {
          value: "75",
          label: "75"
        },
        {
          value: "76",
          label: "76"
        },
        {
          value: "77",
          label: "77"
        },
        {
          value: "78",
          label: "78"
        },
        {
          value: "79",
          label: "79"
        },
        {
          value: "80",
          label: "80"
        },
        {
          value: "81",
          label: "81"
        },
        {
          value: "82",
          label: "82"
        },
        {
          value: "83",
          label: "83"
        },
        {
          value: "84",
          label: "84"
        },
        {
          value: "85",
          label: "85"
        },
        {
          value: "86",
          label: "86"
        },
        {
          value: "87",
          label: "87"
        },
        {
          value: "88",
          label: "88"
        },
        {
          value: "89",
          label: "89"
        },
        {
          value: "90",
          label: "90"
        },
        {
          value: "91",
          label: "91"
        },
        {
          value: "92",
          label: "92"
        },
        {
          value: "93",
          label: "93"
        },
        {
          value: "94",
          label: "94"
        },
        {
          value: "95",
          label: "95"
        },
        {
          value: "96",
          label: "96"
        },
        {
          value: "97",
          label: "97"
        },
        {
          value: "98",
          label: "98"
        },
        {
          value: "99",
          label: "99"
        },
        {
          value: "100",
          label: "100"
        }
      ],
      defaultValue: "auto"
    },
    {
      id: "pcsx_rearmed_dithering",
      label: "Dithering Pattern",
      description: 'Enable emulation of the dithering technique used by the PSX to smooth out color banding artifacts. "Force" enables it even if the game turns it off. Increases performance requirements.',
      category: "video",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "force",
          label: "Force"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "pcsx_rearmed_frameskip_type",
      label: "Frameskip",
      description: "Skip frames to avoid audio buffer under-run (crackling). Improves performance at the expense of visual smoothness. 'Auto' skips frames when advised by the frontend. 'Auto (Threshold)' utilises the 'Frameskip Threshold (%)' setting. 'Fixed Interval' utilises the 'Frameskip Interval' setting.",
      category: "video",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "auto",
          label: "Auto"
        },
        {
          value: "auto_threshold",
          label: "Auto (Threshold)"
        },
        {
          value: "fixed_interval",
          label: "Fixed Interval"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_frameskip_threshold",
      label: "Frameskip Threshold (%)",
      description: "When 'Frameskip' is set to 'Auto (Threshold)', specifies the audio buffer occupancy threshold (percentage) below which frames will be skipped. Higher values reduce the risk of crackling by causing frames to be dropped more frequently.",
      category: "video",
      choices: [
        {
          value: "15",
          label: "15"
        },
        {
          value: "18",
          label: "18"
        },
        {
          value: "21",
          label: "21"
        },
        {
          value: "24",
          label: "24"
        },
        {
          value: "27",
          label: "27"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "33",
          label: "33"
        },
        {
          value: "36",
          label: "36"
        },
        {
          value: "39",
          label: "39"
        },
        {
          value: "42",
          label: "42"
        },
        {
          value: "45",
          label: "45"
        },
        {
          value: "48",
          label: "48"
        },
        {
          value: "51",
          label: "51"
        },
        {
          value: "54",
          label: "54"
        },
        {
          value: "57",
          label: "57"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "65",
          label: "65"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "75",
          label: "75"
        },
        {
          value: "80",
          label: "80"
        }
      ],
      defaultValue: "33"
    },
    {
      id: "pcsx_rearmed_frameskip_interval",
      label: "Frameskip Interval",
      description: "Specify the maximum number of frames that can be skipped before a new frame is rendered.",
      category: "video",
      choices: [
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        }
      ],
      defaultValue: "3"
    },
    {
      id: "pcsx_rearmed_display_fps_v2",
      label: "Display Internal FPS",
      description: "Show the internal frame rate at which the emulated system is rendering content. Note: Requires on-screen notifications to be enabled in the libretro frontend.",
      category: "video",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "extra",
          label: "extra"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_display_info",
      label: "Display Informational Notifications",
      description: "Shows things like unsafe hack options that are enabled and the BIOS name that is booting.",
      category: "video",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "pcsx_rearmed_fractional_framerate",
      label: "Use fractional frame rate",
      description: 'Instead of the exact 50 or 60 (maximum) fps for PAL/NTSC the real console runs closer to something like 49.75 and 59.81fps (varies slightly between hw versions). PCSX-ReARMed uses the former "round" framerates to better match modern displays, however that may cause audio/video desync in games like DDR and Spyro 2 (intro). With this option you can try to use fractional framerates.',
      category: "video",
      choices: [
        {
          value: "auto",
          label: "Auto"
        },
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "auto"
    },
    {
      id: "pcsx_rearmed_alt_flip",
      label: "Framebuffer readout",
      description: "Some games make changes to the framebuffer while it's being sent to the display, which is currently not emulated. However this option allows to choose if the emulator takes the video frame before the emulated PSX active display period ('Early') or after ('Late'). Normally this should be left at 'Auto'.",
      category: "video",
      choices: [
        {
          value: "auto",
          label: "Auto"
        },
        {
          value: "early",
          label: "Early"
        },
        {
          value: "late",
          label: "Late"
        }
      ],
      defaultValue: "auto"
    },
    {
      id: "pcsx_rearmed_rgb32_output",
      label: "RGB32 output",
      description: "Improves color depth for true color modes (most FMVs and occasional title screens). Causes higher CPU usage due to double memory bandwidth requirement, even in 15bpp modes. Takes effect on game reload only (libretro limitation).",
      category: "video",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_scale_hires",
      label: "Hi-Res Downscaling",
      description: "When enabled, games that run in high resolution video modes (480i, 512i) will be downscaled to 320x240 by skipping lines and/or columns. May be useful on some devices with native 240p display resolutions that lack efficient hardware scaling.",
      category: "video",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_gpu_slow_llists",
      label: "(GPU) Slow linked list processing",
      description: "Slower but more accurate GPU linked list processing. Needed by only a few games like Vampire Hunter D. Should be autodetected in most cases.",
      category: "video",
      choices: [
        {
          value: "auto",
          label: "Auto"
        },
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "auto"
    },
    {
      id: "pcsx_rearmed_show_overscan",
      label: "(GPU) Horizontal overscan",
      description: "The PSX can display graphics way into the horizontal borders, even if most screens would crop it. This option tries to display all such graphics. Note that this may result in unusual resolutions that your device might not handle well. The 'Hack' option is intended for the widescreen hacks.",
      category: "video",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "auto",
          label: "Auto"
        },
        {
          value: "hack",
          label: "Hack"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_screen_centering",
      label: "(GPU) Screen centering",
      description: "The PSX has a feature allowing it to shift the image position on screen. Some (mostly PAL) games used this feature in a strange way making the image miscentered and causing uneven borders to appear. With 'Auto' the emulator tries to correct this miscentering automatically. 'Game-controlled' uses the settings supplied by the game. 'Manual' allows to override those values with the settings below.",
      category: "video",
      choices: [
        {
          value: "auto",
          label: "Auto"
        },
        {
          value: "game",
          label: "Game-controlled"
        },
        {
          value: "borderless",
          label: "Borderless"
        },
        {
          value: "manual",
          label: "Manual"
        }
      ],
      defaultValue: "auto"
    },
    {
      id: "pcsx_rearmed_screen_centering_x",
      label: "(GPU) Manual position X",
      description: "X offset of the frame buffer. Only effective when 'Screen centering' is set to 'Manual'.",
      category: "video",
      choices: [
        {
          value: "-16",
          label: "-16"
        },
        {
          value: "-14",
          label: "-14"
        },
        {
          value: "-12",
          label: "-12"
        },
        {
          value: "-10",
          label: "-10"
        },
        {
          value: "-8",
          label: "-8"
        },
        {
          value: "-6",
          label: "-6"
        },
        {
          value: "-4",
          label: "-4"
        },
        {
          value: "-2",
          label: "-2"
        },
        {
          value: "0",
          label: "0"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "12",
          label: "12"
        },
        {
          value: "14",
          label: "14"
        },
        {
          value: "16",
          label: "16"
        }
      ],
      defaultValue: "0"
    },
    {
      id: "pcsx_rearmed_screen_centering_y",
      label: "(GPU) Manual position Y",
      description: "Y offset of the frame buffer. Only effective when 'Screen centering' is set to 'Manual'.",
      category: "video",
      choices: [
        {
          value: "-16",
          label: "-16"
        },
        {
          value: "-15",
          label: "-15"
        },
        {
          value: "-14",
          label: "-14"
        },
        {
          value: "-13",
          label: "-13"
        },
        {
          value: "-12",
          label: "-12"
        },
        {
          value: "-11",
          label: "-11"
        },
        {
          value: "-10",
          label: "-10"
        },
        {
          value: "-9",
          label: "-9"
        },
        {
          value: "-8",
          label: "-8"
        },
        {
          value: "-7",
          label: "-7"
        },
        {
          value: "-6",
          label: "-6"
        },
        {
          value: "-5",
          label: "-5"
        },
        {
          value: "-4",
          label: "-4"
        },
        {
          value: "-3",
          label: "-3"
        },
        {
          value: "-2",
          label: "-2"
        },
        {
          value: "-1",
          label: "-1"
        },
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "11",
          label: "11"
        },
        {
          value: "12",
          label: "12"
        },
        {
          value: "13",
          label: "13"
        },
        {
          value: "14",
          label: "14"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "16",
          label: "16"
        }
      ],
      defaultValue: "0"
    },
    {
      id: "pcsx_rearmed_screen_centering_h_adj",
      label: "(GPU) Manual height adjustment",
      description: "Height adjustment. Only effective when 'Screen centering' is set to 'Manual'.",
      category: "video",
      choices: [
        {
          value: "-64",
          label: "-64"
        },
        {
          value: "-48",
          label: "-48"
        },
        {
          value: "-40",
          label: "-40"
        },
        {
          value: "-32",
          label: "-32"
        },
        {
          value: "-24",
          label: "-24"
        },
        {
          value: "-16",
          label: "-16"
        },
        {
          value: "-8",
          label: "-8"
        },
        {
          value: "-7",
          label: "-7"
        },
        {
          value: "-6",
          label: "-6"
        },
        {
          value: "-5",
          label: "-5"
        },
        {
          value: "-4",
          label: "-4"
        },
        {
          value: "-3",
          label: "-3"
        },
        {
          value: "-2",
          label: "-2"
        },
        {
          value: "-1",
          label: "-1"
        },
        {
          value: "0",
          label: "0"
        }
      ],
      defaultValue: "0"
    },
    {
      id: "pcsx_rearmed_neon_interlace_enable_v2",
      label: "Show Interlaced Video",
      description: "When enabled, games that run in high resolution video modes (480i, 512i) will produced interlaced video output. While this displays correctly on CRT televisions, it will produce artifacts on modern displays. When disabled, all video is output in progressive format. Note: there are games that will glitch is this is off.",
      category: "gpu_neon",
      choices: [
        {
          value: "auto",
          label: "auto"
        },
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "auto"
    },
    {
      id: "pcsx_rearmed_neon_enhancement_enable",
      label: "Enhanced Resolution",
      description: "Render games that do not already run in high resolution video modes (480i, 512i) at twice the native internal resolution. Improves the fidelity of 3D models at the expense of increased performance requirements. 2D elements are generally unaffected by this setting.",
      category: "gpu_neon",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_neon_enhancement_no_main",
      label: "Enh. Res. Speed Hack",
      description: "('Enhanced Resolution' Hack) Improves performance but reduces compatibility and may cause rendering errors.",
      category: "gpu_neon",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_neon_enhancement_tex_adj_v2",
      label: "Enh. Res. Texture Fixup",
      description: "('Enhanced Resolution' Hack) Solves some texturing issues in some games in Enhanced Resolution mode. May cause a small performance hit.",
      category: "gpu_neon",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "pcsx_rearmed_spu_reverb",
      label: "Reverb Effects",
      description: "Enable emulation of the reverb feature provided by the PSX SPU. Can be disabled to improve performance at the expense of reduced audio quality/authenticity.",
      category: "audio",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "pcsx_rearmed_spu_interpolation",
      label: "Sound Interpolation",
      description: "Enable emulation of the in-built audio interpolation provided by the PSX SPU. 'Gaussian' sounds closest to original hardware. 'Simple' improves performance but reduces quality. 'Cubic' has the highest performance requirements but produces increased clarity. Can be disabled entirely for maximum performance, at the expense of greatly reduced audio quality.",
      category: "audio",
      choices: [
        {
          value: "simple",
          label: "Simple"
        },
        {
          value: "gaussian",
          label: "Gaussian"
        },
        {
          value: "cubic",
          label: "Cubic"
        },
        {
          value: "off",
          label: "disabled"
        }
      ],
      defaultValue: "simple"
    },
    {
      id: "pcsx_rearmed_nocdaudio",
      label: "CD Audio",
      description: "Enable playback of CD (CD-DA) audio tracks. Can be disabled to improve performance in games that include CD audio, at the expense of missing music.",
      category: "audio",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "pcsx_rearmed_noxadecoding",
      label: "XA Decoding",
      description: "Enable playback of XA (eXtended Architecture ADPCM) audio tracks. Can be disabled to improve performance in games that include XA audio, at the expense of missing music.",
      category: "audio",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "pcsx_rearmed_show_input_settings",
      label: "Show Input Settings",
      description: "Show configuration options for all input devices: analog response, Multitaps, light guns, etc. Quick Menu may need to be toggled for this setting to take effect.",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_analog_axis_modifier",
      label: "Analog Axis Bounds",
      description: "Specify range limits for the left and right analog sticks when input device is set to 'analog' or 'dualshock'. 'Square' bounds improve input response when using controllers with highly circular ranges that are unable to fully saturate the X and Y axes at 45 degree deflections.",
      category: "input",
      choices: [
        {
          value: "circle",
          label: "Circle"
        },
        {
          value: "square",
          label: "Square"
        }
      ],
      defaultValue: "square"
    },
    {
      id: "pcsx_rearmed_vibration",
      label: "Rumble Effects",
      description: "Enable haptic feedback when using a rumble-equipped gamepad with input device set to 'dualshock'.",
      category: "input",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "pcsx_rearmed_analog_combo",
      label: "DualShock Analog Mode Toggle Key Combo",
      description: "When the input device type is DualShock, this option allows the emulated DualShock to be toggled between DIGITAL and ANALOG mode like original hardware. You can select the button combination for this.",
      category: "input",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "l1+r1+select",
          label: "L1 + R1 + Select"
        },
        {
          value: "l1+r1+start",
          label: "L1 + R1 + Start"
        },
        {
          value: "l1+r1+l3",
          label: "L1 + R1 + L3"
        },
        {
          value: "l1+r1+r3",
          label: "L1 + R1 + R3"
        },
        {
          value: "l3+r3",
          label: "L3 + R3"
        }
      ],
      defaultValue: "l1+r1+select"
    },
    {
      id: "pcsx_rearmed_multitap",
      label: "Multitap Mode",
      description: "Connect a virtual PSX Multitap peripheral to either controller 'Port 1' or controller 'Port 2' for 5 player simultaneous input, or to both 'Ports 1 and 2' for 8 player input. Mutlitap usage requires compatible games.",
      category: "input",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "port 1",
          label: "Port 1"
        },
        {
          value: "port 2",
          label: "Port 2"
        },
        {
          value: "ports 1 and 2",
          label: "Ports 1 and 2"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_negcon_deadzone",
      label: "NegCon Twist Deadzone",
      description: "Set the deadzone of the RetroPad left analog stick when simulating the 'twist' action of emulated neGcon Controllers. Used to eliminate drift/unwanted input.",
      category: "input",
      choices: [
        {
          value: "0",
          label: "0%"
        },
        {
          value: "3",
          label: "3%"
        },
        {
          value: "5",
          label: "5%"
        },
        {
          value: "7",
          label: "7%"
        },
        {
          value: "10",
          label: "10%"
        },
        {
          value: "13",
          label: "13%"
        },
        {
          value: "15",
          label: "15%"
        },
        {
          value: "17",
          label: "17%"
        },
        {
          value: "20",
          label: "20%"
        },
        {
          value: "23",
          label: "23%"
        },
        {
          value: "25",
          label: "25%"
        },
        {
          value: "27",
          label: "27%"
        },
        {
          value: "30",
          label: "30%"
        }
      ],
      defaultValue: "0"
    },
    {
      id: "pcsx_rearmed_negcon_response",
      label: "NegCon Twist Response",
      description: "Specify the analog response when using a RetroPad left analog stick to simulate the 'twist' action of emulated neGcon Controllers.",
      category: "input",
      choices: [
        {
          value: "linear",
          label: "Linear"
        },
        {
          value: "quadratic",
          label: "Quadratic"
        },
        {
          value: "cubic",
          label: "Cubic"
        }
      ],
      defaultValue: "linear"
    },
    {
      id: "pcsx_rearmed_input_sensitivity",
      label: "Mouse Sensitivity",
      description: "Adjust responsiveness of emulated 'mouse' input devices.",
      category: "input",
      choices: [
        {
          value: "0.05",
          label: "0.05"
        },
        {
          value: "0.10",
          label: "0.10"
        },
        {
          value: "0.15",
          label: "0.15"
        },
        {
          value: "0.20",
          label: "0.20"
        },
        {
          value: "0.25",
          label: "0.25"
        },
        {
          value: "0.30",
          label: "0.30"
        },
        {
          value: "0.35",
          label: "0.35"
        },
        {
          value: "0.40",
          label: "0.40"
        },
        {
          value: "0.45",
          label: "0.45"
        },
        {
          value: "0.50",
          label: "0.50"
        },
        {
          value: "0.55",
          label: "0.55"
        },
        {
          value: "0.60",
          label: "0.60"
        },
        {
          value: "0.65",
          label: "0.65"
        },
        {
          value: "0.70",
          label: "0.70"
        },
        {
          value: "0.75",
          label: "0.75"
        },
        {
          value: "0.80",
          label: "0.80"
        },
        {
          value: "0.85",
          label: "0.85"
        },
        {
          value: "0.90",
          label: "0.90"
        },
        {
          value: "0.95",
          label: "0.95"
        },
        {
          value: "1.00",
          label: "1.00"
        },
        {
          value: "1.05",
          label: "1.05"
        },
        {
          value: "1.10",
          label: "1.10"
        },
        {
          value: "1.15",
          label: "1.15"
        },
        {
          value: "1.20",
          label: "1.20"
        },
        {
          value: "1.25",
          label: "1.25"
        },
        {
          value: "1.30",
          label: "1.30"
        },
        {
          value: "1.35",
          label: "1.35"
        },
        {
          value: "1.40",
          label: "1.40"
        },
        {
          value: "1.45",
          label: "1.45"
        },
        {
          value: "1.50",
          label: "1.50"
        },
        {
          value: "1.55",
          label: "1.55"
        },
        {
          value: "1.60",
          label: "1.60"
        },
        {
          value: "1.65",
          label: "1.65"
        },
        {
          value: "1.70",
          label: "1.70"
        },
        {
          value: "1.75",
          label: "1.75"
        },
        {
          value: "1.80",
          label: "1.80"
        },
        {
          value: "1.85",
          label: "1.85"
        },
        {
          value: "1.90",
          label: "1.90"
        },
        {
          value: "1.95",
          label: "1.95"
        },
        {
          value: "2.00",
          label: "2.00"
        }
      ],
      defaultValue: "1.00"
    },
    {
      id: "pcsx_rearmed_crosshair1",
      label: "Player 1 Lightgun Crosshair",
      description: "Toggle player 1's crosshair for the Guncon or Konami Gun. Only works if RGB32 output is off (video options).",
      category: "input",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "blue",
          label: "blue"
        },
        {
          value: "green",
          label: "green"
        },
        {
          value: "red",
          label: "red"
        },
        {
          value: "white",
          label: "white"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_crosshair2",
      label: "Player 2 Lightgun Crosshair",
      description: "Toggle player 2's crosshair for the Guncon or Konami Gun. Only works if RGB32 output is off (video options).",
      category: "input",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "blue",
          label: "blue"
        },
        {
          value: "green",
          label: "green"
        },
        {
          value: "red",
          label: "red"
        },
        {
          value: "white",
          label: "white"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_konamigunadjustx",
      label: "Konami Gun X Axis Offset",
      description: "Apply an X axis offset to light gun input when emulating a Konami Gun (Hyper Blaster / Justifier) device. Can be used to correct aiming misalignments.",
      category: "input",
      choices: [
        {
          value: "-40",
          label: "-40"
        },
        {
          value: "-39",
          label: "-39"
        },
        {
          value: "-38",
          label: "-38"
        },
        {
          value: "-37",
          label: "-37"
        },
        {
          value: "-36",
          label: "-36"
        },
        {
          value: "-35",
          label: "-35"
        },
        {
          value: "-34",
          label: "-34"
        },
        {
          value: "-33",
          label: "-33"
        },
        {
          value: "-32",
          label: "-32"
        },
        {
          value: "-31",
          label: "-31"
        },
        {
          value: "-30",
          label: "-30"
        },
        {
          value: "-29",
          label: "-29"
        },
        {
          value: "-28",
          label: "-28"
        },
        {
          value: "-27",
          label: "-27"
        },
        {
          value: "-26",
          label: "-26"
        },
        {
          value: "-25",
          label: "-25"
        },
        {
          value: "-24",
          label: "-24"
        },
        {
          value: "-23",
          label: "-23"
        },
        {
          value: "-22",
          label: "-22"
        },
        {
          value: "-21",
          label: "-21"
        },
        {
          value: "-20",
          label: "-20"
        },
        {
          value: "-19",
          label: "-19"
        },
        {
          value: "-18",
          label: "-18"
        },
        {
          value: "-17",
          label: "-17"
        },
        {
          value: "-16",
          label: "-16"
        },
        {
          value: "-15",
          label: "-15"
        },
        {
          value: "-14",
          label: "-14"
        },
        {
          value: "-13",
          label: "-13"
        },
        {
          value: "-12",
          label: "-12"
        },
        {
          value: "-11",
          label: "-11"
        },
        {
          value: "-10",
          label: "-10"
        },
        {
          value: "-9",
          label: "-9"
        },
        {
          value: "-8",
          label: "-8"
        },
        {
          value: "-7",
          label: "-7"
        },
        {
          value: "-6",
          label: "-6"
        },
        {
          value: "-5",
          label: "-5"
        },
        {
          value: "-4",
          label: "-4"
        },
        {
          value: "-3",
          label: "-3"
        },
        {
          value: "-2",
          label: "-2"
        },
        {
          value: "-1",
          label: "-1"
        },
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "11",
          label: "11"
        },
        {
          value: "12",
          label: "12"
        },
        {
          value: "13",
          label: "13"
        },
        {
          value: "14",
          label: "14"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "16",
          label: "16"
        },
        {
          value: "17",
          label: "17"
        },
        {
          value: "18",
          label: "18"
        },
        {
          value: "19",
          label: "19"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "21",
          label: "21"
        },
        {
          value: "22",
          label: "22"
        },
        {
          value: "23",
          label: "23"
        },
        {
          value: "24",
          label: "24"
        },
        {
          value: "25",
          label: "25"
        },
        {
          value: "26",
          label: "26"
        },
        {
          value: "27",
          label: "27"
        },
        {
          value: "28",
          label: "28"
        },
        {
          value: "29",
          label: "29"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "31",
          label: "31"
        },
        {
          value: "32",
          label: "32"
        },
        {
          value: "33",
          label: "33"
        },
        {
          value: "34",
          label: "34"
        },
        {
          value: "35",
          label: "35"
        },
        {
          value: "36",
          label: "36"
        },
        {
          value: "37",
          label: "37"
        },
        {
          value: "38",
          label: "38"
        },
        {
          value: "39",
          label: "39"
        },
        {
          value: "40",
          label: "40"
        }
      ],
      defaultValue: "0"
    },
    {
      id: "pcsx_rearmed_konamigunadjusty",
      label: "Konami Gun Y Axis Offset",
      description: "Apply a Y axis offset to light gun input when emulating a Konami Gun (Hyper Blaster / Justifier) device. Can be used to correct aiming misalignments.",
      category: "input",
      choices: [
        {
          value: "-40",
          label: "-40"
        },
        {
          value: "-39",
          label: "-39"
        },
        {
          value: "-38",
          label: "-38"
        },
        {
          value: "-37",
          label: "-37"
        },
        {
          value: "-36",
          label: "-36"
        },
        {
          value: "-35",
          label: "-35"
        },
        {
          value: "-34",
          label: "-34"
        },
        {
          value: "-33",
          label: "-33"
        },
        {
          value: "-32",
          label: "-32"
        },
        {
          value: "-31",
          label: "-31"
        },
        {
          value: "-30",
          label: "-30"
        },
        {
          value: "-29",
          label: "-29"
        },
        {
          value: "-28",
          label: "-28"
        },
        {
          value: "-27",
          label: "-27"
        },
        {
          value: "-26",
          label: "-26"
        },
        {
          value: "-25",
          label: "-25"
        },
        {
          value: "-24",
          label: "-24"
        },
        {
          value: "-23",
          label: "-23"
        },
        {
          value: "-22",
          label: "-22"
        },
        {
          value: "-21",
          label: "-21"
        },
        {
          value: "-20",
          label: "-20"
        },
        {
          value: "-19",
          label: "-19"
        },
        {
          value: "-18",
          label: "-18"
        },
        {
          value: "-17",
          label: "-17"
        },
        {
          value: "-16",
          label: "-16"
        },
        {
          value: "-15",
          label: "-15"
        },
        {
          value: "-14",
          label: "-14"
        },
        {
          value: "-13",
          label: "-13"
        },
        {
          value: "-12",
          label: "-12"
        },
        {
          value: "-11",
          label: "-11"
        },
        {
          value: "-10",
          label: "-10"
        },
        {
          value: "-9",
          label: "-9"
        },
        {
          value: "-8",
          label: "-8"
        },
        {
          value: "-7",
          label: "-7"
        },
        {
          value: "-6",
          label: "-6"
        },
        {
          value: "-5",
          label: "-5"
        },
        {
          value: "-4",
          label: "-4"
        },
        {
          value: "-3",
          label: "-3"
        },
        {
          value: "-2",
          label: "-2"
        },
        {
          value: "-1",
          label: "-1"
        },
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "11",
          label: "11"
        },
        {
          value: "12",
          label: "12"
        },
        {
          value: "13",
          label: "13"
        },
        {
          value: "14",
          label: "14"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "16",
          label: "16"
        },
        {
          value: "17",
          label: "17"
        },
        {
          value: "18",
          label: "18"
        },
        {
          value: "19",
          label: "19"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "21",
          label: "21"
        },
        {
          value: "22",
          label: "22"
        },
        {
          value: "23",
          label: "23"
        },
        {
          value: "24",
          label: "24"
        },
        {
          value: "25",
          label: "25"
        },
        {
          value: "26",
          label: "26"
        },
        {
          value: "27",
          label: "27"
        },
        {
          value: "28",
          label: "28"
        },
        {
          value: "29",
          label: "29"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "31",
          label: "31"
        },
        {
          value: "32",
          label: "32"
        },
        {
          value: "33",
          label: "33"
        },
        {
          value: "34",
          label: "34"
        },
        {
          value: "35",
          label: "35"
        },
        {
          value: "36",
          label: "36"
        },
        {
          value: "37",
          label: "37"
        },
        {
          value: "38",
          label: "38"
        },
        {
          value: "39",
          label: "39"
        },
        {
          value: "40",
          label: "40"
        }
      ],
      defaultValue: "0"
    },
    {
      id: "pcsx_rearmed_gunconadjustx",
      label: "Guncon X Axis Offset",
      description: "Apply an X axis offset to light gun input when emulating a Guncon device. Can be used to correct aiming misalignments.",
      category: "input",
      choices: [
        {
          value: "-40",
          label: "-40"
        },
        {
          value: "-39",
          label: "-39"
        },
        {
          value: "-38",
          label: "-38"
        },
        {
          value: "-37",
          label: "-37"
        },
        {
          value: "-36",
          label: "-36"
        },
        {
          value: "-35",
          label: "-35"
        },
        {
          value: "-34",
          label: "-34"
        },
        {
          value: "-33",
          label: "-33"
        },
        {
          value: "-32",
          label: "-32"
        },
        {
          value: "-31",
          label: "-31"
        },
        {
          value: "-30",
          label: "-30"
        },
        {
          value: "-29",
          label: "-29"
        },
        {
          value: "-28",
          label: "-28"
        },
        {
          value: "-27",
          label: "-27"
        },
        {
          value: "-26",
          label: "-26"
        },
        {
          value: "-25",
          label: "-25"
        },
        {
          value: "-24",
          label: "-24"
        },
        {
          value: "-23",
          label: "-23"
        },
        {
          value: "-22",
          label: "-22"
        },
        {
          value: "-21",
          label: "-21"
        },
        {
          value: "-20",
          label: "-20"
        },
        {
          value: "-19",
          label: "-19"
        },
        {
          value: "-18",
          label: "-18"
        },
        {
          value: "-17",
          label: "-17"
        },
        {
          value: "-16",
          label: "-16"
        },
        {
          value: "-15",
          label: "-15"
        },
        {
          value: "-14",
          label: "-14"
        },
        {
          value: "-13",
          label: "-13"
        },
        {
          value: "-12",
          label: "-12"
        },
        {
          value: "-11",
          label: "-11"
        },
        {
          value: "-10",
          label: "-10"
        },
        {
          value: "-9",
          label: "-9"
        },
        {
          value: "-8",
          label: "-8"
        },
        {
          value: "-7",
          label: "-7"
        },
        {
          value: "-6",
          label: "-6"
        },
        {
          value: "-5",
          label: "-5"
        },
        {
          value: "-4",
          label: "-4"
        },
        {
          value: "-3",
          label: "-3"
        },
        {
          value: "-2",
          label: "-2"
        },
        {
          value: "-1",
          label: "-1"
        },
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "11",
          label: "11"
        },
        {
          value: "12",
          label: "12"
        },
        {
          value: "13",
          label: "13"
        },
        {
          value: "14",
          label: "14"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "16",
          label: "16"
        },
        {
          value: "17",
          label: "17"
        },
        {
          value: "18",
          label: "18"
        },
        {
          value: "19",
          label: "19"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "21",
          label: "21"
        },
        {
          value: "22",
          label: "22"
        },
        {
          value: "23",
          label: "23"
        },
        {
          value: "24",
          label: "24"
        },
        {
          value: "25",
          label: "25"
        },
        {
          value: "26",
          label: "26"
        },
        {
          value: "27",
          label: "27"
        },
        {
          value: "28",
          label: "28"
        },
        {
          value: "29",
          label: "29"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "31",
          label: "31"
        },
        {
          value: "32",
          label: "32"
        },
        {
          value: "33",
          label: "33"
        },
        {
          value: "34",
          label: "34"
        },
        {
          value: "35",
          label: "35"
        },
        {
          value: "36",
          label: "36"
        },
        {
          value: "37",
          label: "37"
        },
        {
          value: "38",
          label: "38"
        },
        {
          value: "39",
          label: "39"
        },
        {
          value: "40",
          label: "40"
        }
      ],
      defaultValue: "0"
    },
    {
      id: "pcsx_rearmed_gunconadjusty",
      label: "Guncon Y Axis Offset",
      description: "Apply a Y axis offset to light gun input when emulating a Guncon device. Can be used to correct aiming misalignments.",
      category: "input",
      choices: [
        {
          value: "-40",
          label: "-40"
        },
        {
          value: "-39",
          label: "-39"
        },
        {
          value: "-38",
          label: "-38"
        },
        {
          value: "-37",
          label: "-37"
        },
        {
          value: "-36",
          label: "-36"
        },
        {
          value: "-35",
          label: "-35"
        },
        {
          value: "-34",
          label: "-34"
        },
        {
          value: "-33",
          label: "-33"
        },
        {
          value: "-32",
          label: "-32"
        },
        {
          value: "-31",
          label: "-31"
        },
        {
          value: "-30",
          label: "-30"
        },
        {
          value: "-29",
          label: "-29"
        },
        {
          value: "-28",
          label: "-28"
        },
        {
          value: "-27",
          label: "-27"
        },
        {
          value: "-26",
          label: "-26"
        },
        {
          value: "-25",
          label: "-25"
        },
        {
          value: "-24",
          label: "-24"
        },
        {
          value: "-23",
          label: "-23"
        },
        {
          value: "-22",
          label: "-22"
        },
        {
          value: "-21",
          label: "-21"
        },
        {
          value: "-20",
          label: "-20"
        },
        {
          value: "-19",
          label: "-19"
        },
        {
          value: "-18",
          label: "-18"
        },
        {
          value: "-17",
          label: "-17"
        },
        {
          value: "-16",
          label: "-16"
        },
        {
          value: "-15",
          label: "-15"
        },
        {
          value: "-14",
          label: "-14"
        },
        {
          value: "-13",
          label: "-13"
        },
        {
          value: "-12",
          label: "-12"
        },
        {
          value: "-11",
          label: "-11"
        },
        {
          value: "-10",
          label: "-10"
        },
        {
          value: "-9",
          label: "-9"
        },
        {
          value: "-8",
          label: "-8"
        },
        {
          value: "-7",
          label: "-7"
        },
        {
          value: "-6",
          label: "-6"
        },
        {
          value: "-5",
          label: "-5"
        },
        {
          value: "-4",
          label: "-4"
        },
        {
          value: "-3",
          label: "-3"
        },
        {
          value: "-2",
          label: "-2"
        },
        {
          value: "-1",
          label: "-1"
        },
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "11",
          label: "11"
        },
        {
          value: "12",
          label: "12"
        },
        {
          value: "13",
          label: "13"
        },
        {
          value: "14",
          label: "14"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "16",
          label: "16"
        },
        {
          value: "17",
          label: "17"
        },
        {
          value: "18",
          label: "18"
        },
        {
          value: "19",
          label: "19"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "21",
          label: "21"
        },
        {
          value: "22",
          label: "22"
        },
        {
          value: "23",
          label: "23"
        },
        {
          value: "24",
          label: "24"
        },
        {
          value: "25",
          label: "25"
        },
        {
          value: "26",
          label: "26"
        },
        {
          value: "27",
          label: "27"
        },
        {
          value: "28",
          label: "28"
        },
        {
          value: "29",
          label: "29"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "31",
          label: "31"
        },
        {
          value: "32",
          label: "32"
        },
        {
          value: "33",
          label: "33"
        },
        {
          value: "34",
          label: "34"
        },
        {
          value: "35",
          label: "35"
        },
        {
          value: "36",
          label: "36"
        },
        {
          value: "37",
          label: "37"
        },
        {
          value: "38",
          label: "38"
        },
        {
          value: "39",
          label: "39"
        },
        {
          value: "40",
          label: "40"
        }
      ],
      defaultValue: "0"
    },
    {
      id: "pcsx_rearmed_gunconadjustratiox",
      label: "Guncon X Axis Response",
      description: "Adjust relative magnitude of horizontal light gun motion when emulating a Guncon device. Can be used to correct aiming misalignments.",
      category: "input",
      choices: [
        {
          value: "0.75",
          label: "0.75"
        },
        {
          value: "0.76",
          label: "0.76"
        },
        {
          value: "0.77",
          label: "0.77"
        },
        {
          value: "0.78",
          label: "0.78"
        },
        {
          value: "0.79",
          label: "0.79"
        },
        {
          value: "0.80",
          label: "0.80"
        },
        {
          value: "0.81",
          label: "0.81"
        },
        {
          value: "0.82",
          label: "0.82"
        },
        {
          value: "0.83",
          label: "0.83"
        },
        {
          value: "0.84",
          label: "0.84"
        },
        {
          value: "0.85",
          label: "0.85"
        },
        {
          value: "0.86",
          label: "0.86"
        },
        {
          value: "0.87",
          label: "0.87"
        },
        {
          value: "0.88",
          label: "0.88"
        },
        {
          value: "0.89",
          label: "0.89"
        },
        {
          value: "0.90",
          label: "0.90"
        },
        {
          value: "0.91",
          label: "0.91"
        },
        {
          value: "0.92",
          label: "0.92"
        },
        {
          value: "0.93",
          label: "0.93"
        },
        {
          value: "0.94",
          label: "0.94"
        },
        {
          value: "0.95",
          label: "0.95"
        },
        {
          value: "0.96",
          label: "0.96"
        },
        {
          value: "0.97",
          label: "0.97"
        },
        {
          value: "0.98",
          label: "0.98"
        },
        {
          value: "0.99",
          label: "0.99"
        },
        {
          value: "1.00",
          label: "1.00"
        },
        {
          value: "1.01",
          label: "1.01"
        },
        {
          value: "1.02",
          label: "1.02"
        },
        {
          value: "1.03",
          label: "1.03"
        },
        {
          value: "1.04",
          label: "1.04"
        },
        {
          value: "1.05",
          label: "1.05"
        },
        {
          value: "1.06",
          label: "1.06"
        },
        {
          value: "1.07",
          label: "1.07"
        },
        {
          value: "1.08",
          label: "1.08"
        },
        {
          value: "1.09",
          label: "1.09"
        },
        {
          value: "1.10",
          label: "1.10"
        },
        {
          value: "1.11",
          label: "1.11"
        },
        {
          value: "1.12",
          label: "1.12"
        },
        {
          value: "1.13",
          label: "1.13"
        },
        {
          value: "1.14",
          label: "1.14"
        },
        {
          value: "1.15",
          label: "1.15"
        },
        {
          value: "1.16",
          label: "1.16"
        },
        {
          value: "1.17",
          label: "1.17"
        },
        {
          value: "1.18",
          label: "1.18"
        },
        {
          value: "1.19",
          label: "1.19"
        },
        {
          value: "1.20",
          label: "1.20"
        },
        {
          value: "1.21",
          label: "1.21"
        },
        {
          value: "1.22",
          label: "1.22"
        },
        {
          value: "1.23",
          label: "1.23"
        },
        {
          value: "1.24",
          label: "1.24"
        },
        {
          value: "1.25",
          label: "1.25"
        }
      ],
      defaultValue: "1.00"
    },
    {
      id: "pcsx_rearmed_gunconadjustratioy",
      label: "Guncon Y Axis Response",
      description: "Adjust relative magnitude of vertical light gun motion when emulating a Guncon device. Can be used to correct aiming misalignments.",
      category: "input",
      choices: [
        {
          value: "0.75",
          label: "0.75"
        },
        {
          value: "0.76",
          label: "0.76"
        },
        {
          value: "0.77",
          label: "0.77"
        },
        {
          value: "0.78",
          label: "0.78"
        },
        {
          value: "0.79",
          label: "0.79"
        },
        {
          value: "0.80",
          label: "0.80"
        },
        {
          value: "0.81",
          label: "0.81"
        },
        {
          value: "0.82",
          label: "0.82"
        },
        {
          value: "0.83",
          label: "0.83"
        },
        {
          value: "0.84",
          label: "0.84"
        },
        {
          value: "0.85",
          label: "0.85"
        },
        {
          value: "0.86",
          label: "0.86"
        },
        {
          value: "0.87",
          label: "0.87"
        },
        {
          value: "0.88",
          label: "0.88"
        },
        {
          value: "0.89",
          label: "0.89"
        },
        {
          value: "0.90",
          label: "0.90"
        },
        {
          value: "0.91",
          label: "0.91"
        },
        {
          value: "0.92",
          label: "0.92"
        },
        {
          value: "0.93",
          label: "0.93"
        },
        {
          value: "0.94",
          label: "0.94"
        },
        {
          value: "0.95",
          label: "0.95"
        },
        {
          value: "0.96",
          label: "0.96"
        },
        {
          value: "0.97",
          label: "0.97"
        },
        {
          value: "0.98",
          label: "0.98"
        },
        {
          value: "0.99",
          label: "0.99"
        },
        {
          value: "1.00",
          label: "1.00"
        },
        {
          value: "1.01",
          label: "1.01"
        },
        {
          value: "1.02",
          label: "1.02"
        },
        {
          value: "1.03",
          label: "1.03"
        },
        {
          value: "1.04",
          label: "1.04"
        },
        {
          value: "1.05",
          label: "1.05"
        },
        {
          value: "1.06",
          label: "1.06"
        },
        {
          value: "1.07",
          label: "1.07"
        },
        {
          value: "1.08",
          label: "1.08"
        },
        {
          value: "1.09",
          label: "1.09"
        },
        {
          value: "1.10",
          label: "1.10"
        },
        {
          value: "1.11",
          label: "1.11"
        },
        {
          value: "1.12",
          label: "1.12"
        },
        {
          value: "1.13",
          label: "1.13"
        },
        {
          value: "1.14",
          label: "1.14"
        },
        {
          value: "1.15",
          label: "1.15"
        },
        {
          value: "1.16",
          label: "1.16"
        },
        {
          value: "1.17",
          label: "1.17"
        },
        {
          value: "1.18",
          label: "1.18"
        },
        {
          value: "1.19",
          label: "1.19"
        },
        {
          value: "1.20",
          label: "1.20"
        },
        {
          value: "1.21",
          label: "1.21"
        },
        {
          value: "1.22",
          label: "1.22"
        },
        {
          value: "1.23",
          label: "1.23"
        },
        {
          value: "1.24",
          label: "1.24"
        },
        {
          value: "1.25",
          label: "1.25"
        }
      ],
      defaultValue: "1.00"
    },
    {
      id: "pcsx_rearmed_icache_emulation",
      label: "Instruction Cache Emulation",
      description: "Enable emulation of the PSX CPU instruction cache. Improves accuracy at the expense of increased performance overheads. Required for Formula One 2001, Formula One Arcade and Formula One 99. [Interpreter only; partial on lightrec and ARM dynarecs]",
      category: "compat_hack",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "pcsx_rearmed_exception_emulation",
      label: "Exception and Breakpoint Emulation",
      description: "Enable emulation of some almost never used PSX's debug features. This causes a performance hit, is not useful for games and is intended for PSX homebrew and romhack developers only. Only enable if you know what you are doing. [Interpreter only]",
      category: "compat_hack",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_cd_turbo",
      label: "Turbo CD",
      description: "This makes the emulated CD-ROM extremely fast and can reduce loading times in some cases. Warning: many games were not programmed to handle such a speed. The game (or even the emulator) MAY CRASH at ANY TIME if this is enabled.",
      category: "speed_hack",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "pcsx_rearmed_nostalls",
      label: "Disable CPU/GTE Stalls",
      description: "Will cause some games to run too quickly. Should be disabled in almost all cases.",
      category: "speed_hack",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    }
  ],
  snes9x: [
    {
      id: "snes9x_region",
      label: "Console Region (Reload Core)",
      description: "Specify which region the system is from. 'PAL' is 50hz, 'NTSC' is 60hz. Games will run faster or slower than normal if the incorrect region is selected.",
      choices: [
        {
          value: "auto",
          label: "Auto"
        },
        {
          value: "ntsc",
          label: "NTSC"
        },
        {
          value: "pal",
          label: "PAL"
        }
      ],
      defaultValue: "auto"
    },
    {
      id: "snes9x_aspect",
      label: "Preferred Aspect Ratio",
      description: "Choose the preferred content aspect ratio. This will only apply when RetroArch's aspect ratio is set to 'Core provided' in the Video settings.",
      choices: [
        {
          value: "4:3",
          label: "4:3"
        },
        {
          value: "4:3 scaled",
          label: "4:3 (Preserved)"
        },
        {
          value: "uncorrected",
          label: "Uncorrected"
        },
        {
          value: "auto",
          label: "Auto"
        },
        {
          value: "ntsc",
          label: "NTSC"
        },
        {
          value: "pal",
          label: "PAL"
        }
      ],
      defaultValue: "4:3"
    },
    {
      id: "snes9x_overscan",
      label: "Crop Overscan",
      description: "Remove the borders at the top and bottom of the screen, typically unused by games and hidden by the bezel of a standard-definition television. 'Auto' will attempt to detect and crop the ~8 pixel overscan based on the current content.",
      choices: [
        {
          value: "enabled",
          label: "~8 Pixels"
        },
        {
          value: "12_pixels",
          label: "12 Pixels"
        },
        {
          value: "16_pixels",
          label: "16 Pixels"
        },
        {
          value: "auto",
          label: "Auto (~8 Pixels)"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "snes9x_mode7_hires",
      label: "HD Mode 7 Scale",
      description: "Render Mode 7 backgrounds at a higher horizontal resolution. 2x/4x sample the rotation matrix at sub-pixel steps; the _hv variants additionally resample vertically for square pixels. From snes9x2010.",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "2x",
          label: "2x"
        },
        {
          value: "4x",
          label: "4x"
        },
        {
          value: "2x_hv",
          label: "2x (H+V)"
        },
        {
          value: "4x_hv",
          label: "4x (H+V)"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_mode7_hires_bilinear",
      label: "HD Mode 7 Filtering",
      description: "Texture sampling filter for HD Mode 7. 'Stable' bilinear snaps to texel centres to avoid shimmer; 'Smooth' is full bilinear.",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "stable",
          label: "Stable"
        },
        {
          value: "smooth",
          label: "Smooth"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_hires_blend",
      label: "Hi-Res Blending",
      description: "Blend adjacent pixels when game switches to hi-res mode (512x448). Required for certain games that use hi-res mode to produce transparency effects (Kirby's Dream Land, Jurassic Park...).",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "merge",
          label: "Merge"
        },
        {
          value: "blur",
          label: "Blur"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_blargg",
      label: "Blargg NTSC Filter",
      description: "Apply a video filter to mimic various NTSC TV signals.",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "monochrome",
          label: "Monochrome"
        },
        {
          value: "rf",
          label: "RF"
        },
        {
          value: "composite",
          label: "Composite"
        },
        {
          value: "s-video",
          label: "S-Video"
        },
        {
          value: "rgb",
          label: "RGB"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_audio_interpolation",
      label: "Audio Interpolation",
      description: "Apply an audio filter. 'Gaussian' reproduces the bass-heavy sound of the original hardware. 'Cubic' and 'Sinc' are less accurate, and preserve more of the high range.",
      choices: [
        {
          value: "gaussian",
          label: "Gaussian"
        },
        {
          value: "cubic",
          label: "Cubic"
        },
        {
          value: "sinc",
          label: "Sinc"
        },
        {
          value: "none",
          label: "None"
        },
        {
          value: "linear",
          label: "Linear"
        }
      ],
      defaultValue: "gaussian"
    },
    {
      id: "snes9x_up_down_allowed",
      label: "Allow Opposing Directions",
      description: "Enabling this will allow pressing / quickly alternating / holding both left and right (or up and down) directions at the same time. This may cause movement-based glitches.",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_overclock_superfx",
      label: "SuperFX Overclocking",
      description: "SuperFX coprocessor frequency multiplier. Can improve frame rate or cause timing errors. Values under 100% can improve game performance on slow devices.",
      category: "hacks",
      choices: [
        {
          value: "50%",
          label: "50%"
        },
        {
          value: "60%",
          label: "60%"
        },
        {
          value: "70%",
          label: "70%"
        },
        {
          value: "80%",
          label: "80%"
        },
        {
          value: "90%",
          label: "90%"
        },
        {
          value: "100%",
          label: "100%"
        },
        {
          value: "150%",
          label: "150%"
        },
        {
          value: "200%",
          label: "200%"
        },
        {
          value: "250%",
          label: "250%"
        },
        {
          value: "300%",
          label: "300%"
        },
        {
          value: "350%",
          label: "350%"
        },
        {
          value: "400%",
          label: "400%"
        },
        {
          value: "450%",
          label: "450%"
        },
        {
          value: "500%",
          label: "500%"
        }
      ],
      defaultValue: "100%"
    },
    {
      id: "snes9x_superfx_timing",
      label: "SuperFX Timing Model (Experimental)",
      description: "'Compatibility' runs the GSU with snes9x2010's field-tested per-line budget. 'Hardware-derived' charges each instruction its approximate real GSU cycle cost (cache-aware fetches, 5-cycle memory accesses, amortized plot flushes), matching ares/MiSTer wait states; backported from mainline Snes9x. More accurate, less field-tested. Works together with SuperFX Overclocking.",
      category: "hacks",
      choices: [
        {
          value: "compat",
          label: "Compatibility (snes9x2010)"
        },
        {
          value: "hardware",
          label: "Hardware-derived"
        }
      ],
      defaultValue: "compat"
    },
    {
      id: "snes9x_overclock_cycles",
      label: "Reduce Slowdown (Unsafe)",
      description: "Overclock SNES CPU. May cause games to crash! Use 'Light' for shorter loading times, 'Compatible' for most games exhibiting slowdown and 'Max' only if absolutely required (Gradius 3, Super R-type...).",
      category: "hacks",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "light",
          label: "Light"
        },
        {
          value: "compatible",
          label: "Compatible"
        },
        {
          value: "max",
          label: "Max"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_reduce_sprite_flicker",
      label: "Reduce Flickering (Unsafe)",
      description: "Increases number of sprites that can be drawn simultaneously on screen.",
      category: "hacks",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_randomize_memory",
      label: "Randomize Memory (Unsafe)",
      description: "Randomizes system RAM upon start-up. Some games such as 'Super Off Road' use system RAM as a random number generator for item placement and AI behavior, to make gameplay more unpredictable.",
      category: "hacks",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_block_invalid_vram_access",
      label: "Block Invalid VRAM Access",
      description: "Some homebrew/ROM hacks require this option to be disabled for correct operation.",
      category: "hacks",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "snes9x_echo_buffer_hack",
      label: "Echo Buffer Hack (Unsafe, only enable for old addmusic hacks)",
      description: "Some homebrew/ROM hacks require this option to be enabled for correct operation.",
      category: "hacks",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_show_lightgun_settings",
      label: "Show Light Gun Settings",
      description: "Enable configuration of Super Scope / Justifier / M.A.C.S. rifle input. NOTE: Quick Menu must be toggled for this setting to take effect.",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_lightgun_mode",
      label: "Mode",
      description: "Use a mouse-controlled 'Light Gun' or 'Touchscreen' input.",
      category: "lightgun",
      choices: [
        {
          value: "Lightgun",
          label: "Light Gun"
        },
        {
          value: "Touchscreen",
          label: "Touchscreen"
        }
      ],
      defaultValue: "Lightgun"
    },
    {
      id: "snes9x_superscope_reverse_buttons",
      label: "Super Scope Reverse Trigger Buttons",
      description: "Swap the positions of the Super Scope 'Fire' and 'Cursor' buttons.",
      category: "lightgun",
      choices: [
        {
          value: "disabled",
          label: "disabled"
        },
        {
          value: "enabled",
          label: "enabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_superscope_crosshair",
      label: "Super Scope Crosshair",
      description: "Change the crosshair size on screen.",
      category: "lightgun",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "11",
          label: "11"
        },
        {
          value: "12",
          label: "12"
        },
        {
          value: "13",
          label: "13"
        },
        {
          value: "14",
          label: "14"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "16",
          label: "16"
        }
      ],
      defaultValue: "2"
    },
    {
      id: "snes9x_superscope_color",
      label: "Super Scope Color",
      description: "Change the crosshair color on screen.",
      category: "lightgun",
      choices: [
        {
          value: "White",
          label: "White"
        },
        {
          value: "White (blend)",
          label: "White (blend)"
        },
        {
          value: "Red",
          label: "Red"
        },
        {
          value: "Red (blend)",
          label: "Red (blend)"
        },
        {
          value: "Orange",
          label: "Orange"
        },
        {
          value: "Orange (blend)",
          label: "Orange (blend)"
        },
        {
          value: "Yellow",
          label: "Yellow"
        },
        {
          value: "Yellow (blend)",
          label: "Yellow (blend)"
        },
        {
          value: "Green",
          label: "Green"
        },
        {
          value: "Green (blend)",
          label: "Green (blend)"
        },
        {
          value: "Cyan",
          label: "Cyan"
        },
        {
          value: "Cyan (blend)",
          label: "Cyan (blend)"
        },
        {
          value: "Sky",
          label: "Sky"
        },
        {
          value: "Sky (blend)",
          label: "Sky (blend)"
        },
        {
          value: "Blue",
          label: "Blue"
        },
        {
          value: "Blue (blend)",
          label: "Blue (blend)"
        },
        {
          value: "Violet",
          label: "Violet"
        },
        {
          value: "Violet (blend)",
          label: "Violet (blend)"
        },
        {
          value: "Pink",
          label: "Pink"
        },
        {
          value: "Pink (blend)",
          label: "Pink (blend)"
        },
        {
          value: "Purple",
          label: "Purple"
        },
        {
          value: "Purple (blend)",
          label: "Purple (blend)"
        },
        {
          value: "Black",
          label: "Black"
        },
        {
          value: "Black (blend)",
          label: "Black (blend)"
        },
        {
          value: "25% Grey",
          label: "25% Grey"
        },
        {
          value: "25% Grey (blend)",
          label: "25% Grey (blend)"
        },
        {
          value: "50% Grey",
          label: "50% Grey"
        },
        {
          value: "50% Grey (blend)",
          label: "50% Grey (blend)"
        },
        {
          value: "75% Grey",
          label: "75% Grey"
        },
        {
          value: "75% Grey (blend)",
          label: "75% Grey (blend)"
        }
      ],
      defaultValue: "White"
    },
    {
      id: "snes9x_justifier1_crosshair",
      label: "Justifier 1 Crosshair",
      description: "Change the crosshair size on screen.",
      category: "lightgun",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "11",
          label: "11"
        },
        {
          value: "12",
          label: "12"
        },
        {
          value: "13",
          label: "13"
        },
        {
          value: "14",
          label: "14"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "16",
          label: "16"
        }
      ],
      defaultValue: "4"
    },
    {
      id: "snes9x_justifier1_color",
      label: "Justifier 1 Color",
      description: "Change the crosshair color on screen.",
      category: "lightgun",
      choices: [
        {
          value: "Blue",
          label: "Blue"
        },
        {
          value: "Blue (blend)",
          label: "Blue (blend)"
        },
        {
          value: "Violet",
          label: "Violet"
        },
        {
          value: "Violet (blend)",
          label: "Violet (blend)"
        },
        {
          value: "Pink",
          label: "Pink"
        },
        {
          value: "Pink (blend)",
          label: "Pink (blend)"
        },
        {
          value: "Purple",
          label: "Purple"
        },
        {
          value: "Purple (blend)",
          label: "Purple (blend)"
        },
        {
          value: "Black",
          label: "Black"
        },
        {
          value: "Black (blend)",
          label: "Black (blend)"
        },
        {
          value: "25% Grey",
          label: "25% Grey"
        },
        {
          value: "25% Grey (blend)",
          label: "25% Grey (blend)"
        },
        {
          value: "50% Grey",
          label: "50% Grey"
        },
        {
          value: "50% Grey (blend)",
          label: "50% Grey (blend)"
        },
        {
          value: "75% Grey",
          label: "75% Grey"
        },
        {
          value: "75% Grey (blend)",
          label: "75% Grey (blend)"
        },
        {
          value: "White",
          label: "White"
        },
        {
          value: "White (blend)",
          label: "White (blend)"
        },
        {
          value: "Red",
          label: "Red"
        },
        {
          value: "Red (blend)",
          label: "Red (blend)"
        },
        {
          value: "Orange",
          label: "Orange"
        },
        {
          value: "Orange (blend)",
          label: "Orange (blend)"
        },
        {
          value: "Yellow",
          label: "Yellow"
        },
        {
          value: "Yellow (blend)",
          label: "Yellow (blend)"
        },
        {
          value: "Green",
          label: "Green"
        },
        {
          value: "Green (blend)",
          label: "Green (blend)"
        },
        {
          value: "Cyan",
          label: "Cyan"
        },
        {
          value: "Cyan (blend)",
          label: "Cyan (blend)"
        },
        {
          value: "Sky",
          label: "Sky"
        },
        {
          value: "Sky (blend)",
          label: "Sky (blend)"
        }
      ],
      defaultValue: "Blue"
    },
    {
      id: "snes9x_justifier2_crosshair",
      label: "Justifier 2 Crosshair",
      description: "Change the crosshair size on screen.",
      category: "lightgun",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "11",
          label: "11"
        },
        {
          value: "12",
          label: "12"
        },
        {
          value: "13",
          label: "13"
        },
        {
          value: "14",
          label: "14"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "16",
          label: "16"
        }
      ],
      defaultValue: "4"
    },
    {
      id: "snes9x_justifier2_color",
      label: "Justifier 2 Color",
      description: "Change the crosshair color on screen.",
      category: "lightgun",
      choices: [
        {
          value: "Pink",
          label: "Pink"
        },
        {
          value: "Pink (blend)",
          label: "Pink (blend)"
        },
        {
          value: "Purple",
          label: "Purple"
        },
        {
          value: "Purple (blend)",
          label: "Purple (blend)"
        },
        {
          value: "Black",
          label: "Black"
        },
        {
          value: "Black (blend)",
          label: "Black (blend)"
        },
        {
          value: "25% Grey",
          label: "25% Grey"
        },
        {
          value: "25% Grey (blend)",
          label: "25% Grey (blend)"
        },
        {
          value: "50% Grey",
          label: "50% Grey"
        },
        {
          value: "50% Grey (blend)",
          label: "50% Grey (blend)"
        },
        {
          value: "75% Grey",
          label: "75% Grey"
        },
        {
          value: "75% Grey (blend)",
          label: "75% Grey (blend)"
        },
        {
          value: "White",
          label: "White"
        },
        {
          value: "White (blend)",
          label: "White (blend)"
        },
        {
          value: "Red",
          label: "Red"
        },
        {
          value: "Red (blend)",
          label: "Red (blend)"
        },
        {
          value: "Orange",
          label: "Orange"
        },
        {
          value: "Orange (blend)",
          label: "Orange (blend)"
        },
        {
          value: "Yellow",
          label: "Yellow"
        },
        {
          value: "Yellow (blend)",
          label: "Yellow (blend)"
        },
        {
          value: "Green",
          label: "Green"
        },
        {
          value: "Green (blend)",
          label: "Green (blend)"
        },
        {
          value: "Cyan",
          label: "Cyan"
        },
        {
          value: "Cyan (blend)",
          label: "Cyan (blend)"
        },
        {
          value: "Sky",
          label: "Sky"
        },
        {
          value: "Sky (blend)",
          label: "Sky (blend)"
        },
        {
          value: "Blue",
          label: "Blue"
        },
        {
          value: "Blue (blend)",
          label: "Blue (blend)"
        },
        {
          value: "Violet",
          label: "Violet"
        },
        {
          value: "Violet (blend)",
          label: "Violet (blend)"
        }
      ],
      defaultValue: "Pink"
    },
    {
      id: "snes9x_rifle_crosshair",
      label: "M.A.C.S. Rifle Crosshair",
      description: "Change the crosshair size on screen.",
      category: "lightgun",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        },
        {
          value: "5",
          label: "5"
        },
        {
          value: "6",
          label: "6"
        },
        {
          value: "7",
          label: "7"
        },
        {
          value: "8",
          label: "8"
        },
        {
          value: "9",
          label: "9"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "11",
          label: "11"
        },
        {
          value: "12",
          label: "12"
        },
        {
          value: "13",
          label: "13"
        },
        {
          value: "14",
          label: "14"
        },
        {
          value: "15",
          label: "15"
        },
        {
          value: "16",
          label: "16"
        }
      ],
      defaultValue: "2"
    },
    {
      id: "snes9x_rifle_color",
      label: "M.A.C.S. Rifle Color",
      description: "Change the crosshair color on screen.",
      category: "lightgun",
      choices: [
        {
          value: "White",
          label: "White"
        },
        {
          value: "White (blend)",
          label: "White (blend)"
        },
        {
          value: "Red",
          label: "Red"
        },
        {
          value: "Red (blend)",
          label: "Red (blend)"
        },
        {
          value: "Orange",
          label: "Orange"
        },
        {
          value: "Orange (blend)",
          label: "Orange (blend)"
        },
        {
          value: "Yellow",
          label: "Yellow"
        },
        {
          value: "Yellow (blend)",
          label: "Yellow (blend)"
        },
        {
          value: "Green",
          label: "Green"
        },
        {
          value: "Green (blend)",
          label: "Green (blend)"
        },
        {
          value: "Cyan",
          label: "Cyan"
        },
        {
          value: "Cyan (blend)",
          label: "Cyan (blend)"
        },
        {
          value: "Sky",
          label: "Sky"
        },
        {
          value: "Sky (blend)",
          label: "Sky (blend)"
        },
        {
          value: "Blue",
          label: "Blue"
        },
        {
          value: "Blue (blend)",
          label: "Blue (blend)"
        },
        {
          value: "Violet",
          label: "Violet"
        },
        {
          value: "Violet (blend)",
          label: "Violet (blend)"
        },
        {
          value: "Pink",
          label: "Pink"
        },
        {
          value: "Pink (blend)",
          label: "Pink (blend)"
        },
        {
          value: "Purple",
          label: "Purple"
        },
        {
          value: "Purple (blend)",
          label: "Purple (blend)"
        },
        {
          value: "Black",
          label: "Black"
        },
        {
          value: "Black (blend)",
          label: "Black (blend)"
        },
        {
          value: "25% Grey",
          label: "25% Grey"
        },
        {
          value: "25% Grey (blend)",
          label: "25% Grey (blend)"
        },
        {
          value: "50% Grey",
          label: "50% Grey"
        },
        {
          value: "50% Grey (blend)",
          label: "50% Grey (blend)"
        },
        {
          value: "75% Grey",
          label: "75% Grey"
        },
        {
          value: "75% Grey (blend)",
          label: "75% Grey (blend)"
        }
      ],
      defaultValue: "White"
    },
    {
      id: "snes9x_msu1_enhanced_audio",
      label: "MSU-1 Enhanced Audio",
      description: "Run the audio pipeline at 44.1 kHz when an MSU-1 game is loaded. When disabled, MSU-1's 44.1 kHz PCM stream is decimated to the SNES's native ~32 kHz output with no anti-alias filtering, folding the track's top octave into the audible band as slight hiss. When enabled, the MSU-1 stream passes through bit-exactly and the SPC sound is upsampled cleanly. Has no effect on non-MSU-1 games. Changing this takes effect on the next content load.",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "snes9x_show_advanced_av_settings",
      label: "Show Advanced Audio/Video Settings",
      description: "Enable configuration of low-level video layer / GFX effect / audio channel parameters. NOTE: Quick Menu must be toggled for this setting to take effect.",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "disabled"
    },
    {
      id: "snes9x_layer_1",
      label: "Show Layer 1",
      category: "advanced_av",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "snes9x_layer_2",
      label: "Show Layer 2",
      category: "advanced_av",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "snes9x_layer_3",
      label: "Show Layer 3",
      category: "advanced_av",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "snes9x_layer_4",
      label: "Show Layer 4",
      category: "advanced_av",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "snes9x_layer_5",
      label: "Show Sprite Layer",
      category: "advanced_av",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "snes9x_gfx_transp",
      label: "Enable Transparency Effects",
      category: "advanced_av",
      choices: [
        {
          value: "enabled",
          label: "enabled"
        },
        {
          value: "disabled",
          label: "disabled"
        }
      ],
      defaultValue: "enabled"
    },
    {
      id: "snes9x_sndchan_volume_1",
      label: "Volume % for Sound Channel 1",
      category: "advanced_av",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "50",
          label: "50"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "80",
          label: "80"
        },
        {
          value: "90",
          label: "90"
        },
        {
          value: "100",
          label: "100"
        }
      ],
      defaultValue: "100"
    },
    {
      id: "snes9x_sndchan_volume_2",
      label: "Volume % for Sound Channel 2",
      category: "advanced_av",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "50",
          label: "50"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "80",
          label: "80"
        },
        {
          value: "90",
          label: "90"
        },
        {
          value: "100",
          label: "100"
        }
      ],
      defaultValue: "100"
    },
    {
      id: "snes9x_sndchan_volume_3",
      label: "Volume % for Sound Channel 3",
      category: "advanced_av",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "50",
          label: "50"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "80",
          label: "80"
        },
        {
          value: "90",
          label: "90"
        },
        {
          value: "100",
          label: "100"
        }
      ],
      defaultValue: "100"
    },
    {
      id: "snes9x_sndchan_volume_4",
      label: "Volume % for Sound Channel 4",
      category: "advanced_av",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "50",
          label: "50"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "80",
          label: "80"
        },
        {
          value: "90",
          label: "90"
        },
        {
          value: "100",
          label: "100"
        }
      ],
      defaultValue: "100"
    },
    {
      id: "snes9x_sndchan_volume_5",
      label: "Volume % for Sound Channel 5",
      category: "advanced_av",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "50",
          label: "50"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "80",
          label: "80"
        },
        {
          value: "90",
          label: "90"
        },
        {
          value: "100",
          label: "100"
        }
      ],
      defaultValue: "100"
    },
    {
      id: "snes9x_sndchan_volume_6",
      label: "Volume % for Sound Channel 6",
      category: "advanced_av",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "50",
          label: "50"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "80",
          label: "80"
        },
        {
          value: "90",
          label: "90"
        },
        {
          value: "100",
          label: "100"
        }
      ],
      defaultValue: "100"
    },
    {
      id: "snes9x_sndchan_volume_7",
      label: "Volume % for Sound Channel 7",
      category: "advanced_av",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "50",
          label: "50"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "80",
          label: "80"
        },
        {
          value: "90",
          label: "90"
        },
        {
          value: "100",
          label: "100"
        }
      ],
      defaultValue: "100"
    },
    {
      id: "snes9x_sndchan_volume_8",
      label: "Volume % for Sound Channel 8",
      category: "advanced_av",
      choices: [
        {
          value: "0",
          label: "0"
        },
        {
          value: "10",
          label: "10"
        },
        {
          value: "20",
          label: "20"
        },
        {
          value: "30",
          label: "30"
        },
        {
          value: "40",
          label: "40"
        },
        {
          value: "50",
          label: "50"
        },
        {
          value: "60",
          label: "60"
        },
        {
          value: "70",
          label: "70"
        },
        {
          value: "80",
          label: "80"
        },
        {
          value: "90",
          label: "90"
        },
        {
          value: "100",
          label: "100"
        }
      ],
      defaultValue: "100"
    }
  ]
}, ke = [
  "input_enable_hotkey",
  "input_enable_hotkey_btn",
  "input_enable_hotkey_axis",
  "input_toggle_fast_forward",
  "input_hold_fast_forward",
  "input_toggle_slowmotion",
  "input_hold_slowmotion",
  "input_rewind",
  "input_load_state",
  "input_save_state",
  "input_state_slot_increase",
  "input_state_slot_decrease",
  "input_reset",
  "input_exit_emulator",
  "input_pause_toggle",
  "input_frame_advance",
  "input_toggle_fullscreen",
  "input_screenshot",
  "input_audio_mute",
  "input_volume_up",
  "input_volume_down",
  "input_menu_toggle",
  "input_cheat_index_plus",
  "input_cheat_index_minus",
  "input_cheat_toggle",
  "input_shader_next",
  "input_shader_prev",
  "input_shader_toggle",
  "input_disk_eject_toggle",
  "input_disk_next",
  "input_disk_prev",
  "input_grab_mouse_toggle",
  "input_game_focus_toggle",
  "input_netplay_game_watch",
  "input_netplay_host_toggle",
  "input_netplay_player_chat",
  "input_netplay_fade_chat_toggle",
  "input_netplay_ping_toggle",
  "input_osk_toggle",
  "input_fps_toggle",
  "input_toggle_statistics",
  "input_ai_service",
  "input_recording_toggle",
  "input_streaming_toggle",
  "input_runahead_toggle",
  "input_preempt_toggle",
  "input_overlay_next",
  "input_close_content",
  "input_quit_retroarch",
  "input_desktop_menu_toggle"
], v = (p, t, e, a, l) => ({ cfgSuffix: p, cfgKey: t, key: e, code: a, keyCode: l }), ie = [
  // Player 1 (index 0)
  {
    0: v("b", "z", "z", "KeyZ", 90),
    1: v("y", "a", "a", "KeyA", 65),
    2: v("select", "rshift", "Shift", "ShiftRight", 16),
    3: v("start", "enter", "Enter", "Enter", 13),
    4: v("up", "up", "ArrowUp", "ArrowUp", 38),
    5: v("down", "down", "ArrowDown", "ArrowDown", 40),
    6: v("left", "left", "ArrowLeft", "ArrowLeft", 37),
    7: v("right", "right", "ArrowRight", "ArrowRight", 39),
    8: v("a", "x", "x", "KeyX", 88),
    9: v("x", "s", "s", "KeyS", 83),
    10: v("l", "q", "q", "KeyQ", 81),
    11: v("r", "w", "w", "KeyW", 87),
    12: v("l2", "num1", "1", "Digit1", 49),
    13: v("r2", "num2", "2", "Digit2", 50),
    14: v("l3", "num3", "3", "Digit3", 51),
    15: v("r3", "num4", "4", "Digit4", 52),
    200: v("l_x_minus", "j", "j", "KeyJ", 74),
    201: v("l_x_plus", "l", "l", "KeyL", 76),
    202: v("l_y_minus", "i", "i", "KeyI", 73),
    203: v("l_y_plus", "k", "k", "KeyK", 75),
    204: v("r_x_minus", "f", "f", "KeyF", 70),
    205: v("r_x_plus", "g", "g", "KeyG", 71),
    206: v("r_y_minus", "t", "t", "KeyT", 84),
    207: v("r_y_plus", "b", "b", "KeyB", 66)
  },
  // Player 2 (index 1)
  {
    0: v("b", "c", "c", "KeyC", 67),
    1: v("y", "d", "d", "KeyD", 68),
    2: v("select", "rctrl", "Control", "ControlRight", 17),
    3: v("start", "kp_enter", "Enter", "NumpadEnter", 13),
    4: v("up", "keypad8", "8", "Numpad8", 104),
    5: v("down", "keypad2", "2", "Numpad2", 98),
    6: v("left", "keypad4", "4", "Numpad4", 100),
    7: v("right", "keypad6", "6", "Numpad6", 102),
    8: v("a", "v", "v", "KeyV", 86),
    9: v("x", "e", "e", "KeyE", 69),
    10: v("l", "r", "r", "KeyR", 82),
    11: v("r", "y", "y", "KeyY", 89),
    12: v("l2", "num5", "5", "Digit5", 53),
    13: v("r2", "num6", "6", "Digit6", 54),
    14: v("l3", "num7", "7", "Digit7", 55),
    15: v("r3", "num8", "8", "Digit8", 56),
    200: v("l_x_minus", "keypad1", "1", "Numpad1", 97),
    201: v("l_x_plus", "keypad3", "3", "Numpad3", 99),
    202: v("l_y_minus", "keypad7", "7", "Numpad7", 103),
    203: v("l_y_plus", "keypad9", "9", "Numpad9", 105),
    204: v("r_x_minus", "keypad0", "0", "Numpad0", 96),
    205: v("r_x_plus", "keypad5", "5", "Numpad5", 101),
    206: v("r_y_minus", "kp_plus", "+", "NumpadAdd", 107),
    207: v("r_y_plus", "kp_minus", "-", "NumpadSubtract", 109)
  },
  // Player 3 (index 2)
  {
    0: v("b", "m", "m", "KeyM", 77),
    1: v("y", "n", "n", "KeyN", 78),
    2: v("select", "num9", "9", "Digit9", 57),
    3: v("start", "num0", "0", "Digit0", 48),
    4: v("up", "f1", "F1", "F1", 112),
    5: v("down", "f2", "F2", "F2", 113),
    6: v("left", "f3", "F3", "F3", 114),
    7: v("right", "f4", "F4", "F4", 115),
    8: v("a", "o", "o", "KeyO", 79),
    9: v("x", "p", "p", "KeyP", 80),
    10: v("l", "u", "u", "KeyU", 85),
    11: v("r", "h", "h", "KeyH", 72),
    12: v("l2", "f5", "F5", "F5", 116),
    13: v("r2", "f6", "F6", "F6", 117),
    14: v("l3", "f7", "F7", "F7", 118),
    15: v("r3", "f8", "F8", "F8", 119),
    200: v("l_x_minus", "f9", "F9", "F9", 120),
    201: v("l_x_plus", "f10", "F10", "F10", 121),
    202: v("l_y_minus", "f11", "F11", "F11", 122),
    203: v("l_y_plus", "f12", "F12", "F12", 123),
    204: v("r_x_minus", "comma", ",", "Comma", 188),
    205: v("r_x_plus", "period", ".", "Period", 190),
    206: v("r_y_minus", "slash", "/", "Slash", 191),
    207: v("r_y_plus", "semicolon", ";", "Semicolon", 186)
  },
  // Player 4 (index 3)
  {
    0: v("b", "quote", "'", "Quote", 222),
    1: v("y", "leftbracket", "[", "BracketLeft", 219),
    2: v("select", "rightbracket", "]", "BracketRight", 221),
    3: v("start", "backslash", "\\", "Backslash", 220),
    4: v("up", "home", "Home", "Home", 36),
    5: v("down", "end", "End", "End", 35),
    6: v("left", "pageup", "PageUp", "PageUp", 33),
    7: v("right", "pagedown", "PageDown", "PageDown", 34),
    8: v("a", "minus", "-", "Minus", 189),
    9: v("x", "equals", "=", "Equal", 187),
    10: v("l", "tilde", "`", "Backquote", 192),
    11: v("r", "insert", "Insert", "Insert", 45),
    12: v("l2", "del", "Delete", "Delete", 46),
    13: v("r2", "tab", "Tab", "Tab", 9),
    14: v("l3", "space", " ", "Space", 32),
    15: v("r3", "backspace", "Backspace", "Backspace", 8),
    200: v("l_x_minus", "ralt", "Alt", "AltRight", 18),
    201: v("l_x_plus", "shift", "Shift", "ShiftLeft", 16),
    202: v("l_y_minus", "ctrl", "Control", "ControlLeft", 17),
    203: v("l_y_plus", "alt", "Alt", "AltLeft", 18),
    204: v("r_x_minus", "kp_period", ".", "NumpadDecimal", 110),
    205: v("r_x_plus", "capslock", "CapsLock", "CapsLock", 20),
    206: v("r_y_minus", "numlock", "NumLock", "NumLock", 144),
    207: v("r_y_plus", "scroll_lock", "ScrollLock", "ScrollLock", 145)
  }
];
function Ge() {
  const p = [
    'input_max_users = "4"',
    ...ke.map((t) => `${t} = "nul"`)
  ];
  return ie.forEach((t, e) => {
    const a = e + 1;
    for (const l of Object.values(t))
      p.push(`input_player${a}_${l.cfgSuffix} = "${l.cfgKey}"`);
  }), p;
}
let te = null;
class me extends $ {
  constructor(e, a, l, s) {
    super();
    c(this, "id");
    c(this, "name");
    c(this, "system");
    c(this, "capabilities");
    c(this, "_module", null);
    c(this, "_romData", null);
    c(this, "_romPath", "/home/web_user/retroarch/userdata/content/rom.bin");
    c(this, "_sramPath", "/home/web_user/retroarch/userdata/saves/rom.srm");
    c(this, "_fps", 60);
    c(this, "_coreOptionsMap", {});
    c(this, "_additionalFiles", []);
    c(this, "_started", !1);
    c(this, "_pendingBios", /* @__PURE__ */ new Map());
    c(this, "_isFastForward", !1);
    c(this, "_isSlowMotion", !1);
    c(this, "_isDispatchingFallback", !1);
    c(this, "_fallbackAxisDirs", Array.from({ length: 4 }, () => ({
      left: !1,
      right: !1,
      up: !1,
      down: !1,
      rLeft: !1,
      rRight: !1,
      rUp: !1,
      rDown: !1
    })));
    this.id = e, this.name = a, this.system = l, this.capabilities = s;
  }
  async init(e) {
    await super.init(e);
  }
  async loadGame(e, a) {
    var i;
    if (typeof e == "string") {
      const r = await fetch(e, { headers: (i = this.context) == null ? void 0 : i.fetchHeaders });
      if (!r.ok)
        throw new Error(
          `[LibretroAdapter] Failed to fetch ROM from URL: ${e}`
        );
      const n = await r.arrayBuffer();
      this._romData = new Uint8Array(n);
    } else if (e instanceof Blob) {
      const r = await e.arrayBuffer();
      this._romData = new Uint8Array(r);
    } else e instanceof Uint8Array ? this._romData = e : this._romData = new Uint8Array(e);
    let l = (a == null ? void 0 : a.fileName) || "rom.bin";
    (this.id === "retro8" || this.system === "pico8") && l.toLowerCase().endsWith(".png") && (l = l.replace(/\.p8\.png$/i, ".p8").replace(/\.png$/i, ".p8")), this._romPath = `/home/web_user/retroarch/userdata/content/${l}`;
    const s = l.replace(/\.[^.]+$/, "");
    if (this._sramPath = `/home/web_user/retroarch/userdata/saves/${s}.srm`, this._additionalFiles = [], a != null && a.additionalFiles)
      for (const r of a.additionalFiles) {
        let n;
        if (r.data instanceof Uint8Array)
          n = r.data;
        else if (r.data instanceof ArrayBuffer)
          n = new Uint8Array(r.data);
        else if (r.data instanceof Blob) {
          const o = await r.data.arrayBuffer();
          n = new Uint8Array(o);
        } else
          n = new Uint8Array(r.data);
        this._additionalFiles.push({ name: r.name, data: n });
      }
    await this._instantiateCoreModule(), a != null && a.initialSram && await this.rawSetSram(a.initialSram), this.start();
  }
  start() {
    if (super.start(), !!this._module) {
      if (this._started)
        this.resume();
      else if (this._started = !0, typeof this._module.callMain == "function")
        try {
          const e = this._module.arguments || [
            "-v",
            this._romPath,
            "-c",
            "/home/web_user/retroarch/userdata/retroarch.cfg"
          ];
          if (this._module.callMain(e), (this.id === "pcsx_rearmed" || this.id === "mednafen_psx_hw") && typeof this._module._retro_set_controller_port_device == "function") {
            const a = () => {
              var l, s;
              try {
                for (let i = 0; i < 4; i++)
                  (s = (l = this._module) == null ? void 0 : l._retro_set_controller_port_device) == null || s.call(l, i, 517);
              } catch {
              }
            };
            a(), setTimeout(a, 500);
          }
        } catch (e) {
          e && e.name !== "ExitStatus" ? console.error("[LibretroAdapter] Error starting callMain:", e) : e != null && e.status && e.status !== 0 && console.error(
            `[LibretroAdapter] Core exited with code ${e.status}`
          );
        }
    }
  }
  pause() {
    if (!this.isPausedInternal && (super.pause(), this._module && !this._sendCommand("OPTION set pause on") && typeof this._module.pauseMainLoop == "function"))
      try {
        this._module.pauseMainLoop();
      } catch {
      }
  }
  resume() {
    if (!this._started) {
      super.resume(), this.start();
      return;
    }
    if (this.isPausedInternal && (super.resume(), this._module && !this._sendCommand("OPTION set pause off") && typeof this._module.resumeMainLoop == "function"))
      try {
        this._module.resumeMainLoop();
      } catch {
      }
  }
  async stop() {
    if (await super.stop(), this._module && typeof this._module.pauseMainLoop == "function")
      try {
        this._module.pauseMainLoop();
      } catch {
      }
    await this.rawFlushSram();
  }
  async restart() {
    this._module && (this.isPausedInternal && this.resume(), typeof this._module._cmd_reset == "function" ? this._module._cmd_reset() : this._sendCommand("RESET") || (this._dispatchKeyboardFallback(0, 100, !0), setTimeout(() => this._dispatchKeyboardFallback(0, 100, !1), 50)));
  }
  async destroy() {
    var e;
    if (await super.destroy(), this._module) {
      if (typeof this._module.pauseMainLoop == "function")
        try {
          this._module.pauseMainLoop();
        } catch {
        }
      if ((e = this._module.PThread) != null && e.terminateAllThreads)
        try {
          this._module.PThread.terminateAllThreads();
        } catch {
        }
      if (typeof this._module.abort == "function")
        try {
          this._module.abort();
        } catch {
        }
      this._module = null;
    }
    this._romData = null, this._started = !1;
  }
  // --- Save States ---
  async rawSaveState(e = 0) {
    if (!this._module) return null;
    if (this._module.gameManager && typeof this._module.gameManager.getState == "function") {
      const l = this._module.gameManager.getState();
      return l ? new Uint8Array(l) : null;
    }
    const a = typeof this._module.EmscriptenSendCommand == "function" || typeof this._module.ccall == "function";
    if (this._module.FS && a)
      return this._saveStateViaFs(!1);
    if (typeof this._module._retro_serialize == "function" && typeof this._module._retro_serialize_size == "function") {
      const l = this._module._retro_serialize_size();
      if (l > 0) {
        const s = this._module._malloc(l);
        if (this._module._retro_serialize(s, l)) {
          const r = new Uint8Array(
            this._module.HEAPU8.buffer,
            s,
            l
          ).slice();
          return this._module._free(s), r;
        }
        this._module._free(s);
      }
    }
    return this._module.FS ? this._saveStateViaFs(!0) : null;
  }
  async _saveStateViaFs(e) {
    var o, u, d, b, f;
    if (!((o = this._module) != null && o.FS)) return null;
    const a = "/home/web_user/retroarch/userdata/states", l = "/home/web_user/retroarch/userdata/content";
    this._ensureDirectories(this._module.FS, a), this._ensureDirectories(this._module.FS, l);
    const s = this._findStateFiles(this._module.FS);
    for (const _ of s)
      try {
        this._module.FS.unlink(_.path);
      } catch {
      }
    e ? (this._dispatchKeyboardFallback(0, 101, !0), await new Promise((_) => setTimeout(_, 60)), this._dispatchKeyboardFallback(0, 101, !1)) : this._sendCommand("SAVE_STATE");
    let i = "", r = -1, n = 0;
    for (let _ = 0; _ < 120; _++) {
      await new Promise((g) => setTimeout(g, 50));
      const S = this._findStateFiles(this._module.FS);
      if (S.length === 0) continue;
      const y = S[0], m = y.data;
      if (!m || m.byteLength === 0) continue;
      const h = m.byteLength >= 20 && m[0] === 35 && // '#'
      m[1] === 82 && // 'R'
      m[2] === 90 && // 'Z'
      m[3] === 73 && // 'I'
      m[4] === 80 && // 'P'
      m[5] === 118;
      if (h) {
        let g = !1;
        for (let x = 12; x < 20; x++)
          if (m[x] !== 0) {
            g = !0;
            break;
          }
        if (!g) continue;
      }
      if (y.path === i && m.byteLength === r ? n++ : (i = y.path, r = m.byteLength, n = 0), h || n >= 1)
        return (d = (u = this.context) == null ? void 0 : u.onLog) == null || d.call(
          u,
          `[LibretroAdapter] Captured state snapshot: ${y.path} (${m.byteLength} bytes)`,
          "info"
        ), m;
    }
    return (f = (b = this.context) == null ? void 0 : b.onLog) == null || f.call(
      b,
      "[LibretroAdapter] Save state polling timed out. No state file in FS.",
      "warn"
    ), null;
  }
  async rawLoadState(e, a = 0) {
    var l, s;
    if (!this._module) return !1;
    if (this._module.gameManager && typeof this._module.gameManager.loadState == "function")
      return this._module.gameManager.loadState(e), !0;
    if (this._module.FS) {
      const i = "/home/web_user/retroarch/userdata/states", r = "/home/web_user/retroarch/userdata/content";
      try {
        this._ensureDirectories(this._module.FS, i), this._ensureDirectories(this._module.FS, r);
        const o = (this._romPath.split("/").pop() || "rom.bin").replace(/\.[^.]+$/, ""), u = /* @__PURE__ */ new Set([o]), d = this._extractZipFirstEntryName(this._romData);
        if (d) {
          const S = (d.split("/").pop() || d).replace(/\.[^.]+$/, "");
          S && u.add(S);
        }
        for (const _ of u)
          this._module.FS.writeFile(`${i}/${_}.state`, e), a > 1 && this._module.FS.writeFile(
            `${i}/${_}.state${a}`,
            e
          );
        const b = this._findStateFiles(this._module.FS);
        for (const _ of b)
          try {
            this._module.FS.writeFile(_.path, e);
          } catch {
          }
        this._sendCommand("LOAD_STATE") || (this._dispatchKeyboardFallback(0, 102, !0), await new Promise((_) => setTimeout(_, 60)), this._dispatchKeyboardFallback(0, 102, !1));
        const f = e.byteLength > 2 * 1024 * 1024 ? 600 : 80;
        return await new Promise((_) => setTimeout(_, f)), (s = (l = this.context) == null ? void 0 : l.onLog) == null || s.call(
          l,
          "[LibretroAdapter] Injected state data into FS and triggered LOAD_STATE",
          "info"
        ), !0;
      } catch (n) {
        console.warn("[LibretroAdapter] Error injecting state into FS:", n);
      }
    }
    if (typeof this._module._retro_unserialize == "function") {
      const i = this._module._malloc(e.byteLength);
      this._module.HEAPU8.set(e, i);
      const r = this._module._retro_unserialize(i, e.byteLength);
      if (this._module._free(i), r) return !0;
    }
    return !1;
  }
  // --- In-Game Battery SRAM ---
  _findSaveFilesRecursive(e, a) {
    const l = [];
    try {
      if (!e.analyzePath(a).exists) return l;
      const s = e.readdir(a);
      for (const i of s) {
        if (i === "." || i === "..") continue;
        const r = `${a}/${i}`, n = e.stat(r);
        e.isDir(n.mode) ? l.push(...this._findSaveFilesRecursive(e, r)) : /\.(srm|mcd|sav)$/i.test(i) && l.push(r);
      }
    } catch {
    }
    return l;
  }
  _collectDirectoryFilesRecursive(e, a, l = "", s = {}) {
    try {
      const i = l ? `${a}/${l}` : a;
      if (!e.analyzePath(i).exists) return s;
      const r = e.readdir(i);
      for (const n of r) {
        if (n === "." || n === "..") continue;
        const o = `${i}/${n}`, u = l ? `${l}/${n}` : n, d = e.stat(o);
        if (e.isDir(d.mode))
          this._collectDirectoryFilesRecursive(e, a, u, s);
        else {
          const b = e.readFile(o);
          b && (s[u] = new Uint8Array(b));
        }
      }
    } catch {
    }
    return s;
  }
  async rawGetSram() {
    if (!this._module) return null;
    if (this._module.gameManager && typeof this._module.gameManager.getSaveFile == "function") {
      const e = this._module.gameManager.getSaveFile();
      return e ? new Uint8Array(e) : null;
    }
    if (this._started && this._module.HEAPU8 && typeof this._module._retro_get_memory_data == "function" && typeof this._module._retro_get_memory_size == "function")
      try {
        const e = this._module._retro_get_memory_size(0), a = e > 0 ? this._module._retro_get_memory_data(0) : 0;
        if (a && e > 0)
          return new Uint8Array(this._module.HEAPU8.subarray(a, a + e));
      } catch {
      }
    if (this._module.FS && this._sramPath) {
      try {
        if (this._module.FS.analyzePath(this._sramPath).exists) {
          const a = this._module.FS.readFile(this._sramPath);
          if (a && a.length > 0)
            return new Uint8Array(a);
        }
      } catch {
      }
      const e = this._findSaveFilesRecursive(
        this._module.FS,
        "/home/web_user/retroarch/userdata/saves"
      );
      for (const a of e)
        try {
          const l = this._module.FS.readFile(a);
          if (l && l.length > 0)
            return new Uint8Array(l);
        } catch {
        }
      if (this.id === "ppsspp" || this.system === "psp") {
        const a = "/home/web_user/retroarch/userdata/saves", l = {};
        for (const s of ["PSP/SAVEDATA", "PPSSPP/PSP/SAVEDATA"])
          this._collectDirectoryFilesRecursive(
            this._module.FS,
            a,
            s,
            l
          );
        if (Object.keys(l).length > 0)
          return l;
      }
    }
    return null;
  }
  async rawSetSram(e) {
    if (!this._module) return !1;
    if (!(e instanceof Uint8Array)) {
      if (!e || typeof e != "object" || !this._module.FS) return !1;
      const l = "/home/web_user/retroarch/userdata/saves";
      let s = !1;
      for (const [i, r] of Object.entries(e)) {
        if (!(r instanceof Uint8Array)) continue;
        const n = i.replace(/\\/g, "/").replace(/^\/+/, "");
        if (!n || n.split("/").includes("..")) continue;
        const o = `${l}/${n}`, u = o.substring(0, o.lastIndexOf("/"));
        try {
          this._ensureDirectories(this._module.FS, u), this._module.FS.writeFile(o, r), s = !0;
        } catch (d) {
          console.warn(
            `[LibretroAdapter] Failed to write multi-file save ${n}:`,
            d
          );
        }
      }
      return s;
    }
    let a = !1;
    if (this._module.FS)
      try {
        const l = this._sramPath.substring(
          0,
          this._sramPath.lastIndexOf("/")
        );
        this._ensureDirectories(this._module.FS, l), this._module.FS.writeFile(this._sramPath, e);
        const s = this._findSaveFilesRecursive(
          this._module.FS,
          "/home/web_user/retroarch/userdata/saves"
        );
        for (const i of s)
          if (i !== this._sramPath)
            try {
              this._module.FS.writeFile(i, e);
            } catch {
            }
        this._module.gameManager && typeof this._module.gameManager.loadSaveFiles == "function" && this._module.gameManager.loadSaveFiles(), a = !0;
      } catch (l) {
        console.warn(
          "[LibretroAdapter] Failed to write SRAM to virtual FS:",
          l
        );
      }
    if (this._started && this._module.HEAPU8 && typeof this._module._retro_get_memory_data == "function" && typeof this._module._retro_get_memory_size == "function")
      try {
        const l = this._module._retro_get_memory_size(0), s = l > 0 ? this._module._retro_get_memory_data(0) : 0;
        if (s && l > 0) {
          const i = Math.min(l, e.byteLength);
          this._module.HEAPU8.set(e.subarray(0, i), s), a = !0;
        }
      } catch {
      }
    return a;
  }
  async rawFlushSram() {
    var e, a;
    if ((e = this._module) != null && e.gameManager && typeof this._module.gameManager.saveSaveFiles == "function")
      try {
        this._module.gameManager.saveSaveFiles();
      } catch {
      }
    else if (typeof ((a = this._module) == null ? void 0 : a._cmd_savefiles) == "function")
      try {
        this._module._cmd_savefiles();
      } catch {
      }
  }
  getSramPath() {
    return this._sramPath;
  }
  // --- BIOS / System Firmware ---
  async rawSetBios(e, a) {
    var i, r, n;
    const l = e.replace(/^.*[\\/]/, "");
    this._pendingBios.set(l, a);
    const s = "/home/web_user/retroarch/userdata/system";
    if ((i = this._module) != null && i.FS) {
      if (this._ensureDirectories(this._module.FS, s), this._module.FS.writeFile(`${s}/${l}`, a), this.id === "flycast" || this.system === "dc" || /^dc_/i.test(l)) {
        const o = `${s}/dc`;
        this._ensureDirectories(this._module.FS, o), this._module.FS.writeFile(`${o}/${l}`, a);
      }
      (n = (r = this.context) == null ? void 0 : r.onLog) == null || n.call(
        r,
        `[LibretroAdapter] Injected BIOS: ${l} (${a.byteLength} bytes)`,
        "info"
      );
    }
  }
  // --- Memory Inspection (RetroAchievements / RAM) ---
  rawReadMemory(e, a) {
    if (!this._module) return null;
    try {
      if (typeof this._module._retro_get_memory_data == "function") {
        const l = this._module._retro_get_memory_data(0), s = typeof this._module._retro_get_memory_size == "function" ? this._module._retro_get_memory_size(0) : 0;
        if (l && s > 0 && e + a <= s && this._module.HEAPU8)
          return new Uint8Array(
            this._module.HEAPU8.buffer,
            l + e,
            a
          ).slice();
      }
    } catch {
    }
    return null;
  }
  rawGetMemorySize() {
    if (!this._module) return 0;
    try {
      if (typeof this._module._retro_get_memory_size == "function")
        return this._module._retro_get_memory_size(0);
    } catch {
    }
    return 0;
  }
  // --- Core Options ---
  rawGetOptions() {
    var l, s;
    if ((l = this._module) != null && l.gameManager && typeof this._module.gameManager.getCoreOptions == "function") {
      const i = this._module.gameManager.getCoreOptions();
      if (typeof i == "string")
        return this._parseCoreOptionsString(i);
    }
    let e = [];
    if ((s = this._module) != null && s.FS) {
      const i = [
        "/home/web_user/retroarch/userdata/retroarch-core-options.cfg",
        "/home/web_user/retroarch/userdata/config/retroarch-core-options.cfg"
      ];
      for (const r of i)
        try {
          if (this._module.FS.analyzePath(r).exists) {
            const n = this._module.FS.readFile(r, { encoding: "utf8" }), o = this._parseRetroArchCoreOptionsCfg(n);
            if (o.length > 0) {
              e = o;
              break;
            }
          }
        } catch {
        }
    }
    const a = Ce[this.id];
    if (a && a.length > 0) {
      const i = {};
      for (const r of e)
        r.currentValue !== void 0 && (i[r.id] = r.currentValue);
      return a.map((r) => ({
        ...r,
        type: "enum",
        currentValue: this._coreOptionsMap[r.id] ?? i[r.id] ?? r.defaultValue
      }));
    }
    return e;
  }
  rawSetOption(e, a) {
    var l, s;
    if (this._coreOptionsMap[e] = a, (l = this._module) != null && l.gameManager && typeof this._module.gameManager.setVariable == "function")
      try {
        this._module.gameManager.setVariable(e, a);
      } catch {
      }
    if ((s = this._module) != null && s.FS) {
      const i = [
        "/home/web_user/retroarch/userdata/retroarch-core-options.cfg",
        "/home/web_user/retroarch/userdata/config/retroarch-core-options.cfg"
      ];
      let r = !1;
      for (const n of i) {
        const o = n.endsWith(
          "userdata/retroarch-core-options.cfg"
        );
        try {
          if (!o && !this._module.FS.analyzePath(n).exists)
            continue;
          let u = [];
          this._module.FS.analyzePath(n).exists && (u = this._module.FS.readFile(n, {
            encoding: "utf8"
          }).split(`
`));
          let d = !1;
          const b = `${e} = "${a}"`;
          u = u.map((f) => f.trim().startsWith(`${e} `) || f.trim().startsWith(`${e}=`) ? (d = !0, b) : f), d || u.push(b), this._module.FS.writeFile(n, u.join(`
`)), r = !0;
        } catch {
        }
      }
      if (r && typeof this._module._cmd_reload_config == "function")
        try {
          this._module._cmd_reload_config();
        } catch {
        }
    }
  }
  _parseRetroArchCoreOptionsCfg(e) {
    const a = [];
    for (const l of e.split(`
`)) {
      const s = l.trim();
      if (!s || s.startsWith("#")) continue;
      const i = s.indexOf("=");
      if (i <= 0) continue;
      const r = s.slice(0, i).trim(), n = s.slice(i + 1).trim().replace(/^"|"$/g, ""), o = /* @__PURE__ */ new Set([n]);
      n === "enabled" || n === "disabled" ? (o.add("enabled"), o.add("disabled")) : n === "true" || n === "false" ? (o.add("true"), o.add("false")) : (n === "ON" || n === "OFF") && (o.add("ON"), o.add("OFF"));
      const u = Array.from(o).map((d) => ({
        value: d,
        label: d
      }));
      a.push({
        id: r,
        label: r.replace(/^[^_]+_/, "").replace(/_/g, " "),
        type: "enum",
        choices: u,
        defaultValue: n,
        currentValue: this._coreOptionsMap[r] ?? n
      });
    }
    return a;
  }
  // --- Cheats ---
  rawSetCheat(e, a, l) {
    if (this._module && typeof this._module.cheatChanged == "function")
      try {
        this._module.cheatChanged(a, l, e);
      } catch {
      }
  }
  rawResetCheats() {
    if (this._module && typeof this._module._retro_cheat_reset == "function")
      try {
        this._module._retro_cheat_reset();
      } catch {
      }
  }
  // --- Multi-Disc ---
  rawGetDiscCount() {
    return 1;
  }
  async rawChangeDisc(e) {
    var a;
    if ((a = this._module) != null && a.gameManager && typeof this._module.gameManager.loadDisc == "function")
      try {
        return this._module.gameManager.loadDisc(e), !0;
      } catch {
      }
    return !1;
  }
  // --- Input ---
  rawSendButton(e, a, l) {
    var s, i, r, n;
    if (typeof ((s = this._module) == null ? void 0 : s._retrokit_set_joypad_button) == "function") {
      this._module._retrokit_set_joypad_button(
        e,
        a,
        l ? 1 : 0
      );
      return;
    }
    (i = this._module) != null && i.gamepad && typeof this._module.gamepad.sendButton == "function" ? this._module.gamepad.sendButton(e, a, l) : (r = this._module) != null && r.gameManager && typeof this._module.gameManager.simulateInput == "function" ? this._module.gameManager.simulateInput(e, a, l ? 1 : 0) : (n = this._module) != null && n.simulateGamepadButton ? this._module.simulateGamepadButton(e, a, l) : e >= 0 && e < ie.length && this._dispatchKeyboardFallback(e, a, l);
  }
  _sendCommand(e) {
    if (!this._module) return !1;
    try {
      if (typeof this._module.EmscriptenSendCommand == "function")
        return this._module.EmscriptenSendCommand(e), !0;
      if (typeof this._module.ccall == "function")
        return this._module.ccall("EmscriptenSendCommand", null, ["string"], [e]), !0;
    } catch (a) {
      console.warn("[LibretroAdapter] _sendCommand failed for:", e, a);
    }
    return !1;
  }
  _dispatchKeyboardFallback(e, a, l) {
    var s, i;
    if (!this._isDispatchingFallback) {
      this._isDispatchingFallback = !0;
      try {
        const r = (s = ie[e]) == null ? void 0 : s[a];
        if (r) {
          const n = l ? "keydown" : "keyup", o = new KeyboardEvent(n, {
            key: r.key,
            code: r.code,
            keyCode: r.keyCode,
            which: r.keyCode,
            bubbles: !0,
            cancelable: !0
          });
          o._isRetroKitSynthetic = !0, ((i = this.context) != null && i.canvas && this.context.canvas.isConnected ? this.context.canvas : document).dispatchEvent(o);
        }
      } finally {
        this._isDispatchingFallback = !1;
      }
    }
  }
  rawSendAxis(e, a, l) {
    var s, i, r;
    if (typeof ((s = this._module) == null ? void 0 : s._retrokit_set_analog_axis) == "function") {
      const o = Math.max(-1, Math.min(1, l)), u = Math.abs(o) > 0.05 ? Math.round(o * 32767) : 0;
      a === 0 ? this._module._retrokit_set_analog_axis(e, 0, 0, u) : a === 1 ? this._module._retrokit_set_analog_axis(e, 0, 1, u) : a === 2 ? this._module._retrokit_set_analog_axis(e, 1, 0, u) : a === 3 && this._module._retrokit_set_analog_axis(e, 1, 1, u);
      return;
    }
    if ((i = this._module) != null && i.gamepad && typeof this._module.gamepad.sendAxis == "function")
      this._module.gamepad.sendAxis(e, a, l);
    else if ((r = this._module) != null && r.gameManager && typeof this._module.gameManager.simulateInput == "function") {
      const o = Math.abs(l), u = o > 0.05 ? Math.round(o * 32767) : 0;
      a === 0 ? (this._module.gameManager.simulateInput(
        e,
        16,
        l > 0.05 ? u : 0
      ), this._module.gameManager.simulateInput(
        e,
        17,
        l < -0.05 ? u : 0
      )) : a === 1 ? (this._module.gameManager.simulateInput(
        e,
        18,
        l > 0.05 ? u : 0
      ), this._module.gameManager.simulateInput(
        e,
        19,
        l < -0.05 ? u : 0
      )) : a === 2 ? (this._module.gameManager.simulateInput(
        e,
        20,
        l > 0.05 ? u : 0
      ), this._module.gameManager.simulateInput(
        e,
        21,
        l < -0.05 ? u : 0
      )) : a === 3 && (this._module.gameManager.simulateInput(
        e,
        22,
        l > 0.05 ? u : 0
      ), this._module.gameManager.simulateInput(
        e,
        23,
        l < -0.05 ? u : 0
      ));
    } else if (e >= 0 && e < this._fallbackAxisDirs.length) {
      const n = this._fallbackAxisDirs[e], o = 0.5, u = this.id === "pcsx_rearmed";
      if (a === 0) {
        const d = l < -o, b = l > o;
        d !== n.left && (n.left = d, this._dispatchKeyboardFallback(e, u ? 200 : 6, d)), b !== n.right && (n.right = b, this._dispatchKeyboardFallback(e, u ? 201 : 7, b));
      } else if (a === 1) {
        const d = l < -o, b = l > o;
        d !== n.up && (n.up = d, this._dispatchKeyboardFallback(e, u ? 202 : 4, d)), b !== n.down && (n.down = b, this._dispatchKeyboardFallback(e, u ? 203 : 5, b));
      } else if (a === 2) {
        const d = l < -o, b = l > o;
        d !== n.rLeft && (n.rLeft = d, this._dispatchKeyboardFallback(e, 204, d)), b !== n.rRight && (n.rRight = b, this._dispatchKeyboardFallback(e, 205, b));
      } else if (a === 3) {
        const d = l < -o, b = l > o;
        d !== n.rUp && (n.rUp = d, this._dispatchKeyboardFallback(e, 206, d)), b !== n.rDown && (n.rDown = b, this._dispatchKeyboardFallback(e, 207, b));
      }
    }
  }
  rawGetFps() {
    return this._fps;
  }
  rawSetSpeed(e) {
    const a = e > 1.05, l = e > 0 && e < 0.95;
    a !== this._isFastForward && (this._isFastForward = a, this._sendCommand("FAST_FORWARD")), l !== this._isSlowMotion && (this._isSlowMotion = l, this._sendCommand("SLOWMOTION"));
  }
  _extractZipFirstEntryName(e) {
    if (!e || e.byteLength < 34 || e[0] !== 80 || e[1] !== 75 || e[2] !== 3 || e[3] !== 4)
      return null;
    const a = e[26] | e[27] << 8;
    if (a <= 0 || 30 + a > e.byteLength) return null;
    try {
      return new TextDecoder().decode(e.subarray(30, 30 + a));
    } catch {
      return null;
    }
  }
  async _instantiateCoreModule() {
    var d, b, f, _, S, y, m;
    const e = ((d = this.context) == null ? void 0 : d.assetBaseUrl) || "", a = `${e.replace(/\/$/, "")}/${this.id}_libretro.js`, l = `/home/web_user/retroarch/cores/${this.id}_libretro.core`, s = "/home/web_user/retroarch/userdata/retroarch.cfg";
    (b = this.context) != null && b.canvas && !this.context.canvas.id && (this.context.canvas.id = "canvas");
    const i = !!((f = this.context) != null && f.debug), r = i ? ["-v", "-c", s, this._romPath] : ["-c", s, this._romPath], n = !!((_ = N.getCore(this.id)) != null && _.needsWebGL2), o = this.id === "ppsspp" ? await this._acquirePpssppAssets(e) : null, u = {
      canvas: (S = this.context) == null ? void 0 : S.canvas,
      webglContextAttributes: {
        preserveDrawingBuffer: !0,
        antialias: !1,
        powerPreference: "high-performance",
        majorVersion: n ? 2 : 1,
        minorVersion: 0
      },
      noInitialRun: !0,
      arguments: r,
      corePath: l,
      locateFile: (h, g) => e ? `${e.replace(/\/$/, "")}/${h}` : (g || "") + h,
      ENV: {
        LIBRARY_PATH: l
      },
      preRun: [
        (h) => {
          var g, x, P;
          if (h.ENV && (h.ENV.LIBRARY_PATH = l), h.FS) {
            this._ensureDirectories(h.FS, "/home"), this._ensureDirectories(h.FS, "/home/web_user"), this._ensureDirectories(h.FS, "/home/web_user/retroarch"), this._ensureDirectories(h.FS, "/home/web_user/retroarch/cores"), this._ensureDirectories(
              h.FS,
              "/home/web_user/retroarch/userdata"
            ), this._ensureDirectories(
              h.FS,
              "/home/web_user/retroarch/userdata/content"
            ), this._ensureDirectories(
              h.FS,
              "/home/web_user/retroarch/userdata/saves"
            ), this._ensureDirectories(
              h.FS,
              "/home/web_user/retroarch/userdata/states"
            ), this._ensureDirectories(
              h.FS,
              "/home/web_user/retroarch/userdata/system"
            );
            try {
              h.FS.writeFile(l, new Uint8Array());
            } catch {
            }
            o && this._injectPpssppAssets(h.FS, o);
            for (const [T, G] of this._pendingBios.entries())
              try {
                h.FS.writeFile(
                  `/home/web_user/retroarch/userdata/system/${T}`,
                  G
                ), (this.id === "flycast" || this.system === "dc" || /^dc_/i.test(T)) && (this._ensureDirectories(
                  h.FS,
                  "/home/web_user/retroarch/userdata/system/dc"
                ), h.FS.writeFile(
                  `/home/web_user/retroarch/userdata/system/dc/${T}`,
                  G
                )), (x = (g = this.context) == null ? void 0 : g.onLog) == null || x.call(
                  g,
                  `[LibretroAdapter] Flushed queued BIOS: ${T} (${G.byteLength} bytes)`,
                  "info"
                );
              } catch (w) {
                console.warn(
                  "[LibretroAdapter] Failed to flush queued BIOS:",
                  T,
                  w
                );
              }
            const O = [
              'video_driver = "gl"',
              'audio_driver = "rwebaudio"',
              'input_driver = "rwebinput"',
              'input_joypad_driver = "null"',
              'input_autodetect_enable = "false"',
              'video_vsync = "false"',
              'video_smooth = "false"',
              'video_font_enable = "false"',
              'config_save_on_exit = "false"',
              'video_threaded = "false"',
              'video_shared_context = "true"',
              'video_hard_sync = "false"',
              'video_frame_delay = "0"',
              'audio_latency = "64"',
              'audio_sync = "true"',
              'fastforward_ratio = "3.0"',
              'slowmotion_ratio = "3.0"',
              'savefile_directory = "/home/web_user/retroarch/userdata/saves"',
              'sort_savefiles_enable = "false"',
              'sort_savefiles_by_content_enable = "false"',
              'savefiles_in_content_dir = "false"',
              'autosave_interval = "5"',
              'savestate_directory = "/home/web_user/retroarch/userdata/states"',
              'sort_savestates_enable = "false"',
              'sort_savestates_by_content_enable = "false"',
              'savestates_in_content_dir = "false"',
              'state_slot = "0"',
              'system_directory = "/home/web_user/retroarch/userdata/system"',
              'content_directory = "/home/web_user/retroarch/userdata/content"',
              'rgui_browser_directory = "/home/web_user/retroarch/userdata/content"',
              ...Ge(),
              ...this.id === "pcsx_rearmed" || this.id === "mednafen_psx_hw" ? [
                'input_libretro_device_p1 = "517"',
                'input_libretro_device_p2 = "517"',
                'input_libretro_device_p3 = "517"',
                'input_libretro_device_p4 = "517"'
              ] : [],
              'network_cmd_enable = "true"',
              'stdin_cmd_enable = "false"',
              'bundle_assets_extract_enable = "false"',
              ""
            ].join(`
`), k = (P = this.context) == null ? void 0 : P.retroAchievements;
            let R = O;
            k && k.username && (R += [
              'cheevos_enable = "true"',
              `cheevos_username = "${k.username}"`,
              `cheevos_token = "${k.token || ""}"`,
              `cheevos_password = "${k.token || ""}"`,
              `cheevos_hardcore_mode_enable = "${k.hardcore ? "true" : "false"}"`,
              'cheevos_badges_enable = "true"',
              'cheevos_visibility_summary = "true"',
              'cheevos_visibility_unlock = "true"',
              'cheevos_visibility_mastery = "true"',
              ""
            ].join(`
`));
            try {
              h.FS.writeFile(s, R);
            } catch {
            }
            const V = {
              ...this.id === "flycast" ? {
                reicast_boot_to_bios: "disabled",
                reicast_hle_bios: this._pendingBios.has("dc_boot.bin") ? "disabled" : "enabled",
                reicast_threaded_rendering: "disabled",
                reicast_synchronous_rendering: "disabled",
                reicast_internal_resolution: "640x480",
                reicast_mipmapping: "disabled",
                reicast_anisotropic_filtering: "1",
                reicast_texupscale: "disabled",
                reicast_enable_rttb: "disabled",
                reicast_enable_purupuru: "disabled",
                reicast_alpha_sorting: "per-strip (fast, least accurate)",
                reicast_delay_frame_swapping: "disabled",
                reicast_frame_skipping: "enabled",
                reicast_framerate: "normal"
              } : {},
              ...this._coreOptionsMap
            }, I = Object.entries(V);
            if (I.length > 0) {
              const T = `${I.map(([G, w]) => `${G} = "${w}"`).join(`
`)}
`;
              for (const G of [
                "/home/web_user/retroarch/userdata/retroarch-core-options.cfg",
                "/home/web_user/retroarch/userdata/config/retroarch-core-options.cfg"
              ])
                try {
                  h.FS.writeFile(G, T);
                } catch {
                }
            }
            if (this._romData)
              try {
                h.FS.writeFile(this._romPath, this._romData);
              } catch (T) {
                console.error(
                  "[LibretroAdapter] Error writing ROM to virtual FS:",
                  T
                );
              }
            for (const T of this._additionalFiles)
              try {
                const w = `/home/web_user/retroarch/userdata/content/${T.name.replace(/^\/+/, "")}`, W = w.substring(
                  0,
                  w.lastIndexOf("/")
                );
                this._ensureDirectories(h.FS, W), h.FS.writeFile(w, T.data);
              } catch (G) {
                console.warn(
                  "[LibretroAdapter] Error writing companion file:",
                  T.name,
                  G
                );
              }
          }
        }
      ],
      stdin: () => null,
      print: (h) => {
        var g, x;
        i && console.log(`[${this.id}]`, h), (x = (g = this.context) == null ? void 0 : g.onLog) == null || x.call(g, h, "info");
      },
      printErr: (h) => {
        var g, x;
        i && console.error(`[${this.id} Err]`, h), (x = (g = this.context) == null ? void 0 : g.onLog) == null || x.call(g, h, "error");
      }
    };
    try {
      const h = await import(
        /* @vite-ignore */
        a
      ), g = h.default || h[this.id] || h;
      if (typeof g != "function")
        throw new Error(
          `Core script at "${a}" did not provide a callable factory function.`
        );
      this._module = await g(u);
    } catch (h) {
      if (a.startsWith("http") && !a.includes("/libretro-cores/")) {
        const x = `/libretro-cores/${this.id}_libretro.js`;
        try {
          const P = await import(
            /* @vite-ignore */
            x
          ), O = P.default || P[this.id] || P;
          if (typeof O == "function") {
            u.locateFile = (k) => `/libretro-cores/${k}`, this._module = await O(u);
            return;
          }
        } catch (P) {
          console.error(
            "[LibretroAdapter] Proxy fallback failed:",
            P
          );
        }
      }
      const g = `Failed to load WASM core from "${a}": ${(h == null ? void 0 : h.message) || h}`;
      throw console.error("[LibretroAdapter]", g, h), (m = (y = this.context) == null ? void 0 : y.onLog) == null || m.call(y, g, "error"), new Error(g);
    }
  }
  async _acquirePpssppAssets(e) {
    var i, r, n, o, u;
    if (te)
      return te;
    const a = [
      e ? `${e.replace(/\/$/, "")}/ppsspp-assets.zip` : "",
      "/emulatorjs-cores/stable/data/cores/ppsspp-assets.zip",
      "https://cdn.emulatorjs.org/stable/data/cores/ppsspp-assets.zip"
    ].filter(Boolean);
    (r = (i = this.context) == null ? void 0 : i.onLog) == null || r.call(
      i,
      "[LibretroAdapter] Downloading PPSSPP asset package...",
      "info"
    );
    let l = null;
    for (const d of a)
      try {
        const b = await fetch(d, { headers: (n = this.context) == null ? void 0 : n.fetchHeaders });
        if (b.ok) {
          l = new Uint8Array(await b.arrayBuffer());
          break;
        }
      } catch {
      }
    if (!l)
      throw new Error(
        "[LibretroAdapter] Failed to download PPSSPP assets from any candidate URL."
      );
    (u = (o = this.context) == null ? void 0 : o.onLog) == null || u.call(
      o,
      "[LibretroAdapter] Unpacking PPSSPP system assets (ZIP)...",
      "info"
    );
    const s = await Y.decompress(l, "zip");
    return te = s, s;
  }
  _injectPpssppAssets(e, a) {
    this._ensureDirectories(e, "/PPSSPP"), this._ensureDirectories(
      e,
      "/home/web_user/retroarch/userdata/system/PPSSPP"
    );
    for (const [l, s] of Object.entries(a)) {
      const i = l.replace(/\\/g, "/").replace(/^\.?\/?ppsspp\//i, "");
      if (!i) continue;
      if (i.endsWith("/") || l.endsWith("/")) {
        const o = i.replace(/\/$/, "");
        o && (this._ensureDirectories(e, `/PPSSPP/${o}`), this._ensureDirectories(
          e,
          `/home/web_user/retroarch/userdata/system/PPSSPP/${o}`
        ));
        continue;
      }
      const r = `/PPSSPP/${i}`, n = `/home/web_user/retroarch/userdata/system/PPSSPP/${i}`;
      this._ensureDirectories(
        e,
        r.substring(0, r.lastIndexOf("/"))
      ), this._ensureDirectories(
        e,
        n.substring(0, n.lastIndexOf("/"))
      );
      try {
        e.writeFile(r, s), e.writeFile(n, s);
      } catch {
      }
    }
  }
  _findStateFiles(e) {
    const a = [], l = /* @__PURE__ */ new Set(), s = (i) => {
      if (!l.has(i)) {
        l.add(i);
        try {
          if (!e.analyzePath(i).exists) return;
          const r = e.readdir(i).filter((n) => n !== "." && n !== "..");
          for (const n of r) {
            const o = i === "/" ? `/${n}` : `${i}/${n}`;
            try {
              const u = e.stat(o);
              if (e.isDir ? e.isDir(u.mode) : (u.mode & 16384) !== 0)
                o !== "/dev" && o !== "/proc" && s(o);
              else if (n.includes(".state") || n.endsWith(".state")) {
                const b = e.readFile(o);
                b && b.length > 0 && a.push({ path: o, data: new Uint8Array(b) });
              }
            } catch {
            }
          }
        } catch {
        }
      }
    };
    return s("/home/web_user/retroarch"), a;
  }
  _ensureDirectories(e, a) {
    const l = a.split("/").filter(Boolean);
    let s = "";
    for (const i of l) {
      s += `/${i}`;
      try {
        e.analyzePath(s).exists || e.mkdir(s);
      } catch {
      }
    }
  }
  _parseCoreOptionsString(e) {
    var s, i;
    const a = [], l = e.split(`
`);
    for (const r of l) {
      if (!r.trim()) continue;
      const n = r.split(/;\s*/);
      if (n.length < 2) continue;
      const [o, u] = n[0].split("|"), d = n[1].split("|").map((b) => ({ value: b.trim(), label: b.trim() }));
      o && a.push({
        id: o.trim(),
        label: o.trim().replace(/^[^_]+_/, "").replace(/_/g, " "),
        type: "enum",
        choices: d,
        defaultValue: ((s = d[0]) == null ? void 0 : s.value) || "",
        currentValue: (u == null ? void 0 : u.trim()) || ((i = d[0]) == null ? void 0 : i.value) || ""
      });
    }
    return a;
  }
}
const Ae = `love.js = {}
local cache = {}
function love.js.eval(cmd)
  love.system = love.system or require('love.system')
  love.system.openURL('javascript:'..cmd)
  for i = 1, 2^32 do
    local line = io.read()
    if not line then
      break
    end
    cache[i] = line
  end
  local output = table.concat(cache, '\\n')
  for i = #cache, 1, -1 do
    cache[i] = nil
  end
  return output
end

local lfs = love.filesystem
local _lfs_getInfo = lfs.getInfo
local _lfs_read = lfs.read
function lfs.read(fn, ...)
  if not _lfs_getInfo(fn, 'file') then
    return nil, 'File does not exist: '..fn
  end
  return _lfs_read(fn, ...)
end

local _lfs_newFile = lfs.newFileData
function lfs.newFileData(fn, arg, ...)
  if not arg and not _lfs_getInfo(fn, 'file') then
    return nil, 'File does not exist: '..fn
  end
  return _lfs_newFile(fn, arg, ...)
end

local reg = debug.getregistry()
if reg then
  local _File_open = reg.File.open
  reg.File.open = function(file, ...)
    local fn = file:getFilename()
    if not _lfs_getInfo(fn) then
      return nil, 'File does not exist: '..fn
    end
    return _File_open(file, ...)
  end
end

function love.js.getWebOS()
  return 'Unknown'
end
`, De = `if love.event then
  local _love_event_push = love.event.push
  function love.event.push(event, action, ...)
    if event == 'quit' and action == 'reload' then
      love.js.eval('window.location.reload();')
      return
    end
    return _love_event_push(event, action, ...)
  end
end

if love.audio then
  local playing = {}
  local _love_audio_play = love.audio.play
  function love.audio.play(...)
    for i = 1, select("#", ...) do
      local source = select(i, ...)
      if source ~= nil then
        playing[source] = true
      end
    end
    return _love_audio_play(...)
  end

  local _love_audio_stop = love.audio.stop
  function love.audio.stop(source, ...)
    if source then
      return _love_audio_stop(source, ...)
    end
    for s in pairs(playing) do
      s:stop()
      playing[s] = nil
    end
  end

  local reg = debug.getregistry()
  if reg then
    local _Source_play = reg.Source.play
    reg.Source.play = function(source, ...)
      local res = _Source_play(source, ...)
      if res then
        playing[source] = true
      end
      return res
    end
  end
end

function love.system.getClipboardText()
  return love.js.eval('window.Module.Browser.getClipboard();');
end

function love.system.setClipboardText(text)
  return love.js.eval('window.Module.Browser.setClipboard();')
end

if love.keyboard then
  local textinput = false
  local _love_keyboard_setTextInput = love.keyboard.setTextInput
  function love.keyboard.setTextInput(enabled)
    local on = not not enabled
    local cmd = string.format('window.Module.Browser.setInput(%s);', tostring(on))
    love.js.eval(cmd)
    textinput = on
    return _love_keyboard_setTextInput(enabled)
  end

  local _love_keyboard_hasTextInput = love.keyboard.hasTextInput
  function love.keyboard.hasTextInput()
    if textinput == true then
      return true
    end
    return _love_keyboard_hasTextInput()
  end

  local _love_event_pump = love.event.pump
  function love.event.pump(...)
    local res = love.js.eval('window.Module.Browser.getInput();');
    if res and res ~= '' then
      love.event.push('textinput', res)
    end
    _love_event_pump(...)
  end
end
`, ee = class ee extends $ {
  constructor() {
    super(...arguments);
    c(this, "id", "love");
    c(this, "name", "LÖVE (love.js)");
    c(this, "system", "love");
    c(this, "capabilities", {
      saveStates: !1,
      sram: !0,
      cheats: !1,
      coreOptions: !0,
      multiDisc: !1,
      shaders: !1,
      rewind: !1,
      variableSpeed: !0,
      maxPlayers: 4,
      pointer: !0
    });
    c(this, "_module", null);
    c(this, "_gameData", null);
    c(this, "_fileName", "game.love");
    c(this, "_fps", 60);
    c(this, "_scriptElement", null);
    c(this, "_isReady", !1);
  }
  get isReady() {
    return this._isReady;
  }
  async loadGame(e, a) {
    var l;
    if (typeof e == "string") {
      const s = await fetch(e, { headers: (l = this.context) == null ? void 0 : l.fetchHeaders });
      if (!s.ok)
        throw new Error(`[LoveAdapter] Failed to fetch .love from: ${e}`);
      this._gameData = new Uint8Array(await s.arrayBuffer());
    } else e instanceof Blob ? this._gameData = new Uint8Array(await e.arrayBuffer()) : e instanceof Uint8Array ? this._gameData = e : this._gameData = new Uint8Array(e);
    this._fileName = (a == null ? void 0 : a.fileName) || "game.love", !this._fileName.toLowerCase().endsWith(".love") && !this._fileName.toLowerCase().endsWith(".zip") && (this._fileName += ".love"), await this._instantiateLove(), this.start();
  }
  start() {
    super.start(), this.resume();
  }
  pause() {
    var e, a, l;
    if (super.pause(), (l = (a = (e = this._module) == null ? void 0 : e.Browser) == null ? void 0 : a.mainLoop) != null && l.pause)
      try {
        this._module.Browser.mainLoop.pause();
      } catch {
      }
  }
  resume() {
    var e, a, l;
    if (super.resume(), (l = (a = (e = this._module) == null ? void 0 : e.Browser) == null ? void 0 : a.mainLoop) != null && l.resume)
      try {
        this._module.Browser.mainLoop.resume();
      } catch {
      }
  }
  async stop() {
    this.pause(), await super.stop();
  }
  async restart() {
    this._gameData && (await this.destroy(), await this.loadGame(this._gameData, { fileName: this._fileName }));
  }
  async destroy() {
    var e;
    if (this.pause(), this._module) {
      if (typeof this._module.exit == "function")
        try {
          this._module.exit(0);
        } catch {
        }
      this._module = null;
    }
    if ((e = this._scriptElement) != null && e.parentNode && (this._scriptElement.parentNode.removeChild(this._scriptElement), this._scriptElement = null), typeof window < "u")
      try {
        delete window.Love, delete window.Module;
      } catch {
        window.Love = void 0, window.Module = void 0;
      }
    this._gameData = null, this._isReady = !1, await super.destroy();
  }
  rawSendButton(e, a, l) {
    var u;
    const s = ee.RETROPAD_TO_KEY[a];
    if (!s) return;
    const i = l ? "keydown" : "keyup", r = {
      key: s.key,
      code: s.code,
      bubbles: !0,
      cancelable: !0
    }, o = ((u = this.context) == null ? void 0 : u.canvas) || (typeof window < "u" ? window : null);
    if (o)
      try {
        const d = new KeyboardEvent(i, r);
        d._isRetroKitSynthetic = !0, o.dispatchEvent(d);
      } catch {
      }
  }
  rawSendAxis(e, a, l) {
    a === 0 ? l > 0.5 ? (this.rawSendButton(e, 7, !0), this.rawSendButton(e, 6, !1)) : l < -0.5 ? (this.rawSendButton(e, 6, !0), this.rawSendButton(e, 7, !1)) : (this.rawSendButton(e, 6, !1), this.rawSendButton(e, 7, !1)) : a === 1 && (l > 0.5 ? (this.rawSendButton(e, 5, !0), this.rawSendButton(e, 4, !1)) : l < -0.5 ? (this.rawSendButton(e, 4, !0), this.rawSendButton(e, 5, !1)) : (this.rawSendButton(e, 4, !1), this.rawSendButton(e, 5, !1)));
  }
  rawGetFps() {
    return this._fps;
  }
  async rawGetSram() {
    var n;
    const e = typeof window < "u" ? window : null;
    if (!((n = e == null ? void 0 : e.Module) != null && n.FS)) return null;
    const a = e.Module.FS, l = {}, s = "/home/web_user/.local/share/love", i = (o) => {
      try {
        if (!a.analyzePath(o).exists) return;
        const u = a.readdir(o);
        for (const d of u) {
          if (d === "." || d === "..") continue;
          const b = `${o}/${d}`;
          try {
            const f = a.stat(b);
            a.isDir(f.mode) ? i(b) : l[b] = new Uint8Array(a.readFile(b));
          } catch {
          }
        }
      } catch {
      }
    };
    i(s);
    const r = Object.keys(l);
    return r.length === 0 ? null : r.length === 1 ? l[r[0]] : l;
  }
  async rawSetSram(e) {
    var s;
    const a = typeof window < "u" ? window : null;
    if (!((s = a == null ? void 0 : a.Module) != null && s.FS)) return !1;
    const l = a.Module.FS;
    if (e instanceof Uint8Array) {
      const i = this._fileName.replace(/\.(love|zip)$/i, ""), r = `/home/web_user/.local/share/love/${i}/save.dat`;
      try {
        return this._ensureDirectoryExists(
          l,
          `/home/web_user/.local/share/love/${i}`
        ), l.writeFile(r, e), await this.rawFlushSram(), !0;
      } catch (n) {
        return console.error("[LoveAdapter] Failed writing raw SRAM:", n), !1;
      }
    }
    for (const [i, r] of Object.entries(e))
      try {
        const n = i.lastIndexOf("/");
        n > 0 && this._ensureDirectoryExists(l, i.slice(0, n)), l.writeFile(i, r);
      } catch (n) {
        console.error(`[LoveAdapter] Failed writing file ${i}:`, n);
      }
    return await this.rawFlushSram(), !0;
  }
  async rawFlushSram() {
    var l;
    const e = typeof window < "u" ? window : null, a = (l = e == null ? void 0 : e.Module) == null ? void 0 : l.FS;
    !a || typeof a.syncfs != "function" || await new Promise((s) => {
      try {
        a.syncfs(!1, () => s());
      } catch {
        s();
      }
    });
  }
  rawGetOptions() {
    return [];
  }
  _ensureDirectoryExists(e, a) {
    const l = a.split("/").filter(Boolean);
    let s = "";
    for (const i of l) {
      s += `/${i}`;
      try {
        e.analyzePath(s).exists || e.mkdir(s);
      } catch {
      }
    }
  }
  async _instantiateLove() {
    var x, P, O, k, R, V, I, T, G;
    const e = (x = this.context) == null ? void 0 : x.canvas;
    if (!e)
      throw new Error("[LoveAdapter] Target canvas is required");
    e.id || (e.id = "canvas"), (O = (P = this.context) == null ? void 0 : P.onLog) == null || O.call(
      P,
      "[LoveAdapter] Fetching love.js and love.wasm...",
      "info"
    );
    const a = ((R = (k = this.context) == null ? void 0 : k.assetPaths) == null ? void 0 : R.love) || ((V = this.context) == null ? void 0 : V.assetBaseUrl), l = a && !a.includes("libretro") && a !== "/cores" ? a.replace(/\/$/, "") : "/love-cores", s = `${l}/love.js`, i = "https://cdn.jsdelivr.net/gh/2dengine/love.js@main/11.5/love.js", r = `${l}/love.wasm`, n = "https://cdn.jsdelivr.net/gh/2dengine/love.js@main/11.5/love.wasm";
    let o = null;
    try {
      const w = await fetch(r);
      w.ok && (o = await w.arrayBuffer());
    } catch {
    }
    if (!o) {
      const w = await fetch(n);
      if (!w.ok) throw new Error("[LoveAdapter] Failed to fetch love.wasm");
      o = await w.arrayBuffer();
    }
    const u = !!((I = this.context) != null && I.debug), d = this._gameData || new Uint8Array(), b = this._fileName, f = new TextEncoder(), _ = f.encode(Ae), S = f.encode(De), y = typeof navigator < "u" && navigator.deviceMemory ? navigator.deviceMemory * 1e9 : 1e9, m = Math.min(4 * d.length + 2e7, y), h = {
      canvas: e,
      arguments: [b],
      args: [b],
      cache: {
        [b]: d,
        "lua/normalize1.lua": _,
        "lua/normalize2.lua": S,
        "11.5/love.wasm": o
      },
      INITIAL_MEMORY: m,
      print: (w) => {
        var W, B;
        u && console.log("[love.js]", w), (B = (W = this.context) == null ? void 0 : W.onLog) == null || B.call(W, w, "info");
      },
      printErr: (w) => {
        var W, B;
        u && console.error("[love.js Err]", w), (B = (W = this.context) == null ? void 0 : W.onLog) == null || B.call(W, w, "error");
      },
      prerun: () => {
        try {
          h.FS && (h.FS.mkdirTree("/usr/local/share/lua/5.1"), h.FS.createDataFile(
            "/",
            b,
            d,
            !0,
            !0,
            !0
          ), h.FS.createDataFile(
            "/usr/local/share/lua/5.1",
            "normalize1.lua",
            _,
            !0,
            !0,
            !0
          ), h.FS.createDataFile(
            "/usr/local/share/lua/5.1",
            "normalize2.lua",
            S,
            !0,
            !0,
            !0
          ));
        } catch (w) {
          console.warn("[LoveAdapter] Error mounting files in FS:", w);
        }
      },
      postrun: () => {
        this._isReady = !0, e.focus();
      }
    };
    if (typeof window < "u") {
      const w = window;
      w.Module = h, w._origOpen || (w._origOpen = w.open.bind(w), w.open = (W) => {
        if (typeof W == "string") {
          const B = W.trim().toLowerCase();
          if (B.startsWith("javascript:")) {
            const A = W.trim().substring(11);
            try {
              w._output = window.eval(A);
            } catch (U) {
              console.warn("[LoveAdapter] eval error in openURL:", U);
            }
            return null;
          }
          if (B.startsWith("data:") || B.startsWith("vbscript:"))
            return null;
        }
        return w._origOpen(W);
      }), w._output = null, w.prompt = () => {
        const W = w._output;
        return w._output = null, W;
      };
    }
    if (typeof window.Love != "function")
      try {
        await this._loadScript(s);
      } catch {
        await this._loadScript(i);
      }
    const g = window.Love;
    if (typeof g != "function")
      throw new Error("[LoveAdapter] love.js did not export window.Love");
    this._module = await g(h), (G = (T = this.context) == null ? void 0 : T.onLog) == null || G.call(
      T,
      "[LoveAdapter] LÖVE runtime initialized successfully",
      "info"
    );
  }
  _loadScript(e) {
    return new Promise((a, l) => {
      const s = document.createElement("script");
      s.src = e, s.async = !0, s.onload = () => a(), s.onerror = (i) => l(new Error(`[LoveAdapter] Failed to load script ${e}: ${i}`)), this._scriptElement = s, document.body.appendChild(s);
    });
  }
};
c(ee, "RETROPAD_TO_KEY", {
  0: { key: "x", code: "KeyX", keyCode: 88 },
  // RETROPAD_B
  1: { key: "s", code: "KeyS", keyCode: 83 },
  // RETROPAD_Y
  2: { key: " ", code: "Space", keyCode: 32 },
  // RETROPAD_SELECT
  3: { key: "Enter", code: "Enter", keyCode: 13 },
  // RETROPAD_START
  4: { key: "ArrowUp", code: "ArrowUp", keyCode: 38 },
  // RETROPAD_UP
  5: { key: "ArrowDown", code: "ArrowDown", keyCode: 40 },
  // RETROPAD_DOWN
  6: { key: "ArrowLeft", code: "ArrowLeft", keyCode: 37 },
  // RETROPAD_LEFT
  7: { key: "ArrowRight", code: "ArrowRight", keyCode: 39 },
  // RETROPAD_RIGHT
  8: { key: "z", code: "KeyZ", keyCode: 90 },
  // RETROPAD_A
  9: { key: "a", code: "KeyA", keyCode: 65 }
  // RETROPAD_X
});
let re = ee;
const C = class C extends $ {
  constructor() {
    super(...arguments);
    c(this, "id", "pico8");
    c(this, "name", "PICO-8 (Official Lexaloffle)");
    c(this, "system", "pico8");
    c(this, "capabilities", {
      saveStates: !1,
      sram: !0,
      cheats: !1,
      coreOptions: !0,
      multiDisc: !1,
      shaders: !1,
      rewind: !1,
      variableSpeed: !1,
      maxPlayers: 8,
      pointer: !0
    });
    c(this, "_scriptElement", null);
    c(this, "_textareaElement", null);
    c(this, "_createdBlobUrls", []);
    c(this, "_currentCartName", "cart.p8.png");
    c(this, "_lastFrameNumber", 0);
    c(this, "_lastFpsCalcTime", 0);
    c(this, "_currentFps", 0);
    c(this, "_isReady", !1);
  }
  get isReady() {
    return this._isReady;
  }
  async init(e) {
    await super.init(e), this._ensureDOMTextarea(), this._ensureGlobalState();
  }
  async loadGame(e, a) {
    const l = (a == null ? void 0 : a.fileName) || "cart.p8.png";
    this._currentCartName = l;
    const s = l.toLowerCase().endsWith(".png") || e instanceof Uint8Array && this._isPngSignature(e), i = await this._getRomBytes(e), r = i.buffer.slice(
      i.byteOffset,
      i.byteOffset + i.byteLength
    );
    let n;
    if (typeof e == "string" && (e.startsWith("/") || e.startsWith("http://") || e.startsWith("https://")))
      n = e;
    else {
      const o = s ? "image/png" : "text/plain;charset=utf-8", u = new Blob([r], { type: o });
      n = URL.createObjectURL(u), this._createdBlobUrls.push(n);
    }
    await this._bootPico8(n, l, r), this.start();
  }
  start() {
    var a;
    super.start();
    const e = this._getGlobalWindow();
    if ((a = e.Module) != null && a.pico8SetPaused)
      try {
        e.Module.pico8SetPaused(!1);
      } catch {
      }
    else e.codo_command === 0 && (e.codo_command = 5, e.codo_command_p = 0);
  }
  pause() {
    var a;
    super.pause();
    const e = this._getGlobalWindow();
    if ((a = e.Module) != null && a.pico8SetPaused)
      try {
        e.Module.pico8SetPaused(!0);
      } catch {
      }
    else e.codo_command === 0 && (e.codo_command = 5, e.codo_command_p = 1);
  }
  resume() {
    var a;
    super.resume();
    const e = this._getGlobalWindow();
    if ((a = e.Module) != null && a.pico8SetPaused)
      try {
        e.Module.pico8SetPaused(!1);
      } catch {
      }
    else e.codo_command === 0 && (e.codo_command = 5, e.codo_command_p = 0);
  }
  async stop() {
    this.pause(), await super.stop();
  }
  async restart() {
    var a;
    const e = this._getGlobalWindow();
    if ((a = e.Module) != null && a.pico8Reset)
      try {
        e.Module.pico8Reset();
      } catch {
      }
    else
      e.codo_command = 1;
  }
  async destroy() {
    await this.stop(), this._scriptElement && this._scriptElement.parentNode && (this._scriptElement.parentNode.removeChild(this._scriptElement), this._scriptElement = null), this._textareaElement && this._textareaElement.parentNode && (this._textareaElement.parentNode.removeChild(this._textareaElement), this._textareaElement = null);
    for (const a of this._createdBlobUrls)
      try {
        URL.revokeObjectURL(a);
      } catch {
      }
    this._createdBlobUrls = [];
    const e = this._getGlobalWindow();
    delete e.Module, delete e._cartdat, delete e._cartname, delete e._cdpos, e.pico8_buttons = [0, 0, 0, 0, 0, 0, 0, 0], e.pico8_state = {}, e.codo_command = 0, this._isReady = !1, await super.destroy();
  }
  rawSendButton(e, a, l) {
    if (e < 0 || e >= 8) return;
    const s = C.RETROPAD_TO_PICO8[a];
    if (!s) return;
    this._ensureGlobalState();
    const i = this._getGlobalWindow();
    l ? i.pico8_buttons[e] |= s : i.pico8_buttons[e] &= ~s;
  }
  rawSendAxis(e, a, l) {
    a === 0 ? l > 0.5 ? (this.rawSendButton(e, 7, !0), this.rawSendButton(e, 6, !1)) : l < -0.5 ? (this.rawSendButton(e, 6, !0), this.rawSendButton(e, 7, !1)) : (this.rawSendButton(e, 6, !1), this.rawSendButton(e, 7, !1)) : a === 1 && (l > 0.5 ? (this.rawSendButton(e, 5, !0), this.rawSendButton(e, 4, !1)) : l < -0.5 ? (this.rawSendButton(e, 4, !0), this.rawSendButton(e, 5, !1)) : (this.rawSendButton(e, 4, !1), this.rawSendButton(e, 5, !1)));
  }
  rawGetFps() {
    var i;
    const a = ((i = this._getGlobalWindow().pico8_state) == null ? void 0 : i.frame_number) || 0, l = performance.now(), s = l - this._lastFpsCalcTime;
    if (s >= 1e3) {
      const r = a - this._lastFrameNumber;
      this._currentFps = r * 1e3 / s, this._lastFrameNumber = a, this._lastFpsCalcTime = l;
    }
    return Math.max(0, Math.round(this._currentFps));
  }
  async rawGetSram() {
    var r;
    const e = this._getGlobalWindow();
    if (!((r = e.Module) != null && r.FS)) return null;
    const a = e.Module.FS, l = {}, s = ["/user_data/cdata", "/user_data/cstore"];
    for (const n of s)
      try {
        if (a.analyzePath(n).exists) {
          const o = a.readdir(n);
          for (const u of o) {
            if (u === "." || u === "..") continue;
            const d = `${n}/${u}`;
            try {
              const b = a.readFile(d);
              l[d] = new Uint8Array(b);
            } catch {
            }
          }
        }
      } catch {
      }
    const i = Object.keys(l);
    return i.length === 0 ? new Uint8Array(256) : i.length === 1 ? l[i[0]] : l;
  }
  async rawSetSram(e) {
    var s;
    const a = this._getGlobalWindow();
    if (!((s = a.Module) != null && s.FS)) return !1;
    const l = a.Module.FS;
    if (e instanceof Uint8Array) {
      let i = null;
      try {
        if (l.analyzePath("/user_data/cdata").exists) {
          const r = l.readdir("/user_data/cdata");
          for (const n of r)
            if (n.endsWith(".pdat")) {
              i = `/user_data/cdata/${n}`;
              break;
            }
        }
      } catch {
      }
      i || (i = `/user_data/cdata/${this._currentCartName.replace(/\.(p8\.png|p8|png)$/i, "").split("/").pop() || "cart"}.pdat`);
      try {
        return this._ensureDirectoryExists(l, "/user_data/cdata"), l.writeFile(i, e), await this.rawFlushSram(), !0;
      } catch (r) {
        return console.error("[Pico8Adapter] Failed writing SRAM buffer:", r), !1;
      }
    }
    for (const [i, r] of Object.entries(e))
      try {
        const n = i.lastIndexOf("/");
        if (n > 0) {
          const o = i.slice(0, n);
          this._ensureDirectoryExists(l, o);
        }
        l.writeFile(i, r);
      } catch (n) {
        console.error(
          `[Pico8Adapter] Failed writing SRAM file ${i}:`,
          n
        );
      }
    return await this.rawFlushSram(), !0;
  }
  async rawFlushSram() {
    var l;
    const a = (l = this._getGlobalWindow().Module) == null ? void 0 : l.FS;
    !a || typeof a.syncfs != "function" || await new Promise((s) => {
      try {
        a.syncfs(!1, (i) => {
          i && console.warn("[Pico8Adapter] FS.syncfs failed:", i), s();
        });
      } catch (i) {
        console.warn("[Pico8Adapter] FS.syncfs exception:", i), s();
      }
    });
  }
  getSramPath() {
    return `/user_data/cdata/${this._currentCartName.replace(/\.(p8\.png|p8|png)$/i, "").split("/").pop() || "cart"}.pdat`;
  }
  rawGetOptions() {
    return [];
  }
  _getGlobalWindow() {
    return typeof window < "u" ? window : globalThis;
  }
  _ensureDOMTextarea() {
    if (typeof document > "u") return;
    let e = document.getElementById(
      "codo_textarea"
    );
    e || (e = document.createElement("textarea"), e.id = "codo_textarea", e.className = "emscripten", e.style.cssText = "display:none;position:absolute;left:-9999px;height:0;overflow:hidden;", document.body.appendChild(e), this._textareaElement = e);
  }
  _ensureGlobalState() {
    var a;
    const e = this._getGlobalWindow();
    (!e.pico8_buttons || !Array.isArray(e.pico8_buttons)) && (e.pico8_buttons = [0, 0, 0, 0, 0, 0, 0, 0]), e.pico8_state || (e.pico8_state = {}), e.pico8_gamepads || (e.pico8_gamepads = { count: 0 }), e.pico8_gpio || (e.pico8_gpio = new Array(128)), (a = this.context) != null && a.audioContext && !e.pico8_audio_context && (e.pico8_audio_context = this.context.audioContext), typeof document < "u" && (e.codo_textarea = document.getElementById("codo_textarea") || this._textareaElement);
  }
  _ensureDirectoryExists(e, a) {
    const l = a.split("/").filter(Boolean);
    let s = "";
    for (const i of l) {
      s += `/${i}`;
      try {
        e.analyzePath(s).exists || e.mkdir(s);
      } catch {
      }
    }
  }
  _isPngSignature(e) {
    return e.length >= 8 && e[0] === 137 && e[1] === 80 && e[2] === 78 && e[3] === 71 && e[4] === 13 && e[5] === 10 && e[6] === 26 && e[7] === 10;
  }
  async _getRomBytes(e) {
    var a;
    if (typeof e == "string") {
      if (e.startsWith("data:")) {
        const s = e.indexOf(","), i = s >= 0 ? e.slice(s + 1) : e, r = atob(i), n = new Uint8Array(r.length);
        for (let o = 0; o < r.length; o++)
          n[o] = r.charCodeAt(o);
        return n;
      }
      if (e.includes("pico-8 cartridge") || e.includes("__lua__"))
        return new TextEncoder().encode(e);
      const l = await fetch(e, { headers: (a = this.context) == null ? void 0 : a.fetchHeaders });
      if (!l.ok)
        throw new Error(`[Pico8Adapter] Failed to fetch cartridge from ${e}`);
      return new Uint8Array(await l.arrayBuffer());
    }
    return e instanceof Blob ? new Uint8Array(await e.arrayBuffer()) : e instanceof Uint8Array ? e : new Uint8Array(e);
  }
  async _bootPico8(e, a, l) {
    var b, f, _, S, y;
    const s = (b = this.context) == null ? void 0 : b.canvas;
    s && (s.style.imageRendering = "pixelated", s.width = 128, s.height = 128), this._scriptElement && this._scriptElement.parentNode && (this._scriptElement.parentNode.removeChild(this._scriptElement), this._scriptElement = null), this._ensureDOMTextarea(), this._ensureGlobalState();
    const i = this._getGlobalWindow();
    delete i._cartdat, delete i._cartname, delete i._cdpos;
    const r = !!((f = this.context) != null && f.debug), n = {
      canvas: s,
      arguments: [e],
      readAsync: (m, h, g) => {
        if (m === e || m === a || m.endsWith(a) || m.includes(a)) {
          h(l);
          return;
        }
        fetch(m).then((x) => {
          if (!x.ok) throw new Error(`HTTP ${x.status}`);
          return x.arrayBuffer();
        }).then(h).catch((x) => {
          g && g(x);
        });
      },
      print: (m) => {
        var h, g;
        r && console.log("[PICO-8]", m), (g = (h = this.context) == null ? void 0 : h.onLog) == null || g.call(h, m, "info");
      },
      printErr: (m) => {
        var h, g;
        r && console.error("[PICO-8 Err]", m), (g = (h = this.context) == null ? void 0 : h.onLog) == null || g.call(h, m, "error");
      },
      onRuntimeInitialized: () => {
        this._isReady = !0;
      }
    };
    i.Module = n;
    const o = ((S = (_ = this.context) == null ? void 0 : _.assetPaths) == null ? void 0 : S.pico8) || ((y = this.context) == null ? void 0 : y.assetBaseUrl), u = o && !o.includes("libretro") && o !== "/cores" ? o : "/pico8", d = u.endsWith(".js") ? u : `${u.replace(/\/$/, "")}/pico8.js`;
    return new Promise((m, h) => {
      const g = document.createElement("script");
      g.src = d, g.async = !0, this._scriptElement = g;
      const x = setTimeout(() => {
        m();
      }, 4e3);
      n.onRuntimeInitialized = () => {
        clearTimeout(x), this._isReady = !0, m();
      }, g.onerror = (P) => {
        clearTimeout(x), h(
          new Error(`[Pico8Adapter] Failed to load PICO-8 runtime: ${P}`)
        );
      }, document.body.appendChild(g);
    });
  }
};
c(C, "BUTTON_LEFT", 1), c(C, "BUTTON_RIGHT", 2), c(C, "BUTTON_UP", 4), c(C, "BUTTON_DOWN", 8), c(C, "BUTTON_O", 16), c(C, "BUTTON_X", 32), c(C, "BUTTON_MENU", 64), c(C, "RETROPAD_TO_PICO8", {
  0: C.BUTTON_O,
  // RETROPAD_B -> O (Z)
  1: C.BUTTON_X,
  // RETROPAD_X -> X (X)
  2: C.BUTTON_MENU,
  // RETROPAD_SELECT -> Menu (Enter)
  3: C.BUTTON_MENU,
  // RETROPAD_START -> Menu (Enter)
  4: C.BUTTON_UP,
  // RETROPAD_UP
  5: C.BUTTON_DOWN,
  // RETROPAD_DOWN
  6: C.BUTTON_LEFT,
  // RETROPAD_LEFT
  7: C.BUTTON_RIGHT,
  // RETROPAD_RIGHT
  8: C.BUTTON_X,
  // RETROPAD_A -> X
  9: C.BUTTON_O
  // RETROPAD_Y -> O
});
let ne = C;
class Oe {
  constructor(t) {
    c(this, "module");
    c(this, "doneFlag", !1);
    c(this, "file", null);
    this.module = t;
  }
  read(t, e, a) {
    this.file && (this.doneFlag = !1, this.file.slice(e, e + a).arrayBuffer().then((l) => {
      this.module.HEAPU8.set(new Uint8Array(l), t), this.doneFlag = !0;
    }).catch((l) => {
      console.error("[PlayAdapter] Error reading disc chunk:", l), this.doneFlag = !0;
    }));
  }
  getFileSize() {
    return this.file ? this.file.size : 0;
  }
  isDone() {
    return this.doneFlag;
  }
  setFile(t) {
    this.file = t;
  }
}
class Me extends $ {
  constructor() {
    super(...arguments);
    c(this, "id", "play");
    c(this, "name", "PlayStation 2 (Play!)");
    c(this, "system", "ps2");
    c(this, "capabilities", {
      saveStates: !1,
      sram: !0,
      cheats: !0,
      coreOptions: !0,
      multiDisc: !0,
      shaders: !1,
      rewind: !1,
      variableSpeed: !0,
      maxPlayers: 2,
      pointer: !1
    });
    c(this, "_playModule", null);
    c(this, "_romBlob", null);
    c(this, "_mcMemory", /* @__PURE__ */ new Map());
    c(this, "PS2_KEY_MAP", {
      0: { code: "KeyZ", key: "z", keyCode: 90 },
      // CROSS
      8: { code: "KeyX", key: "x", keyCode: 88 },
      // CIRCLE
      1: { code: "KeyA", key: "a", keyCode: 65 },
      // SQUARE
      9: { code: "KeyS", key: "s", keyCode: 83 },
      // TRIANGLE
      2: { code: "Backspace", key: "Backspace", keyCode: 8 },
      // SELECT
      3: { code: "Enter", key: "Enter", keyCode: 13 },
      // START
      4: { code: "ArrowUp", key: "ArrowUp", keyCode: 38 },
      // UP
      5: { code: "ArrowDown", key: "ArrowDown", keyCode: 40 },
      // DOWN
      6: { code: "ArrowLeft", key: "ArrowLeft", keyCode: 37 },
      // LEFT
      7: { code: "ArrowRight", key: "ArrowRight", keyCode: 39 },
      // RIGHT
      10: { code: "Key1", key: "1", keyCode: 49 },
      // L1
      12: { code: "Key2", key: "2", keyCode: 50 },
      // L2
      14: { code: "Key3", key: "3", keyCode: 51 },
      // L3
      11: { code: "Key8", key: "8", keyCode: 56 },
      // R1
      13: { code: "Key9", key: "9", keyCode: 57 },
      // R2
      15: { code: "Key0", key: "0", keyCode: 48 },
      // R3
      16: { code: "KeyH", key: "h", keyCode: 72 },
      // L_STICK_RIGHT
      17: { code: "KeyF", key: "f", keyCode: 70 },
      // L_STICK_LEFT
      18: { code: "KeyG", key: "g", keyCode: 71 },
      // L_STICK_DOWN
      19: { code: "KeyT", key: "t", keyCode: 84 },
      // L_STICK_UP
      20: { code: "KeyL", key: "l", keyCode: 76 },
      // R_STICK_RIGHT
      21: { code: "KeyJ", key: "j", keyCode: 74 },
      // R_STICK_LEFT
      22: { code: "KeyK", key: "k", keyCode: 75 },
      // R_STICK_DOWN
      23: { code: "KeyI", key: "i", keyCode: 73 }
      // R_STICK_UP
    });
  }
  getRomBlob() {
    return this._romBlob;
  }
  async init(e) {
    await super.init(e);
  }
  async loadGame(e, a) {
    var s;
    const l = (a == null ? void 0 : a.fileName) || "game.iso";
    if (typeof e == "string") {
      const i = await fetch(e, { headers: (s = this.context) == null ? void 0 : s.fetchHeaders });
      if (!i.ok)
        throw new Error(`[PlayAdapter] Failed to fetch PS2 ROM from ${e}`);
      this._romBlob = await i.blob();
    } else e instanceof Blob ? this._romBlob = e : e instanceof Uint8Array ? this._romBlob = new Blob([e.buffer]) : this._romBlob = new Blob([e]);
    if (await this._instantiatePlayRuntime(), !this._playModule)
      throw new Error("[PlayAdapter] Play! runtime failed to initialize.");
    if (typeof window < "u" && (window.PlayModule = this._playModule, window.Module = this._playModule), this._playModule.discImageDevice = new Oe(this._playModule), a != null && a.initialSram && typeof a.initialSram == "object" && !(a.initialSram instanceof Uint8Array) && await this.rawSetSram(a.initialSram), typeof this._playModule.ccall == "function")
      try {
        this._playModule.ccall("initVm", "", [], []);
      } catch {
      }
    else if (typeof this._playModule._initVm == "function")
      try {
        this._playModule._initVm();
      } catch {
      }
    if (typeof this._playModule.getVmInitState == "function") {
      const i = Date.now();
      for (; ; ) {
        const r = this._playModule.getVmInitState();
        if (r === 2) break;
        if (r === 1 && typeof this._playModule.ccall == "function") {
          try {
            this._playModule.ccall("initVmPhase2", "", [], []);
          } catch {
          }
          continue;
        }
        if (Date.now() - i > 6e4) {
          console.error("[PlayAdapter] Play! VM init timeout");
          break;
        }
        await new Promise((n) => setTimeout(n, 10));
      }
    }
    if (l.toLowerCase().endsWith(".elf")) {
      const i = await this._romBlob.arrayBuffer(), r = new Uint8Array(i), n = this._playModule.FS.open(l, "w+");
      this._playModule.FS.write(n, r, 0, r.length, 0), this._playModule.FS.close(n), typeof this._playModule.bootElf == "function" && this._playModule.bootElf(l);
    } else
      this._playModule.discImageDevice.setFile(this._romBlob), typeof this._playModule.bootDiscImage == "function" ? this._playModule.bootDiscImage(l) : typeof this._playModule._bootDiscImage == "function" && this._playModule._bootDiscImage(l);
    this.start();
  }
  start() {
    if (super.start(), this._playModule && typeof this._playModule.resumeMainLoop == "function")
      try {
        this._playModule.resumeMainLoop();
      } catch {
      }
  }
  pause() {
    if (super.pause(), this._playModule && typeof this._playModule.pauseMainLoop == "function")
      try {
        this._playModule.pauseMainLoop();
      } catch {
      }
  }
  resume() {
    if (super.resume(), this._playModule && typeof this._playModule.resumeMainLoop == "function")
      try {
        this._playModule.resumeMainLoop();
      } catch {
      }
  }
  async stop() {
    if (await super.stop(), this._playModule && typeof this._playModule.pauseMainLoop == "function")
      try {
        this._playModule.pauseMainLoop();
      } catch {
      }
  }
  async destroy() {
    var e;
    if (await super.destroy(), (e = this.context) != null && e.canvas && this.context.canvas.id === "outputCanvas" && (this.context.canvas.id = "retrokit-canvas"), this._playModule) {
      if (typeof this._playModule.pauseMainLoop == "function")
        try {
          this._playModule.pauseMainLoop();
        } catch {
        }
      if (typeof this._playModule.abort == "function")
        try {
          this._playModule.abort();
        } catch {
        }
      this._playModule = null;
    }
    this._romBlob = null, this._mcMemory.clear();
  }
  // --- Memory Cards (mc0 / mc1) ---
  async rawGetSram() {
    if (!this._playModule || !this._playModule.FS) return null;
    const e = this._playModule.FS, a = {}, l = "/work/mc0";
    try {
      if (e.analyzePath(l).exists) {
        const s = e.readdir(l);
        for (const i of s) {
          if (i === "." || i === "..") continue;
          const r = `${l}/${i}`;
          try {
            const n = e.readFile(r);
            a[i] = new Uint8Array(n);
          } catch {
          }
        }
      }
    } catch {
    }
    return Object.keys(a).length > 0 ? a : null;
  }
  async rawSetSram(e) {
    if (!this._playModule || !this._playModule.FS || e instanceof Uint8Array) return !1;
    const a = this._playModule.FS, l = "/work/mc0";
    try {
      a.analyzePath(l).exists || (a.mkdir("/work"), a.mkdir(l));
      for (const [s, i] of Object.entries(e))
        a.writeFile(`${l}/${s}`, i);
      return !0;
    } catch (s) {
      return console.warn("[PlayAdapter] Failed to restore memory card:", s), !1;
    }
  }
  async rawFlushSram() {
    var a;
    const e = await this.rawGetSram();
    e && ((a = this.context) != null && a.onSramDirty) && this.context.onSramDirty(e);
  }
  getSramPath() {
    return "/work/mc0";
  }
  // --- Core Options ---
  rawGetOptions() {
    return [
      {
        id: "widescreen",
        label: "Widescreen (16:9)",
        type: "boolean",
        choices: [
          { value: "true", label: "Enabled" },
          { value: "false", label: "Disabled" }
        ],
        defaultValue: "false",
        currentValue: "false"
      },
      {
        id: "fastboot",
        label: "Fast Boot (Skip BIOS)",
        type: "boolean",
        choices: [
          { value: "true", label: "Enabled" },
          { value: "false", label: "Disabled" }
        ],
        defaultValue: "true",
        currentValue: "true"
      }
    ];
  }
  rawSetOption(e, a) {
    if (this._playModule && typeof this._playModule.setOption == "function")
      try {
        this._playModule.setOption(e, a);
      } catch {
      }
  }
  // --- Input ---
  rawSendButton(e, a, l) {
    var i;
    if ((i = this._playModule) != null && i.sendGamepadButton) {
      this._playModule.sendGamepadButton(a, l);
      return;
    }
    const s = this.PS2_KEY_MAP[a];
    s && this._simulateCanvasKey(s, l);
  }
  rawSendAxis(e, a, l) {
    var i;
    if ((i = this._playModule) != null && i.sendGamepadAxis) {
      this._playModule.sendGamepadAxis(a, l);
      return;
    }
    const s = 0.2;
    a === 0 ? (this._simulateCanvasKey(this.PS2_KEY_MAP[16], l > s), this._simulateCanvasKey(this.PS2_KEY_MAP[17], l < -s)) : a === 1 ? (this._simulateCanvasKey(this.PS2_KEY_MAP[18], l > s), this._simulateCanvasKey(this.PS2_KEY_MAP[19], l < -s)) : a === 2 ? (this._simulateCanvasKey(this.PS2_KEY_MAP[20], l > s), this._simulateCanvasKey(this.PS2_KEY_MAP[21], l < -s)) : a === 3 && (this._simulateCanvasKey(this.PS2_KEY_MAP[22], l > s), this._simulateCanvasKey(this.PS2_KEY_MAP[23], l < -s));
  }
  _simulateCanvasKey(e, a) {
    var r;
    const l = (r = this.context) == null ? void 0 : r.canvas;
    if (!l) return;
    const s = a ? "keydown" : "keyup", i = new KeyboardEvent(s, {
      code: e.code,
      key: e.key,
      keyCode: e.keyCode,
      which: e.keyCode,
      charCode: e.keyCode,
      bubbles: !1,
      cancelable: !0
    });
    try {
      Object.defineProperty(i, "code", {
        get: () => e.code,
        configurable: !0
      }), Object.defineProperty(i, "keyCode", {
        get: () => e.keyCode,
        configurable: !0
      }), Object.defineProperty(i, "which", {
        get: () => e.keyCode,
        configurable: !0
      });
    } catch {
    }
    i._isRetroKitSynthetic = !0, l.dispatchEvent(i);
  }
  async _instantiatePlayRuntime() {
    var i, r, n, o, u, d, b;
    const e = ((r = (i = this.context) == null ? void 0 : i.assetPaths) == null ? void 0 : r.play) || ((n = this.context) == null ? void 0 : n.assetBaseUrl), a = e && !e.includes("libretro") && e !== "/cores" ? e : "/play-cores", l = `${a.replace(/\/$/, "")}/Play.js`;
    (o = this.context) != null && o.canvas && (this.context.canvas.id = "outputCanvas", this.context.canvas.width = 640, this.context.canvas.height = 448);
    const s = {
      canvas: (u = this.context) == null ? void 0 : u.canvas,
      mainScriptUrlOrBlob: l,
      locateFile: (f) => `${a.replace(/\/$/, "")}/${f}`,
      preRun: [
        (f) => {
          if (f.FS) {
            try {
              f.FS.mkdir("/work");
            } catch {
            }
            try {
              f.FS.mkdir("/work/mc0");
            } catch {
            }
          }
        }
      ],
      print: (f) => {
        var _, S, y;
        (_ = this.context) != null && _.debug && console.log("[Play!]", f), (y = (S = this.context) == null ? void 0 : S.onLog) == null || y.call(S, f, "info");
      },
      printErr: (f) => {
        var _, S, y;
        (_ = this.context) != null && _.debug && console.error("[Play! Err]", f), (y = (S = this.context) == null ? void 0 : S.onLog) == null || y.call(S, f, "error");
      }
    };
    try {
      const f = await import(
        /* @vite-ignore */
        l
      ), S = await (f.default || f.Play || f)(s);
      try {
        S.FS.mkdir("/work");
      } catch {
      }
      this._playModule = S;
    } catch (f) {
      const _ = `Failed to load Play! PS2 runtime from "${l}": ${(f == null ? void 0 : f.message) || f}`;
      throw console.error("[PlayAdapter]", _, f), (b = (d = this.context) == null ? void 0 : d.onLog) == null || b.call(d, _, "error"), new Error(_);
    }
  }
}
class Fe extends $ {
  constructor() {
    super(...arguments);
    c(this, "id", "ruffle");
    c(this, "name", "Adobe Flash (Ruffle)");
    c(this, "system", "flash");
    c(this, "capabilities", {
      saveStates: !1,
      sram: !0,
      // Flash .sol (Shared Objects)
      cheats: !1,
      coreOptions: !0,
      multiDisc: !1,
      shaders: !1,
      rewind: !1,
      variableSpeed: !0,
      maxPlayers: 4,
      pointer: !0
      // Mouse / touch
    });
    c(this, "_player", null);
    c(this, "_swfBuffer", null);
  }
  async init(e) {
    await super.init(e);
  }
  async loadGame(e, a) {
    var l;
    if (typeof e == "string") {
      const s = await fetch(e, { headers: (l = this.context) == null ? void 0 : l.fetchHeaders });
      if (!s.ok)
        throw new Error(`[RuffleAdapter] Failed to fetch SWF from ${e}`);
      this._swfBuffer = await s.arrayBuffer();
    } else e instanceof Blob ? this._swfBuffer = await e.arrayBuffer() : e instanceof Uint8Array ? this._swfBuffer = e.buffer.slice(
      e.byteOffset,
      e.byteOffset + e.byteLength
    ) : this._swfBuffer = e;
    await this._instantiateRuffle(), this._player && this._swfBuffer && await this._player.load({ data: this._swfBuffer }), this.start();
  }
  start() {
    super.start(), this._player && typeof this._player.play == "function" && this._player.play();
  }
  pause() {
    super.pause(), this._player && typeof this._player.pause == "function" && this._player.pause();
  }
  resume() {
    super.resume(), this._player && typeof this._player.play == "function" && this._player.play();
  }
  async stop() {
    await super.stop(), this._player && typeof this._player.pause == "function" && this._player.pause();
  }
  async destroy() {
    if (await super.destroy(), this._player) {
      if (typeof this._player.destroy == "function")
        try {
          this._player.destroy();
        } catch {
        }
      this._player = null;
    }
    this._swfBuffer = null;
  }
  // --- Flash Shared Objects (.sol) ---
  async rawGetSram() {
    if (typeof localStorage > "u") return null;
    const e = {};
    for (let a = 0; a < localStorage.length; a++) {
      const l = localStorage.key(a);
      if (l && (l.startsWith("ruffle_sol") || l.endsWith(".sol"))) {
        const s = localStorage.getItem(l);
        s && (e[l] = new TextEncoder().encode(s));
      }
    }
    return Object.keys(e).length > 0 ? e : null;
  }
  async rawSetSram(e) {
    if (typeof localStorage > "u" || e instanceof Uint8Array)
      return !1;
    for (const [a, l] of Object.entries(e))
      localStorage.setItem(a, new TextDecoder().decode(l));
    return !0;
  }
  // --- Core Options ---
  rawGetOptions() {
    return [
      {
        id: "letterbox",
        label: "Letterbox",
        type: "enum",
        choices: [
          { value: "on", label: "On" },
          { value: "off", label: "Off" }
        ],
        defaultValue: "on",
        currentValue: "on"
      },
      {
        id: "quality",
        label: "Rendering Quality",
        type: "enum",
        choices: [
          { value: "high", label: "High" },
          { value: "medium", label: "Medium" },
          { value: "low", label: "Low" }
        ],
        defaultValue: "high",
        currentValue: "high"
      }
    ];
  }
  rawSetOption(e, a) {
    this._player && typeof this._player.setConfig == "function" && this._player.setConfig({ [e]: a });
  }
  // --- Input ---
  rawSendButton(e, a, l) {
    const i = {
      4: "ArrowUp",
      5: "ArrowDown",
      6: "ArrowLeft",
      7: "ArrowRight",
      0: "Space",
      8: "KeyZ",
      1: "KeyX",
      3: "Enter"
    }[a];
    if (i && typeof window < "u") {
      const r = new KeyboardEvent(l ? "keydown" : "keyup", {
        code: i,
        key: i
      });
      r._isRetroKitSynthetic = !0, window.dispatchEvent(r);
    }
  }
  async _instantiateRuffle() {
    var s, i, r, n, o;
    const a = `${(((i = (s = this.context) == null ? void 0 : s.assetPaths) == null ? void 0 : i.ruffle) || ((r = this.context) == null ? void 0 : r.assetBaseUrl) || "").replace(/\/$/, "")}/ruffle.js`;
    if (!window.RufflePlayer)
      try {
        await import(
          /* @vite-ignore */
          a
        );
      } catch (u) {
        (n = this.context) != null && n.debug && console.warn(
          "[RuffleAdapter] Dynamic import of ruffle.js failed:",
          u
        );
      }
    const l = window.RufflePlayer;
    if (l && typeof l.newest == "function") {
      const u = l.newest();
      this._player = u.createPlayer();
      const d = (o = this.context) == null ? void 0 : o.canvas;
      d && d.parentElement && (d.style.display = "none", this._player.style.display = "block", this._player.style.width = "100%", this._player.style.height = "100%", this._player.style.margin = "auto", this._player.config = {
        ...this._player.config || {},
        letterbox: "on",
        scale: "showAll"
      }, d.parentElement.appendChild(this._player));
    }
  }
}
const ve = /* @__PURE__ */ new WeakMap(), Le = `
class RetroKitAudioProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.capacity = 16384;
    this.leftRing = new Float32Array(this.capacity);
    this.rightRing = new Float32Array(this.capacity);
    this.readIdx = 0;
    this.writeIdx = 0;
    this.available = 0;
    this.port.onmessage = (event) => {
      const msg = event.data;
      if (!msg || !msg.left) return;
      const left = msg.left;
      const right = msg.right || left;
      const count = left.length;
      if (count >= this.capacity) {
        const offset = count - this.capacity;
        this.leftRing.set(left.subarray(offset));
        this.rightRing.set(right.subarray(offset));
        this.readIdx = 0;
        this.writeIdx = 0;
        this.available = this.capacity;
        return;
      }
      if (this.available + count > this.capacity) {
        const drop = this.available + count - this.capacity;
        this.readIdx = (this.readIdx + drop) % this.capacity;
        this.available -= drop;
      }
      for (let i = 0; i < count; i++) {
        this.leftRing[this.writeIdx] = left[i];
        this.rightRing[this.writeIdx] = right[i];
        this.writeIdx = (this.writeIdx + 1) % this.capacity;
      }
      this.available += count;
    };
  }

  process(_inputs, outputs) {
    const output = outputs[0];
    if (!output || output.length === 0) return true;
    const outL = output[0];
    const outR = output[1] || output[0];
    const len = outL.length;
    const toRead = Math.min(len, this.available);
    for (let i = 0; i < toRead; i++) {
      outL[i] = this.leftRing[this.readIdx];
      outR[i] = this.rightRing[this.readIdx];
      this.readIdx = (this.readIdx + 1) % this.capacity;
    }
    this.available -= toRead;
    if (toRead < len) {
      outL.fill(0, toRead);
      if (outR !== outL) outR.fill(0, toRead);
    }
    return true;
  }
}
registerProcessor('retrokit-audio-processor', RetroKitAudioProcessor);
`;
async function Ee(p) {
  let t = ve.get(p);
  return t || (t = (async () => {
    const e = new Blob([Le], {
      type: "application/javascript"
    }), a = URL.createObjectURL(e);
    try {
      await p.audioWorklet.addModule(a);
    } finally {
      URL.revokeObjectURL(a);
    }
  })(), ve.set(p, t)), t;
}
class Re {
  constructor(t) {
    c(this, "_workletNode", null);
    c(this, "_scriptNode", null);
    c(this, "_fallbackLeft", new Float32Array(16384));
    c(this, "_fallbackRight", new Float32Array(16384));
    c(this, "_fallbackRead", 0);
    c(this, "_fallbackWrite", 0);
    c(this, "_fallbackAvailable", 0);
    c(this, "_destroyed", !1);
    c(this, "_cleanupUnlock", null);
    this._ctx = t;
  }
  _installAutoResume() {
    if (this._ctx.state === "running" || typeof window > "u") return;
    typeof this._ctx.resume == "function" && this._ctx.resume().catch(() => {
    });
    const t = [
      "pointerdown",
      "mousedown",
      "touchstart",
      "keydown"
    ], e = () => {
      this._destroyed || typeof this._ctx.resume != "function" || this._ctx.resume().then(() => {
        var a;
        this._ctx.state === "running" && ((a = this._cleanupUnlock) == null || a.call(this), this._cleanupUnlock = null);
      }).catch(() => {
      });
    };
    for (const a of t)
      window.addEventListener(a, e, { capture: !0, passive: !0 });
    this._cleanupUnlock = () => {
      for (const a of t)
        window.removeEventListener(a, e, { capture: !0 });
    };
  }
  async init() {
    if (!this._destroyed) {
      if (this._installAutoResume(), typeof AudioWorkletNode < "u" && this._ctx.audioWorklet)
        try {
          if (await Ee(this._ctx), this._destroyed) return;
          this._workletNode = new AudioWorkletNode(
            this._ctx,
            "retrokit-audio-processor",
            {
              numberOfInputs: 0,
              numberOfOutputs: 1,
              outputChannelCount: [2]
            }
          ), this._workletNode.connect(this._ctx.destination);
          return;
        } catch (t) {
          console.warn(
            "[AudioWorkletBridge] AudioWorklet init failed, using ScriptProcessor fallback:",
            t
          );
        }
      if (typeof this._ctx.createScriptProcessor == "function") {
        const t = this._ctx.createScriptProcessor(2048, 0, 2);
        t.onaudioprocess = (e) => {
          const a = e.outputBuffer.getChannelData(0), l = e.outputBuffer.numberOfChannels > 1 ? e.outputBuffer.getChannelData(1) : a, s = a.length, i = Math.min(s, this._fallbackAvailable), r = this._fallbackLeft.length;
          for (let n = 0; n < i; n++)
            a[n] = this._fallbackLeft[this._fallbackRead], l[n] = this._fallbackRight[this._fallbackRead], this._fallbackRead = (this._fallbackRead + 1) % r;
          this._fallbackAvailable -= i, i < s && (a.fill(0, i), l !== a && l.fill(0, i));
        }, t.connect(this._ctx.destination), this._scriptNode = t;
      }
    }
  }
  pushFrames(t, e) {
    if (!this._destroyed) {
      if (this._workletNode) {
        this._workletNode.port.postMessage({ left: t, right: e }, [
          t.buffer,
          e.buffer
        ]);
        return;
      }
      if (this._scriptNode) {
        const a = this._fallbackLeft.length, l = t.length;
        if (this._fallbackAvailable + l > a) {
          const s = Math.min(
            this._fallbackAvailable,
            this._fallbackAvailable + l - a
          );
          this._fallbackRead = (this._fallbackRead + s) % a, this._fallbackAvailable -= s;
        }
        for (let s = 0; s < l; s++)
          this._fallbackLeft[this._fallbackWrite] = t[s], this._fallbackRight[this._fallbackWrite] = e[s], this._fallbackWrite = (this._fallbackWrite + 1) % a;
        this._fallbackAvailable += l;
      }
    }
  }
  destroy() {
    var t;
    if (this._destroyed = !0, (t = this._cleanupUnlock) == null || t.call(this), this._cleanupUnlock = null, this._workletNode) {
      try {
        this._workletNode.port.onmessage = null, this._workletNode.disconnect();
      } catch {
      }
      this._workletNode = null;
    }
    if (this._scriptNode) {
      try {
        this._scriptNode.onaudioprocess = null, this._scriptNode.disconnect();
      } catch {
      }
      this._scriptNode = null;
    }
  }
}
const Se = `var ne=Object.defineProperty;var be=(A,D,E)=>D in A?ne(A,D,{enumerable:!0,configurable:!0,writable:!0,value:E}):A[D]=E;var g=(A,D,E)=>be(A,typeof D!="symbol"?D+"":D,E);(function(){"use strict";const L=class L{static registerBuiltinCores(){this.registerCore({id:"play",name:"PlayStation 2 (Play!)",system:"ps2",family:"play",extensions:["iso","bin","cso","chd","isz","elf"],needsThreads:!0,capabilities:{saveStates:!1,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!0,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"ppsspp",name:"Sony PlayStation Portable (PPSSPP)",system:"psp",family:"libretro",extensions:["iso","cso","pbp","elf","prx"],needsThreads:!0,needsWebGL2:!0,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!0,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"azahar",name:"Nintendo 3DS (Azahar / Citra)",system:"3ds",family:"libretro",extensions:["3ds","3dsx","cci","cxi","elf","axf","app","cia"],needsThreads:!0,needsWebGL2:!0,capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!0}}),this.registerCore({id:"desmume",name:"Nintendo DS (DeSmuME)",system:"nds",family:"libretro",extensions:["nds","bin"],needsWebGL2:!1,needsThreads:!0,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!0}}),this.registerCore({id:"melonds",name:"Nintendo DS (melonDS)",system:"nds",family:"libretro",extensions:["nds","bin"],needsWebGL2:!1,needsThreads:!0,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!0}}),this.registerCore({id:"dosbox_pure",name:"MS-DOS (DOSBox Pure)",system:"dos",family:"libretro",extensions:["exe","com","bat","dos","zip","iso","cue"],needsThreads:!0,needsWebGL2:!1,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!0,shaders:!1,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"yabause",name:"Sega Saturn (Yabause)",system:"saturn",family:"libretro",extensions:["iso","cue","bin","chd","m3u"],needsWebGL2:!0,needsThreads:!0,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!0,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"flycast",name:"Sega Dreamcast (Flycast)",system:"dc",family:"libretro",extensions:["cdi","gdi","chd","cue","bin","m3u"],needsWebGL2:!0,needsThreads:!1,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!0,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"virtualjaguar",name:"Atari Jaguar (Virtual Jaguar)",system:"jaguar",family:"libretro",extensions:["jag","j64","rom","bin"],needsWebGL2:!1,needsThreads:!1,capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"puae",name:"Commodore Amiga (PUAE)",system:"amiga",family:"libretro",extensions:["adf","dms","ipf","hsp","lha","zip"],needsWebGL2:!1,needsThreads:!1,capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!0,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"vice_x64sc",name:"Commodore 64 (VICE x64sc)",system:"c64",family:"libretro",extensions:["d64","t64","tap","crt","prg","g64"],needsWebGL2:!1,needsThreads:!1,capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!0,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"freeintv",name:"Intellivision (FreeIntv)",system:"intellivision",family:"libretro",extensions:["int","bin","rom"],needsWebGL2:!1,needsThreads:!1,capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"a5200",name:"Atari 5200 (a5200)",system:"atari5200",family:"libretro",extensions:["a52","bin","rom"],needsWebGL2:!1,needsThreads:!1,capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"prosystem",name:"Atari 7800 (ProSystem)",system:"atari7800",family:"libretro",extensions:["a78","bin"],needsWebGL2:!1,needsThreads:!1,capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"same_cdi",name:"Philips CD-i (SAME CD-i)",system:"cdi",family:"emulatorjs",extensions:["iso","chd","cue","bin"],needsWebGL2:!1,needsThreads:!1,capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!0}}),this.registerCore({id:"mednafen_pcfx",name:"PC-FX (Mednafen PC-FX)",system:"pcfx",family:"libretro",extensions:["cue","chd","iso","bin"],needsWebGL2:!1,needsThreads:!1,capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!0,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"mednafen_psx_hw",name:"Sony PlayStation (Beetle PSX HW)",system:"psx",family:"libretro",extensions:["iso","bin","cue","chd","pbp","m3u"],needsThreads:!0,needsWebGL2:!0,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!0,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"fbneo",name:"Arcade (FinalBurn Neo)",system:"arcade",family:"libretro",extensions:["zip","7z"],needsWebGL2:!1,needsThreads:!1,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"mame2003_plus",name:"Arcade (MAME 2003-Plus)",system:"arcade",family:"libretro",extensions:["zip","7z"],needsWebGL2:!1,needsThreads:!1,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"ruffle",name:"Adobe Flash (Ruffle)",system:"flash",family:"ruffle",extensions:["swf"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"nestopia",name:"Nintendo NES (Nestopia)",system:"nes",family:"libretro",extensions:["nes","fds","unf"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"fceumm",name:"Nintendo NES (FCEUmm)",system:"nes",family:"libretro",extensions:["nes","fds","unf"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"quicknes",name:"Nintendo NES (QuickNES)",system:"nes",family:"libretro",extensions:["nes"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"snes9x",name:"Super Nintendo (Snes9x)",system:"snes",family:"libretro",extensions:["smc","sfc","fig"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"snes9x2010",name:"Super Nintendo (Snes9x 2010)",system:"snes",family:"libretro",extensions:["smc","sfc"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"snes9x2005",name:"Super Nintendo (Snes9x 2005)",system:"snes",family:"libretro",extensions:["smc","sfc"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"snes9x2002",name:"Super Nintendo (Snes9x 2002)",system:"snes",family:"libretro",extensions:["smc","sfc"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"gambatte",name:"Game Boy / Color (Gambatte)",system:"gb",family:"libretro",extensions:["gb","gbc"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"gearboy",name:"Game Boy / Color (Gearboy)",system:"gb",family:"libretro",extensions:["gb","gbc"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"DoubleCherryGB",name:"Game Boy / Color 2P (DoubleCherryGB)",system:"gb",family:"libretro",extensions:["gb","gbc"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"tgbdual",name:"Game Boy / Color Link (TGB Dual)",system:"gb",family:"libretro",extensions:["gb","gbc"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"mgba",name:"Game Boy Advance (mGBA)",system:"gba",family:"libretro",extensions:["gba"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"vba_next",name:"Game Boy Advance (VBA Next)",system:"gba",family:"libretro",extensions:["gba"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"mednafen_vb",name:"Virtual Boy (Beetle VB)",system:"virtualboy",family:"libretro",extensions:["vb","vboy","bin"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"mupen64plus_next",name:"Nintendo 64 (Mupen64Plus-Next)",system:"n64",family:"libretro",extensions:["n64","z64","v64"],needsThreads:!0,needsWebGL2:!0,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"parallel_n64",name:"Nintendo 64 (ParaLLEl N64)",system:"n64",family:"libretro",extensions:["n64","z64","v64"],needsThreads:!0,needsWebGL2:!0,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"love",name:"LÖVE (love.js)",system:"love",family:"love",extensions:["love","zip"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"genesis_plus_gx",name:"Sega Genesis / Mega Drive (Genesis Plus GX)",system:"genesis",family:"libretro",extensions:["md","smd","gen","bin"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!0,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"genesis_plus_gx_wide",name:"Sega Mega Drive Widescreen",system:"genesis",family:"libretro",extensions:["md","smd","gen"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!0,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"picodrive",name:"Sega 32X / Genesis (PicoDrive)",system:"genesis",family:"libretro",extensions:["32x","md","smd","gen"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!0,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"clownmdemu",name:"Sega MD / CD (ClownMDEmu)",system:"genesis",family:"libretro",extensions:["md","smd","gen","bin"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!0,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"gearsystem",name:"Sega Master System / Game Gear (Gearsystem)",system:"mastersystem",family:"libretro",extensions:["sms","gg","sg"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"pcsx_rearmed",name:"PlayStation (PCSX ReARMed)",system:"psx",family:"libretro",extensions:["cue","bin","chd","pbp","m3u"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"mednafen_psx_hw",name:"Sony PlayStation (Beetle PSX HW)",system:"psx",family:"libretro",extensions:["iso","bin","cue","chd","pbp","m3u"],needsThreads:!0,needsWebGL2:!0,capabilities:{saveStates:!0,sram:!0,cheats:!0,coreOptions:!0,multiDisc:!0,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"fbneo",name:"Arcade (FinalBurn Neo)",system:"arcade",family:"libretro",extensions:["zip","7z"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"fbalpha2012",name:"Arcade (FB Alpha 2012)",system:"arcade",family:"libretro",extensions:["zip","7z"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"fbalpha2012_cps1",name:"Arcade CPS-1 (FB Alpha 2012)",system:"arcade",family:"libretro",extensions:["zip"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"fbalpha2012_cps2",name:"Arcade CPS-2 (FB Alpha 2012)",system:"arcade",family:"libretro",extensions:["zip"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"fbalpha2012_neogeo",name:"Arcade Neo Geo (FB Alpha 2012)",system:"arcade",family:"libretro",extensions:["zip"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"mame2000",name:"Arcade (MAME 2000)",system:"arcade",family:"libretro",extensions:["zip"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"mame2003",name:"Arcade (MAME 2003)",system:"arcade",family:"libretro",extensions:["zip"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"mame2003_plus",name:"Arcade (MAME 2003-Plus)",system:"arcade",family:"libretro",extensions:["zip"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"dice",name:"Arcade (DICE)",system:"arcade",family:"libretro",extensions:["zip"],capabilities:{saveStates:!1,sram:!1,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"tia",name:"Atari 2600 (Tia)",system:"atari2600",family:"libretro",extensions:["a26","bin"],capabilities:{saveStates:!0,sram:!1,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"handy",name:"Atari Lynx (Handy)",system:"lynx",family:"libretro",extensions:["lnx"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"mednafen_lynx",name:"Atari Lynx (Beetle Lynx)",system:"lynx",family:"libretro",extensions:["lnx"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"mednafen_pce_fast",name:"PC Engine / CD (Beetle PCE FAST)",system:"pce",family:"libretro",extensions:["pce","sgx","cue","chd","ccd"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!0,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:5,pointer:!1}}),this.registerCore({id:"geargrafx",name:"PC Engine (Geargrafx)",system:"pce",family:"libretro",extensions:["pce","sgx"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"quasi88",name:"NEC PC-8800 (QUASI88)",system:"pc88",family:"libretro",extensions:["d88","t88"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"mednafen_ngp",name:"Neo Geo Pocket / Color (Beetle NeoPop)",system:"ngp",family:"libretro",extensions:["ngp","ngc"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"neocd",name:"SNK Neo Geo CD (NeoCD)",system:"neocd",family:"libretro",extensions:["cue","chd","iso"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!0,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"mednafen_wswan",name:"WonderSwan / Color (Beetle Wonderswan)",system:"wswan",family:"libretro",extensions:["ws","wsc"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"tamalibretro",name:"Tamagotchi P1 (TamaLIBretro)",system:"tamagotchi",family:"libretro",extensions:["bin"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"vice_x64",name:"Commodore 64 (VICE x64)",system:"c64",family:"libretro",extensions:["d64","t64","prg","crt","tap"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"vice_x64sc",name:"Commodore 64 Accurate (VICE x64sc)",system:"c64",family:"libretro",extensions:["d64","t64","prg","crt"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"vice_x128",name:"Commodore 128 (VICE x128)",system:"c64",family:"libretro",extensions:["d64","d81","prg"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"vice_xvic",name:"Commodore VIC-20 (VICE xvic)",system:"c64",family:"libretro",extensions:["prg","crt","d64"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"vice_xplus4",name:"Commodore PLUS/4 (VICE xplus4)",system:"c64",family:"libretro",extensions:["prg","d64"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"vice_xpet",name:"Commodore PET (VICE xpet)",system:"c64",family:"libretro",extensions:["prg","d64"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"vice_xscpu64",name:"Commodore SuperCPU (VICE xscpu64)",system:"c64",family:"libretro",extensions:["d64","prg"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"gearcoleco",name:"ColecoVision (Gearcoleco)",system:"colecovision",family:"libretro",extensions:["col","bin","cv"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"stella2014",name:"Atari 2600 (Stella 2014)",system:"atari2600",family:"libretro",extensions:["a26","bin"],capabilities:{saveStates:!0,sram:!1,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"smsplus",name:"Sega Master System / Game Gear (SMS Plus)",system:"sms",family:"libretro",extensions:["sms","gg","sg"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"vecx",name:"Vectrex (vecx)",system:"vectrex",family:"libretro",extensions:["vec","bin"],capabilities:{saveStates:!0,sram:!1,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"opera",name:"3DO (Opera)",system:"3do",family:"libretro",extensions:["iso","chd","cue"],needsWebGL2:!1,capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!0,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"freechaf",name:"Fairchild Channel F (FreeChaF)",system:"channelf",family:"libretro",extensions:["chf","bin"],capabilities:{saveStates:!0,sram:!1,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"o2em",name:"Magnavox Odyssey2 (O2EM)",system:"odyssey2",family:"libretro",extensions:["bin"],capabilities:{saveStates:!0,sram:!1,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"theodore",name:"Thomson MO/TO (Theodore)",system:"thomson",family:"libretro",extensions:["fd","k7","sap"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"x1",name:"Sharp X1 (X Millennium)",system:"x1",family:"libretro",extensions:["2d","2hd","d88"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"minivmac",name:"Macintosh II (minivmac)",system:"mac",family:"libretro",extensions:["dsk","img"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!0}}),this.registerCore({id:"mu",name:"Palm OS (Mu)",system:"palmos",family:"libretro",extensions:["prc","pqa"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!0}}),this.registerCore({id:"numero",name:"TI-83 (Numero)",system:"ti83",family:"libretro",extensions:["83p","8xp"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"bk",name:"Elektronika BK-0010 (BK)",system:"bk",family:"libretro",extensions:["bin"],capabilities:{saveStates:!0,sram:!1,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"galaksija",name:"Galaksija",system:"galaksija",family:"libretro",extensions:["gtp"],capabilities:{saveStates:!0,sram:!1,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!0}}),this.registerCore({id:"m2000",name:"Philips P2000T (M2000)",system:"p2000",family:"libretro",extensions:["cas"],capabilities:{saveStates:!0,sram:!1,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!0}}),this.registerCore({id:"pico8",name:"PICO-8 (Official Lexaloffle)",system:"pico8",family:"pico8",extensions:["p8","p8.png","png"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!1,rewind:!1,variableSpeed:!1,maxPlayers:8,pointer:!0}}),this.registerCore({id:"retro8",name:"PICO-8 (Retro8)",system:"pico8",family:"libretro",extensions:["p8","png","p8.png"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"tic80",name:"TIC-80",system:"tic80",family:"libretro",extensions:["tic"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"wasm4",name:"WASM-4",system:"wasm4",family:"libretro",extensions:["wasm"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"ardens",name:"Arduboy (Ardens)",system:"arduboy",family:"libretro",extensions:["hex"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"arduous",name:"Arduboy (Arduous)",system:"arduboy",family:"libretro",extensions:["hex"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"jaxe",name:"CHIP-8 (JAXE)",system:"chip8",family:"libretro",extensions:["ch8"],capabilities:{saveStates:!0,sram:!1,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"lowresnx",name:"LowRes NX",system:"lowresnx",family:"libretro",extensions:["nx"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"uw8",name:"MicroW8",system:"microw8",family:"libretro",extensions:["uw8"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"vaporspec",name:"VaporSpec",system:"vaporspec",family:"libretro",extensions:["vaporspec"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"uzem",name:"Uzebox (Uzem)",system:"uzebox",family:"libretro",extensions:["bin","hex","uze"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"chailove",name:"ChaiLove",system:"chailove",family:"libretro",extensions:["chai","chailove"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"lutro",name:"Lutro",system:"lutro",family:"libretro",extensions:["lutro","lua"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"scummvm",name:"ScummVM",system:"scummvm",family:"libretro",extensions:["scummvm"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!0}}),this.registerCore({id:"prboom",name:"Doom (PrBoom)",system:"doom",family:"libretro",extensions:["wad"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"tyrquake",name:"Quake (TyrQuake)",system:"quake",family:"libretro",extensions:["pak"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"vitaquake2",name:"Quake II (vitaQuake 2)",system:"quake2",family:"libretro",extensions:["pak"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"vitaquake2-rogue",name:"Quake II Ground Zero (vitaQuake 2)",system:"quake2",family:"libretro",extensions:["pak"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"vitaquake2-xatrix",name:"Quake II The Reckoning (vitaQuake 2)",system:"quake2",family:"libretro",extensions:["pak"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"vitaquake2-zaero",name:"Quake II Zaero (vitaQuake 2)",system:"quake2",family:"libretro",extensions:["pak"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!0}}),this.registerCore({id:"ecwolf",name:"Wolfenstein 3D (ECWolf)",system:"ecwolf",family:"libretro",extensions:["wl6","n3d","sod"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!0}}),this.registerCore({id:"nxengine",name:"Cave Story (NXEngine)",system:"cavestory",family:"libretro",extensions:["exe","doukutsu"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"xrick",name:"Rick Dangerous (XRick)",system:"xrick",family:"libretro",extensions:["zip"],capabilities:{saveStates:!0,sram:!1,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"mrboom",name:"Mr.Boom Bomberman",system:"mrboom",family:"libretro",extensions:["mrboom"],capabilities:{saveStates:!1,sram:!1,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:8,pointer:!1}}),this.registerCore({id:"jumpnbump",name:"Jump 'n Bump",system:"jumpnbump",family:"libretro",extensions:["dat"],capabilities:{saveStates:!1,sram:!1,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:4,pointer:!1}}),this.registerCore({id:"anarch",name:"Anarch",system:"anarch",family:"libretro",extensions:["anarch"],capabilities:{saveStates:!1,sram:!1,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"craft",name:"Minecraft (Craft)",system:"craft",family:"libretro",extensions:["craft"],capabilities:{saveStates:!1,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!0}}),this.registerCore({id:"gong",name:"Gong Pong",system:"gong",family:"libretro",extensions:["gong"],capabilities:{saveStates:!1,sram:!1,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:2,pointer:!1}}),this.registerCore({id:"2048",name:"2048",system:"2048",family:"libretro",extensions:["2048"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"gw",name:"Game & Watch (GW)",system:"gw",family:"libretro",extensions:["mgw"],capabilities:{saveStates:!0,sram:!0,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!0,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"gam4980",name:"GAM4980",system:"gam4980",family:"libretro",extensions:["gam"],capabilities:{saveStates:!1,sram:!1,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"gme",name:"Game Music Emu",system:"gme",family:"libretro",extensions:["nsf","spc","gym","vgm","gbs"],capabilities:{saveStates:!1,sram:!1,cheats:!1,coreOptions:!0,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!1}}),this.registerCore({id:"pocketcdg",name:"PocketCDG",system:"pocketcdg",family:"libretro",extensions:["cdg"],capabilities:{saveStates:!1,sram:!1,cheats:!1,coreOptions:!1,multiDisc:!1,shaders:!0,rewind:!1,variableSpeed:!0,maxPlayers:1,pointer:!1}})}static registerCore(t){this._cores.set(t.id,t);const e=this.normalizeSystem(t.system),a=this._systemCores.get(e)||[];a.includes(t.id)||(a.push(t.id),this._systemCores.set(e,a));for(const l of t.extensions){const s=l.toLowerCase().replace(/^\\./,"");this._extensionMap.has(s)||this._extensionMap.set(s,t.id)}}static getCore(t){return this._cores.get(t)}static normalizeSystem(t){const e=t.trim().toLowerCase();switch(e){case"ps1":case"psx":case"playstation":case"playstation1":case"sony-playstation":return"psx";case"ps2":case"playstation2":case"sony-playstation-2":return"ps2";case"snes":case"sfc":case"super-nintendo":case"super-famicom":return"snes";case"nes":case"fc":case"famicom":case"nintendo":return"nes";case"gba":case"gameboy-advance":return"gba";case"gb":case"gbc":case"gameboy":case"gameboy-color":return"gb";case"vb":case"virtualboy":case"virtual-boy":return"virtualboy";case"genesis":case"megadrive":case"mega-drive":case"sega-cd":case"32x":return"genesis";case"sms":case"mastersystem":case"master-system":case"gamegear":case"game-gear":case"gg":case"sg1000":return"mastersystem";case"arcade":case"mame":case"fba":case"fbneo":case"cps1":case"cps2":return"arcade";case"atari":case"2600":case"a2600":case"atari2600":return"atari2600";case"lynx":case"atarilynx":return"lynx";case"pce":case"tg16":case"turbografx":case"supergrafx":case"pcecd":return"pce";case"c64":case"commodore":case"c128":case"vic20":return"c64";case"3do":return"3do";case"coleco":case"colecovision":return"colecovision";case"vectrex":return"vectrex";case"ngp":case"ngpc":case"neogeopocket":return"ngp";case"neocd":return"neocd";case"wswan":case"wonderswan":case"wsc":return"wswan";case"doom":case"prboom":return"doom";case"quake":return"quake";case"quake2":return"quake2";case"wolf3d":case"ecwolf":return"ecwolf";case"n64":case"nintendo64":return"n64";case"pico":case"pico8":case"pico-8":return"pico8";case"psp":case"playstationportable":case"playstation-portable":case"sony-psp":return"psp";case"3ds":case"nintendo-3ds":case"n3ds":return"3ds";case"tic80":case"tic-80":return"tic80";case"wasm4":case"wasm-4":return"wasm4";case"flash":case"swf":case"ruffle":return"flash";case"love":case"love2d":case"lovejs":return"love";case"dos":case"msdos":case"ms-dos":case"pc":return"dos";case"saturn":case"segasaturn":case"sega-saturn":return"saturn";case"jaguar":case"atarijaguar":case"atari-jaguar":return"jaguar";case"amiga":case"commodore-amiga":return"amiga";case"intv":case"intellivision":return"intellivision";case"a5200":case"atari5200":case"atari-5200":return"atari5200";case"a7800":case"atari7800":case"atari-7800":return"atari7800";case"pcfx":case"pc-fx":return"pcfx";case"cdi":case"cd-i":case"philips-cdi":return"cdi";default:return e}}static getAllCores(){return Array.from(this._cores.values())}static getCoresForSystem(t){const e=this.normalizeSystem(t);return(this._systemCores.get(e)||[]).map(l=>this._cores.get(l)).filter(Boolean)}static resolveCoreFromFileName(t,e){const a=t.toLowerCase().split("."),l=a[a.length-1];let s;if(a.length>2&&(s=\`\${a[a.length-2]}.\${a[a.length-1]}\`),e){const o=this.getCoresForSystem(e);if(o.length>0){if(s){const b=o.find(v=>v.extensions.some(c=>c.toLowerCase().replace(/^\\./,"")===s));if(b)return b}const r=o.find(b=>b.extensions.some(v=>v.toLowerCase().replace(/^\\./,"")===l));return r||o[0]}}if(l==="chd"||l==="cue"||l==="pbp"){const o=this.getCore("pcsx_rearmed");if(o)return o}if(l==="cso"){const o=this.getCore("ppsspp");if(o)return o}if(s){const o=this._extensionMap.get(s);if(o&&this._cores.has(o))return this._cores.get(o)}const u=this._extensionMap.get(l);return u?this._cores.get(u):void 0}static registerAdapterFactory(t,e){this._factories.set(t,e)}static getAdapterFactory(t){return this._factories.get(t)}};g(L,"_cores",new Map),g(L,"_extensionMap",new Map),g(L,"_systemCores",new Map),g(L,"_factories",new Map),L.registerBuiltinCores();let A=L;const D={gambatte:[{id:"gambatte_gb_colorization",label:"gambatte_gb_colorization",choices:[{value:"disabled",label:"disabled"},{value:"auto",label:"auto"},{value:"GBC",label:"GBC"},{value:"SGB",label:"SGB"},{value:"internal",label:"internal"},{value:"custom",label:"custom"}],defaultValue:"disabled"},{id:"gambatte_gb_internal_palette",label:"Paleta interna",choices:[{value:"GB - DMG",label:"GB - DMG"},{value:"GB - Pocket",label:"GB - Pocket"},{value:"GB - Light",label:"GB - Light"},{value:"GBC - Blue",label:"GBC - Azul"},{value:"GBC - Brown",label:"GBC - Marrón"},{value:"GBC - Dark Blue",label:"GBC - Azul escuro"},{value:"GBC - Dark Brown",label:"GBC - Marrón escuro"},{value:"GBC - Dark Green",label:"GBC - Verde escuro"},{value:"GBC - Grayscale",label:"GBC - Escala de buxos"},{value:"GBC - Green",label:"GBC - Verde"},{value:"GBC - Inverted",label:"GBC - Inverted"},{value:"GBC - Orange",label:"GBC - Naranxa"},{value:"GBC - Pastel Mix",label:"GBC - Pastel Mix"},{value:"GBC - Red",label:"GBC - Coloráu"},{value:"GBC - Yellow",label:"GBC - Mariellu"},{value:"SGB - 1A",label:"SGB - 1A"},{value:"SGB - 1B",label:"SGB - 1B"},{value:"SGB - 1C",label:"SGB - 1C"},{value:"SGB - 1D",label:"SGB - 1D"},{value:"SGB - 1E",label:"SGB - 1E"},{value:"SGB - 1F",label:"SGB - 1F"},{value:"SGB - 1G",label:"SGB - 1G"},{value:"SGB - 1H",label:"SGB - 1H"},{value:"SGB - 2A",label:"SGB - 2A"},{value:"SGB - 2B",label:"SGB - 2B"},{value:"SGB - 2C",label:"SGB - 2C"},{value:"SGB - 2D",label:"SGB - 2D"},{value:"SGB - 2E",label:"SGB - 2E"},{value:"SGB - 2F",label:"SGB - 2F"},{value:"SGB - 2G",label:"SGB - 2G"},{value:"SGB - 2H",label:"SGB - 2H"},{value:"SGB - 3A",label:"SGB - 3A"},{value:"SGB - 3B",label:"SGB - 3B"},{value:"SGB - 3C",label:"SGB - 3C"},{value:"SGB - 3D",label:"SGB - 3D"},{value:"SGB - 3E",label:"SGB - 3E"},{value:"SGB - 3F",label:"SGB - 3F"},{value:"SGB - 3G",label:"SGB - 3G"},{value:"SGB - 3H",label:"SGB - 3H"},{value:"SGB - 4A",label:"SGB - 4A"},{value:"SGB - 4B",label:"SGB - 4B"},{value:"SGB - 4C",label:"SGB - 4C"},{value:"SGB - 4D",label:"SGB - 4D"},{value:"SGB - 4E",label:"SGB - 4E"},{value:"SGB - 4F",label:"SGB - 4F"},{value:"SGB - 4G",label:"SGB - 4G"},{value:"SGB - 4H",label:"SGB - 4H"},{value:"Special 1",label:"Especial 1"},{value:"Special 2",label:"Especial 2"},{value:"Special 3",label:"Especial 3"},{value:"Special 4 (TI-83 Legacy)",label:"Special 4 (TI-83 Legacy)"},{value:"TWB64 - Pack 1",label:"TWB64 - Paquete 1"},{value:"TWB64 - Pack 2",label:"TWB64 - Paquete 2"},{value:"TWB64 - Pack 3",label:"TWB64 - Paquete 3"},{value:"PixelShift - Pack 1",label:"PixelShift - Paquete 1"}],defaultValue:"GB - DMG"},{id:"gambatte_gb_palette_twb64_1",label:"gambatte_gb_palette_twb64_1",choices:[{value:"TWB64 001 - Aqours Blue",label:"TWB64 001 - Aqours Blue"},{value:"TWB64 002 - Anime Expo Ver.",label:"TWB64 002 - Anime Expo Ver."},{value:"TWB64 003 - SpongeBob Yellow",label:"TWB64 003 - SpongeBob Yellow"},{value:"TWB64 004 - Patrick Star Pink",label:"TWB64 004 - Patrick Star Pink"},{value:"TWB64 005 - Neon Red",label:"TWB64 005 - Coloráu neón"},{value:"TWB64 006 - Neon Blue",label:"TWB64 006 - Azul neón"},{value:"TWB64 007 - Neon Yellow",label:"TWB64 007 - Mariellu neón"},{value:"TWB64 008 - Neon Green",label:"TWB64 008 - Verde neón"},{value:"TWB64 009 - Neon Pink",label:"TWB64 009 - Rosa neón"},{value:"TWB64 010 - Mario Red",label:"TWB64 010 - Mario Red"},{value:"TWB64 011 - Nick Orange",label:"TWB64 011 - Nick Orange"},{value:"TWB64 012 - Virtual Vision",label:"TWB64 012 - Virtual Vision"},{value:"TWB64 013 - Golden Wild",label:"TWB64 013 - Golden Wild"},{value:"TWB64 014 - DMG-099",label:"TWB64 014 - DMG-099"},{value:"TWB64 015 - Classic Blurple",label:"TWB64 015 - Classic Blurple"},{value:"TWB64 016 - 765 Production Ver.",label:"TWB64 016 - 765 Production Ver."},{value:"TWB64 017 - Superball Ivory",label:"TWB64 017 - Superball Ivory"},{value:"TWB64 018 - Crunchyroll Orange",label:"TWB64 018 - Crunchyroll Orange"},{value:"TWB64 019 - Muse Pink",label:"TWB64 019 - Muse Pink"},{value:"TWB64 020 - School Idol Blue",label:"TWB64 020 - School Idol Blue"},{value:"TWB64 021 - Gamate Ver.",label:"TWB64 021 - Gamate Ver."},{value:"TWB64 022 - Greenscale Ver.",label:"TWB64 022 - Greenscale Ver."},{value:"TWB64 023 - Odyssey Gold",label:"TWB64 023 - Odyssey Gold"},{value:"TWB64 024 - Super Saiyan God",label:"TWB64 024 - Super Saiyan God"},{value:"TWB64 025 - Super Saiyan Blue",label:"TWB64 025 - Super Saiyan Blue"},{value:"TWB64 026 - ANIMAX BLUE",label:"TWB64 026 - ANIMAX BLUE"},{value:"TWB64 027 - BMO Ver.",label:"TWB64 027 - BMO Ver."},{value:"TWB64 028 - Game.com Ver.",label:"TWB64 028 - Game.com Ver."},{value:"TWB64 029 - Sanrio Pink",label:"TWB64 029 - Sanrio Pink"},{value:"TWB64 030 - Timmy Turner Pink",label:"TWB64 030 - Timmy Turner Pink"},{value:"TWB64 031 - Fairly OddPalette",label:"TWB64 031 - Fairly OddPalette"},{value:"TWB64 032 - Danny Phantom Silver",label:"TWB64 032 - Danny Phantom Silver"},{value:"TWB64 033 - Link's Awakening DX Ver.",label:"TWB64 033 - Link's Awakening DX Ver."},{value:"TWB64 034 - Travel Wood",label:"TWB64 034 - Travel Wood"},{value:"TWB64 035 - Pokemon Ver.",label:"TWB64 035 - Pokemon Ver."},{value:"TWB64 036 - Game Grump Orange",label:"TWB64 036 - Game Grump Orange"},{value:"TWB64 037 - Scooby-Doo Mystery Ver.",label:"TWB64 037 - Scooby-Doo Mystery Ver."},{value:"TWB64 038 - Pokemon mini Ver.",label:"TWB64 038 - Pokemon mini Ver."},{value:"TWB64 039 - Supervision Ver.",label:"TWB64 039 - Supervision Ver."},{value:"TWB64 040 - DMG Ver.",label:"TWB64 040 - DMG Ver."},{value:"TWB64 041 - Pocket Ver.",label:"TWB64 041 - Pocket Ver."},{value:"TWB64 042 - Light Ver.",label:"TWB64 042 - Light Ver."},{value:"TWB64 043 - All Might Hero Palette",label:"TWB64 043 - All Might Hero Palette"},{value:"TWB64 044 - U.A. High School Uniform",label:"TWB64 044 - U.A. High School Uniform"},{value:"TWB64 045 - Pikachu Yellow",label:"TWB64 045 - Mariellu Pikachu"},{value:"TWB64 046 - Eevee Brown",label:"TWB64 046 - Marrón Eevee"},{value:"TWB64 047 - Microvision Ver.",label:"TWB64 047 - Microvision Ver."},{value:"TWB64 048 - TI-83 Ver.",label:"TWB64 048 - TI-83 Ver."},{value:"TWB64 049 - Aegis Cherry",label:"TWB64 049 - Aegis Cherry"},{value:"TWB64 050 - Labo Fawn",label:"TWB64 050 - Labo Fawn"},{value:"TWB64 051 - MILLION LIVE GOLD!",label:"TWB64 051 - MILLION LIVE GOLD!"},{value:"TWB64 052 - Squidward Sea Foam Green",label:"TWB64 052 - Squidward Sea Foam Green"},{value:"TWB64 053 - VMU Ver.",label:"TWB64 053 - VMU Ver."},{value:"TWB64 054 - Game Master Ver.",label:"TWB64 054 - Game Master Ver."},{value:"TWB64 055 - Android Green",label:"TWB64 055 - Verde Android"},{value:"TWB64 056 - Amazon Vision",label:"TWB64 056 - Amazon Vision"},{value:"TWB64 057 - Google Red",label:"TWB64 057 - Coloráu Google"},{value:"TWB64 058 - Google Blue",label:"TWB64 058 - Azul Google"},{value:"TWB64 059 - Google Yellow",label:"TWB64 059 - Mariellu Google"},{value:"TWB64 060 - Google Green",label:"TWB64 060 - Verde Google"},{value:"TWB64 061 - WonderSwan Ver.",label:"TWB64 061 - WonderSwan Ver."},{value:"TWB64 062 - Neo Geo Pocket Ver.",label:"TWB64 062 - Neo Geo Pocket Ver."},{value:"TWB64 063 - Dew Green",label:"TWB64 063 - Dew Green"},{value:"TWB64 064 - Coca-Cola Vision",label:"TWB64 064 - Coca-Cola Vision"},{value:"TWB64 065 - GameKing Ver.",label:"TWB64 065 - GameKing Ver."},{value:"TWB64 066 - Do The Dew Ver.",label:"TWB64 066 - Do The Dew Ver."},{value:"TWB64 067 - Digivice Ver.",label:"TWB64 067 - Digivice Ver."},{value:"TWB64 068 - Bikini Bottom Ver.",label:"TWB64 068 - Bikini Bottom Ver."},{value:"TWB64 069 - Blossom Pink",label:"TWB64 069 - Blossom Pink"},{value:"TWB64 070 - Bubbles Blue",label:"TWB64 070 - Bubbles Blue"},{value:"TWB64 071 - Buttercup Green",label:"TWB64 071 - Buttercup Green"},{value:"TWB64 072 - NASCAR Ver.",label:"TWB64 072 - NASCAR Ver."},{value:"TWB64 073 - Lemon-Lime Green",label:"TWB64 073 - Lemon-Lime Green"},{value:"TWB64 074 - Mega Man V Ver.",label:"TWB64 074 - Mega Man V Ver."},{value:"TWB64 075 - Tamagotchi Ver.",label:"TWB64 075 - Tamagotchi Ver."},{value:"TWB64 076 - Phantom Red",label:"TWB64 076 - Phantom Red"},{value:"TWB64 077 - Halloween Ver.",label:"TWB64 077 - Halloween Ver."},{value:"TWB64 078 - Christmas Ver.",label:"TWB64 078 - Christmas Ver."},{value:"TWB64 079 - Cardcaptor Pink",label:"TWB64 079 - Cardcaptor Pink"},{value:"TWB64 080 - Pretty Guardian Gold",label:"TWB64 080 - Pretty Guardian Gold"},{value:"TWB64 081 - Camouflage Ver.",label:"TWB64 081 - Camouflage Ver."},{value:"TWB64 082 - Legendary Super Saiyan",label:"TWB64 082 - Legendary Super Saiyan"},{value:"TWB64 083 - Super Saiyan Rose",label:"TWB64 083 - Super Saiyan Rose"},{value:"TWB64 084 - Super Saiyan",label:"TWB64 084 - Super Saiyan"},{value:"TWB64 085 - Perfected Ultra Instinct",label:"TWB64 085 - Perfected Ultra Instinct"},{value:"TWB64 086 - Saint Snow Red",label:"TWB64 086 - Saint Snow Red"},{value:"TWB64 087 - Yellow Banana",label:"TWB64 087 - Yellow Banana"},{value:"TWB64 088 - Green Banana",label:"TWB64 088 - Green Banana"},{value:"TWB64 089 - Super Saiyan 3",label:"TWB64 089 - Super Saiyan 3"},{value:"TWB64 090 - Super Saiyan Blue Evolved",label:"TWB64 090 - Super Saiyan Blue Evolved"},{value:"TWB64 091 - Pocket Tales Ver.",label:"TWB64 091 - Pocket Tales Ver."},{value:"TWB64 092 - Investigation Yellow",label:"TWB64 092 - Investigation Yellow"},{value:"TWB64 093 - S.E.E.S. Blue",label:"TWB64 093 - S.E.E.S. Blue"},{value:"TWB64 094 - Ultra Instinct Sign",label:"TWB64 094 - Ultra Instinct Sign"},{value:"TWB64 095 - Hokage Orange",label:"TWB64 095 - Hokage Orange"},{value:"TWB64 096 - Straw Hat Red",label:"TWB64 096 - Straw Hat Red"},{value:"TWB64 097 - Sword Art Cyan",label:"TWB64 097 - Sword Art Cyan"},{value:"TWB64 098 - Deku Alpha Emerald",label:"TWB64 098 - Deku Alpha Emerald"},{value:"TWB64 099 - Blue Stripes Ver.",label:"TWB64 099 - Blue Stripes Ver."},{value:"TWB64 100 - Precure Marble Raspberry",label:"TWB64 100 - Precure Marble Raspberry"}],defaultValue:"TWB64 001 - Aqours Blue"},{id:"gambatte_gb_palette_twb64_2",label:"gambatte_gb_palette_twb64_2",choices:[{value:"TWB64 101 - 765PRO Pink",label:"TWB64 101 - Rosa 765PRO"},{value:"TWB64 102 - CINDERELLA Blue",label:"TWB64 102 - Azul CINDERELLA"},{value:"TWB64 103 - MILLION Yellow!",label:"TWB64 103 - MILLION Yellow!"},{value:"TWB64 104 - SideM Green",label:"TWB64 104 - Verde SideM"},{value:"TWB64 105 - SHINY Sky Blue",label:"TWB64 105 - SHINY Sky Blue"},{value:"TWB64 106 - Angry Volcano Ver.",label:"TWB64 106 - Angry Volcano Ver."},{value:"TWB64 107 - NBA Vision",label:"TWB64 107 - NBA Vision"},{value:"TWB64 108 - NFL Vision",label:"TWB64 108 - NFL Vision"},{value:"TWB64 109 - MLB Vision",label:"TWB64 109 - MLB Vision"},{value:"TWB64 110 - Anime Digivice Ver.",label:"TWB64 110 - Anime Digivice Ver."},{value:"TWB64 111 - Aquatic Iro",label:"TWB64 111 - Aquatic Iro"},{value:"TWB64 112 - Tea Midori",label:"TWB64 112 - Tea Midori"},{value:"TWB64 113 - Sakura Pink",label:"TWB64 113 - Sakura Pink"},{value:"TWB64 114 - Wisteria Murasaki",label:"TWB64 114 - Wisteria Murasaki"},{value:"TWB64 115 - Oni Aka",label:"TWB64 115 - Oni Aka"},{value:"TWB64 116 - Golden Kiiro",label:"TWB64 116 - Golden Kiiro"},{value:"TWB64 117 - Silver Shiro",label:"TWB64 117 - Silver Shiro"},{value:"TWB64 118 - Fruity Orange",label:"TWB64 118 - Fruity Orange"},{value:"TWB64 119 - AKB48 Pink",label:"TWB64 119 - Rosa AKB48"},{value:"TWB64 120 - Miku Blue",label:"TWB64 120 - Azul Miku"},{value:"TWB64 121 - Tri Digivice Ver.",label:"TWB64 121 - Tri Digivice Ver."},{value:"TWB64 122 - Survey Corps Uniform",label:"TWB64 122 - Survey Corps Uniform"},{value:"TWB64 123 - Island Green",label:"TWB64 123 - Island Green"},{value:"TWB64 124 - Nogizaka46 Purple",label:"TWB64 124 - Nogizaka46 Purple"},{value:"TWB64 125 - Ninja Turtle Green",label:"TWB64 125 - Ninja Turtle Green"},{value:"TWB64 126 - Slime Blue",label:"TWB64 126 - Slime Blue"},{value:"TWB64 127 - Lime Midori",label:"TWB64 127 - Lime Midori"},{value:"TWB64 128 - Ghostly Aoi",label:"TWB64 128 - Ghostly Aoi"},{value:"TWB64 129 - Retro Bogeda",label:"TWB64 129 - Retro Bogeda"},{value:"TWB64 130 - Royal Blue",label:"TWB64 130 - Royal Blue"},{value:"TWB64 131 - Neon Purple",label:"TWB64 131 - Moráu neón"},{value:"TWB64 132 - Neon Orange",label:"TWB64 132 - Naranxa neón"},{value:"TWB64 133 - Moonlight Vision",label:"TWB64 133 - Moonlight Vision"},{value:"TWB64 134 - Rising Sun Red",label:"TWB64 134 - Rising Sun Red"},{value:"TWB64 135 - Burger King Color Combo",label:"TWB64 135 - Burger King Color Combo"},{value:"TWB64 136 - Grand Zeno Coat",label:"TWB64 136 - Grand Zeno Coat"},{value:"TWB64 137 - Pac-Man Yellow",label:"TWB64 137 - Mariellu Pac-Man"},{value:"TWB64 138 - Irish Green",label:"TWB64 138 - Verde irlandés"},{value:"TWB64 139 - Goku Gi",label:"TWB64 139 - Goku Gi"},{value:"TWB64 140 - Dragon Ball Orange",label:"TWB64 140 - Dragon Ball Orange"},{value:"TWB64 141 - Christmas Gold",label:"TWB64 141 - Christmas Gold"},{value:"TWB64 142 - Pepsi Vision",label:"TWB64 142 - Pepsi Vision"},{value:"TWB64 143 - Bubblun Green",label:"TWB64 143 - Bubblun Green"},{value:"TWB64 144 - Bobblun Blue",label:"TWB64 144 - Bobblun Blue"},{value:"TWB64 145 - Baja Blast Storm",label:"TWB64 145 - Baja Blast Storm"},{value:"TWB64 146 - Olympic Gold",label:"TWB64 146 - Olympic Gold"},{value:"TWB64 147 - LisAni Orange!",label:"TWB64 147 - LisAni Orange!"},{value:"TWB64 148 - Liella Purple!",label:"TWB64 148 - Liella Purple!"},{value:"TWB64 149 - Olympic Silver",label:"TWB64 149 - Olympic Silver"},{value:"TWB64 150 - Olympic Bronze",label:"TWB64 150 - Olympic Bronze"},{value:"TWB64 151 - ANA Flight Blue",label:"TWB64 151 - ANA Flight Blue"},{value:"TWB64 152 - Nijigasaki Orange",label:"TWB64 152 - Nijigasaki Orange"},{value:"TWB64 153 - Holoblue",label:"TWB64 153 - Holoblue"},{value:"TWB64 154 - WWE White and Red",label:"TWB64 154 - WWE White and Red"},{value:"TWB64 155 - Yoshi Egg Green",label:"TWB64 155 - Yoshi Egg Green"},{value:"TWB64 156 - Pokedex Red",label:"TWB64 156 - Coloráu Pokédex"},{value:"TWB64 157 - FamilyMart Vision",label:"TWB64 157 - FamilyMart Vision"},{value:"TWB64 158 - Xbox Green",label:"TWB64 158 - Verde Xbox"},{value:"TWB64 159 - Sonic Mega Blue",label:"TWB64 159 - Sonic Mega Blue"},{value:"TWB64 160 - Sprite Green",label:"TWB64 160 - Sprite Green"},{value:"TWB64 161 - Scarlett Green",label:"TWB64 161 - Scarlett Green"},{value:"TWB64 162 - Glitchy Blue",label:"TWB64 162 - Glitchy Blue"},{value:"TWB64 163 - Classic LCD",label:"TWB64 163 - Classic LCD"},{value:"TWB64 164 - 3DS Virtual Console Ver.",label:"TWB64 164 - 3DS Virtual Console Ver."},{value:"TWB64 165 - PocketStation Ver.",label:"TWB64 165 - PocketStation Ver."},{value:"TWB64 166 - Timeless Gold and Red",label:"TWB64 166 - Timeless Gold and Red"},{value:"TWB64 167 - Smurfy Blue",label:"TWB64 167 - Azul estrunfín"},{value:"TWB64 168 - Swampy Ogre Green",label:"TWB64 168 - Swampy Ogre Green"},{value:"TWB64 169 - Sailor Spinach Green",label:"TWB64 169 - Sailor Spinach Green"},{value:"TWB64 170 - Shenron Green",label:"TWB64 170 - Shenron Green"},{value:"TWB64 171 - Berserk Blood",label:"TWB64 171 - Berserk Blood"},{value:"TWB64 172 - Super Star Pink",label:"TWB64 172 - Super Star Pink"},{value:"TWB64 173 - Gamebuino Classic Ver.",label:"TWB64 173 - Gamebuino Classic Ver."},{value:"TWB64 174 - Barbie Pink",label:"TWB64 174 - Rosa Barbie"},{value:"TWB64 175 - YOASOBI AMARANTH",label:"TWB64 175 - YOASOBI AMARANTH"},{value:"TWB64 176 - Nokia 3310 Ver.",label:"TWB64 176 - Nokia 3310 Ver."},{value:"TWB64 177 - Clover Green",label:"TWB64 177 - Clover Green"},{value:"TWB64 178 - Goku GT Gi",label:"TWB64 178 - Goku GT Gi"},{value:"TWB64 179 - Famicom Disk Yellow",label:"TWB64 179 - Famicom Disk Yellow"},{value:"TWB64 180 - Team Rocket Uniform",label:"TWB64 180 - Team Rocket Uniform"},{value:"TWB64 181 - SEIKO Timely Vision",label:"TWB64 181 - SEIKO Timely Vision"},{value:"TWB64 182 - PASTEL109",label:"TWB64 182 - PASTEL109"},{value:"TWB64 183 - Doraemon Tricolor",label:"TWB64 183 - Doraemon Tricolor"},{value:"TWB64 184 - Fury Blue",label:"TWB64 184 - Fury Blue"},{value:"TWB64 185 - GOOD SMILE VISION",label:"TWB64 185 - GOOD SMILE VISION"},{value:"TWB64 186 - Puyo Puyo Green",label:"TWB64 186 - Puyo Puyo Green"},{value:"TWB64 187 - Circle K Color Combo",label:"TWB64 187 - Circle K Color Combo"},{value:"TWB64 188 - Pizza Hut Red",label:"TWB64 188 - Coloráu Pizza Hut"},{value:"TWB64 189 - Emerald Green",label:"TWB64 189 - Verde esmeralda"},{value:"TWB64 190 - Grand Ivory",label:"TWB64 190 - Grand Ivory"},{value:"TWB64 191 - Demon's Gold",label:"TWB64 191 - Demon's Gold"},{value:"TWB64 192 - SEGA Tokyo Blue",label:"TWB64 192 - Azul SEGA Tokiu"},{value:"TWB64 193 - Champion's Tunic",label:"TWB64 193 - Champion's Tunic"},{value:"TWB64 194 - DK Barrel Brown",label:"TWB64 194 - DK Barrel Brown"},{value:"TWB64 195 - EVA-01",label:"TWB64 195 - EVA-01"},{value:"TWB64 196 - Wild West Vision",label:"TWB64 196 - Wild West Vision"},{value:"TWB64 197 - Optimus Prime Palette",label:"TWB64 197 - Optimus Prime Palette"},{value:"TWB64 198 - Niconico Sea Green",label:"TWB64 198 - Niconico Sea Green"},{value:"TWB64 199 - Duracell Copper",label:"TWB64 199 - Duracell Copper"},{value:"TWB64 200 - TOKYO SKYTREE CLOUDY BLUE",label:"TWB64 200 - TOKYO SKYTREE CLOUDY BLUE"}],defaultValue:"TWB64 101 - 765PRO Pink"},{id:"gambatte_gb_palette_twb64_3",label:"gambatte_gb_palette_twb64_3",choices:[{value:"TWB64 201 - DMG-GOLD",label:"TWB64 201 - DMG-GOLD"},{value:"TWB64 202 - LCD Clock Green",label:"TWB64 202 - LCD Clock Green"},{value:"TWB64 203 - Famicom Frenzy",label:"TWB64 203 - Famicom Frenzy"},{value:"TWB64 204 - DK Arcade Blue",label:"TWB64 204 - DK Arcade Blue"},{value:"TWB64 205 - Advanced Indigo",label:"TWB64 205 - Advanced Indigo"},{value:"TWB64 206 - Ultra Black",label:"TWB64 206 - Ultra Black"},{value:"TWB64 207 - Chaos Emerald Green",label:"TWB64 207 - Chaos Emerald Green"},{value:"TWB64 208 - Blue Bomber Vision",label:"TWB64 208 - Blue Bomber Vision"},{value:"TWB64 209 - Krispy Kreme Vision",label:"TWB64 209 - Krispy Kreme Vision"},{value:"TWB64 210 - Steam Gray",label:"TWB64 210 - Steam Gray"},{value:"TWB64 211 - Dream Land GB Ver.",label:"TWB64 211 - Dream Land GB Ver."},{value:"TWB64 212 - Pokemon Pinball Ver.",label:"TWB64 212 - Pokemon Pinball Ver."},{value:"TWB64 213 - Poketch Ver.",label:"TWB64 213 - Poketch Ver."},{value:"TWB64 214 - COLLECTION of SaGa Ver.",label:"TWB64 214 - COLLECTION of SaGa Ver."},{value:"TWB64 215 - Rocky-Valley Holiday",label:"TWB64 215 - Rocky-Valley Holiday"},{value:"TWB64 216 - Giga Kiwi DMG",label:"TWB64 216 - Giga Kiwi DMG"},{value:"TWB64 217 - DMG Pea Green",label:"TWB64 217 - DMG Pea Green"},{value:"TWB64 218 - Timing Hero Ver.",label:"TWB64 218 - Timing Hero Ver."},{value:"TWB64 219 - Invincible Yellow and Blue",label:"TWB64 219 - Invincible Yellow and Blue"},{value:"TWB64 220 - Grinchy Green",label:"TWB64 220 - Grinchy Green"},{value:"TWB64 221 - Animate Vision",label:"TWB64 221 - Animate Vision"},{value:"TWB64 222 - School Idol Mix",label:"TWB64 222 - School Idol Mix"},{value:"TWB64 223 - Green Awakening",label:"TWB64 223 - Green Awakening"},{value:"TWB64 224 - Goomba Brown",label:"TWB64 224 - Goomba Brown"},{value:"TWB64 225 - WarioWare MicroBlue",label:"TWB64 225 - WarioWare MicroBlue"},{value:"TWB64 226 - KonoSuba Sherbet",label:"TWB64 226 - KonoSuba Sherbet"},{value:"TWB64 227 - Spooky Purple",label:"TWB64 227 - Spooky Purple"},{value:"TWB64 228 - Treasure Gold",label:"TWB64 228 - Treasure Gold"},{value:"TWB64 229 - Cherry Blossom Pink",label:"TWB64 229 - Cherry Blossom Pink"},{value:"TWB64 230 - Golden Trophy",label:"TWB64 230 - Troféu d'oru"},{value:"TWB64 231 - Glacial Winter Blue",label:"TWB64 231 - Glacial Winter Blue"},{value:"TWB64 232 - Leprechaun Green",label:"TWB64 232 - Leprechaun Green"},{value:"TWB64 233 - SAITAMA SUPER BLUE",label:"TWB64 233 - SAITAMA SUPER BLUE"},{value:"TWB64 234 - SAITAMA SUPER GREEN",label:"TWB64 234 - SAITAMA SUPER GREEN"},{value:"TWB64 235 - Duolingo Green",label:"TWB64 235 - Duolingo Green"},{value:"TWB64 236 - Super Mushroom Vision",label:"TWB64 236 - Super Mushroom Vision"},{value:"TWB64 237 - Ancient Hisuian Brown",label:"TWB64 237 - Ancient Hisuian Brown"},{value:"TWB64 238 - Sky Pop Ivory",label:"TWB64 238 - Sky Pop Ivory"},{value:"TWB64 239 - LAWSON BLUE",label:"TWB64 239 - LAWSON BLUE"},{value:"TWB64 240 - Anime Expo Red",label:"TWB64 240 - Anime Expo Red"},{value:"TWB64 241 - Brilliant Diamond Blue",label:"TWB64 241 - Brilliant Diamond Blue"},{value:"TWB64 242 - Shining Pearl Pink",label:"TWB64 242 - Shining Pearl Pink"},{value:"TWB64 243 - Funimation Melon",label:"TWB64 243 - Funimation Melon"},{value:"TWB64 244 - Teyvat Brown",label:"TWB64 244 - Teyvat Brown"},{value:"TWB64 245 - Chozo Blue",label:"TWB64 245 - Chozo Blue"},{value:"TWB64 246 - Spotify Green",label:"TWB64 246 - Verde Spotify"},{value:"TWB64 247 - Dr Pepper Red",label:"TWB64 247 - Dr Pepper Red"},{value:"TWB64 248 - NHK Silver Gray",label:"TWB64 248 - NHK Silver Gray"},{value:"TWB64 249 - Dunkin' Vision",label:"TWB64 249 - Dunkin' Vision"},{value:"TWB64 250 - Deku Gamma Palette",label:"TWB64 250 - Deku Gamma Palette"},{value:"TWB64 251 - Universal Studios Blue",label:"TWB64 251 - Universal Studios Blue"},{value:"TWB64 252 - Hogwarts Goldius",label:"TWB64 252 - Hogwarts Goldius"},{value:"TWB64 253 - Kentucky Fried Red",label:"TWB64 253 - Kentucky Fried Red"},{value:"TWB64 254 - Cheeto Orange",label:"TWB64 254 - Cheeto Orange"},{value:"TWB64 255 - Namco Idol Pink",label:"TWB64 255 - Namco Idol Pink"},{value:"TWB64 256 - Domino's Pizza Vision",label:"TWB64 256 - Domino's Pizza Vision"},{value:"TWB64 257 - Pac-Man Vision",label:"TWB64 257 - Pac-Man Vision"},{value:"TWB64 258 - Bill's PC Screen",label:"TWB64 258 - Bill's PC Screen"},{value:"TWB64 259 - Ebott Prolouge",label:"TWB64 259 - Ebott Prolouge"},{value:"TWB64 260 - Fool's Gold and Silver",label:"TWB64 260 - Fool's Gold and Silver"},{value:"TWB64 261 - UTA VISION",label:"TWB64 261 - UTA VISION"},{value:"TWB64 262 - Metallic Paldea Brass",label:"TWB64 262 - Metallic Paldea Brass"},{value:"TWB64 263 - Classy Christmas",label:"TWB64 263 - Classy Christmas"},{value:"TWB64 264 - Winter Christmas",label:"TWB64 264 - Winter Christmas"},{value:"TWB64 265 - IDOL WORLD TRICOLOR!!!",label:"TWB64 265 - IDOL WORLD TRICOLOR!!!"},{value:"TWB64 266 - Inkling Tricolor",label:"TWB64 266 - Inkling Tricolor"},{value:"TWB64 267 - 7-Eleven Color Combo",label:"TWB64 267 - 7-Eleven Color Combo"},{value:"TWB64 268 - PAC-PALETTE",label:"TWB64 268 - PAC-PALETTE"},{value:"TWB64 269 - Vulnerable Blue",label:"TWB64 269 - Vulnerable Blue"},{value:"TWB64 270 - Nightvision Green",label:"TWB64 270 - Nightvision Green"},{value:"TWB64 271 - Bandai Namco Tricolor",label:"TWB64 271 - Bandai Namco Tricolor"},{value:"TWB64 272 - Gold, Silver, and Bronze",label:"TWB64 272 - Gold, Silver, and Bronze"},{value:"TWB64 273 - Deku Vigilante Palette",label:"TWB64 273 - Deku Vigilante Palette"},{value:"TWB64 274 - Super Famicom Supreme",label:"TWB64 274 - Super Famicom Supreme"},{value:"TWB64 275 - Absorbent and Yellow",label:"TWB64 275 - Absorbent and Yellow"},{value:"TWB64 276 - 765PRO TRICOLOR",label:"TWB64 276 - 765PRO TRICOLOR"},{value:"TWB64 277 - GameCube Glimmer",label:"TWB64 277 - GameCube Glimmer"},{value:"TWB64 278 - 1st Vision Pastel",label:"TWB64 278 - 1st Vision Pastel"},{value:"TWB64 279 - Perfect Majin Emperor",label:"TWB64 279 - Perfect Majin Emperor"},{value:"TWB64 280 - J-Pop Idol Sherbet",label:"TWB64 280 - J-Pop Idol Sherbet"},{value:"TWB64 281 - Ryuuguu Sunset",label:"TWB64 281 - Ryuuguu Sunset"},{value:"TWB64 282 - Tropical Starfall",label:"TWB64 282 - Tropical Starfall"},{value:"TWB64 283 - Colorful Horizons",label:"TWB64 283 - Colorful Horizons"},{value:"TWB64 284 - BLACKPINK BLINK PINK",label:"TWB64 284 - BLACKPINK BLINK PINK"},{value:"TWB64 285 - DMG-SWITCH",label:"TWB64 285 - DMG-SWITCH"},{value:"TWB64 286 - POCKET SWITCH",label:"TWB64 286 - POCKET SWITCH"},{value:"TWB64 287 - Sunny Passion Paradise",label:"TWB64 287 - Sunny Passion Paradise"},{value:"TWB64 288 - Saiyan Beast Silver",label:"TWB64 288 - Saiyan Beast Silver"},{value:"TWB64 289 - RADIANT SMILE RAMP",label:"TWB64 289 - RADIANT SMILE RAMP"},{value:"TWB64 290 - A-RISE BLUE",label:"TWB64 290 - A-RISE BLUE"},{value:"TWB64 291 - TROPICAL TWICE APRICOT",label:"TWB64 291 - TROPICAL TWICE APRICOT"},{value:"TWB64 292 - Odyssey Boy",label:"TWB64 292 - Odyssey Boy"},{value:"TWB64 293 - Frog Coin Green",label:"TWB64 293 - Frog Coin Green"},{value:"TWB64 294 - Garfield Vision",label:"TWB64 294 - Garfield Vision"},{value:"TWB64 295 - Bedrock Caveman Vision",label:"TWB64 295 - Bedrock Caveman Vision"},{value:"TWB64 296 - BANGTAN ARMY PURPLE",label:"TWB64 296 - BANGTAN ARMY PURPLE"},{value:"TWB64 297 - LE SSERAFIM FEARLESS BLUE",label:"TWB64 297 - LE SSERAFIM FEARLESS BLUE"},{value:"TWB64 298 - Baja Blast Beach",label:"TWB64 298 - Baja Blast Beach"},{value:"TWB64 299 - 3DS Virtual Console Green",label:"TWB64 299 - 3DS Virtual Console Green"},{value:"TWB64 300 - Wonder Purple",label:"TWB64 300 - Wonder Purple"}],defaultValue:"TWB64 201 - DMG-GOLD"},{id:"gambatte_gb_palette_pixelshift_1",label:"gambatte_gb_palette_pixelshift_1",choices:[{value:"PixelShift 01 - Arctic Green",label:"PixelShift 01 - Arctic Green"},{value:"PixelShift 02 - Arduboy",label:"PixelShift 02 - Arduboy"},{value:"PixelShift 03 - BGB 0.3 Emulator",label:"PixelShift 03 - BGB 0.3 Emulator"},{value:"PixelShift 04 - Camouflage",label:"PixelShift 04 - Camouflage"},{value:"PixelShift 05 - Chocolate Bar",label:"PixelShift 05 - Chocolate Bar"},{value:"PixelShift 06 - CMYK",label:"PixelShift 06 - CMYK"},{value:"PixelShift 07 - Cotton Candy",label:"PixelShift 07 - Cotton Candy"},{value:"PixelShift 08 - Easy Greens",label:"PixelShift 08 - Easy Greens"},{value:"PixelShift 09 - Gamate",label:"PixelShift 09 - Gamate"},{value:"PixelShift 10 - Game Boy Light",label:"PixelShift 10 - Game Boy Light"},{value:"PixelShift 11 - Game Boy Pocket",label:"PixelShift 11 - Game Boy Pocket"},{value:"PixelShift 12 - Game Boy Pocket Alt",label:"PixelShift 12 - Game Boy Pocket Alt"},{value:"PixelShift 13 - Game Pocket Computer",label:"PixelShift 13 - Game Pocket Computer"},{value:"PixelShift 14 - Game & Watch Ball",label:"PixelShift 14 - Game & Watch Ball"},{value:"PixelShift 15 - GB Backlight Blue",label:"PixelShift 15 - GB Backlight Blue"},{value:"PixelShift 16 - GB Backlight Faded",label:"PixelShift 16 - GB Backlight Faded"},{value:"PixelShift 17 - GB Backlight Orange",label:"PixelShift 17 - GB Backlight Orange"},{value:"PixelShift 18 - GB Backlight White ",label:"PixelShift 18 - GB Backlight White "},{value:"PixelShift 19 - GB Backlight Yellow Dark",label:"PixelShift 19 - GB Backlight Yellow Dark"},{value:"PixelShift 20 - GB Bootleg",label:"PixelShift 20 - GB Bootleg"},{value:"PixelShift 21 - GB Hunter",label:"PixelShift 21 - GB Hunter"},{value:"PixelShift 22 - GB Kiosk",label:"PixelShift 22 - GB Kiosk"},{value:"PixelShift 23 - GB Kiosk 2",label:"PixelShift 23 - GB Kiosk 2"},{value:"PixelShift 24 - GB New",label:"PixelShift 24 - GB New"},{value:"PixelShift 25 - GB Nuked",label:"PixelShift 25 - GB Nuked"},{value:"PixelShift 26 - GB Old",label:"PixelShift 26 - GB Old"},{value:"PixelShift 27 - GBP Bivert",label:"PixelShift 27 - GBP Bivert"},{value:"PixelShift 28 - GB Washed Yellow Backlight",label:"PixelShift 28 - GB Washed Yellow Backlight"},{value:"PixelShift 29 - Ghost",label:"PixelShift 29 - Ghost"},{value:"PixelShift 30 - Glow In The Dark",label:"PixelShift 30 - Glow In The Dark"},{value:"PixelShift 31 - Gold Bar",label:"PixelShift 31 - Gold Bar"},{value:"PixelShift 32 - Grapefruit",label:"PixelShift 32 - Grapefruit"},{value:"PixelShift 33 - Gray Green Mix",label:"PixelShift 33 - Gray Green Mix"},{value:"PixelShift 34 - Missingno",label:"PixelShift 34 - Missingno"},{value:"PixelShift 35 - MS-Dos",label:"PixelShift 35 - MS-DOS"},{value:"PixelShift 36 - Newspaper",label:"PixelShift 36 - Newspaper"},{value:"PixelShift 37 - Pip-Boy",label:"PixelShift 37 - Pip-Boy"},{value:"PixelShift 38 - Pocket Girl",label:"PixelShift 38 - Pocket Girl"},{value:"PixelShift 39 - Silhouette",label:"PixelShift 39 - Silhouette"},{value:"PixelShift 40 - Sunburst",label:"PixelShift 40 - Sunburst"},{value:"PixelShift 41 - Technicolor",label:"PixelShift 41 - Technicolor"},{value:"PixelShift 42 - Tron",label:"PixelShift 42 - Tron"},{value:"PixelShift 43 - Vaporwave",label:"PixelShift 43 - Vaporwave"},{value:"PixelShift 44 - Virtual Boy",label:"PixelShift 44 - Virtual Boy"},{value:"PixelShift 45 - Wish",label:"PixelShift 45 - Wish"}],defaultValue:"PixelShift 01 - Arctic Green"},{id:"gambatte_gbc_color_correction",label:"gambatte_gbc_color_correction",choices:[{value:"GBC only",label:"GBC only"},{value:"always",label:"Siempre"},{value:"disabled",label:"disabled"}],defaultValue:"GBC only"},{id:"gambatte_gbc_color_correction_mode",label:"gambatte_gbc_color_correction_mode",choices:[{value:"accurate",label:"accurate"},{value:"fast",label:"fast"}],defaultValue:"accurate"},{id:"gambatte_gbc_frontlight_position",label:"gambatte_gbc_frontlight_position",choices:[{value:"central",label:"central"},{value:"above screen",label:"above screen"},{value:"below screen",label:"below screen"}],defaultValue:"central"},{id:"gambatte_dark_filter_level",label:"gambatte_dark_filter_level",choices:[{value:"0",label:"0"},{value:"5",label:"5"},{value:"10",label:"10"},{value:"15",label:"15"},{value:"20",label:"20"},{value:"25",label:"25"},{value:"30",label:"30"},{value:"35",label:"35"},{value:"40",label:"40"},{value:"45",label:"45"},{value:"50",label:"50"}],defaultValue:"0"},{id:"gambatte_mix_frames",label:"gambatte_mix_frames",choices:[{value:"disabled",label:"disabled"},{value:"mix",label:"mix"},{value:"lcd_ghosting",label:"lcd_ghosting"},{value:"lcd_ghosting_fast",label:"lcd_ghosting_fast"}],defaultValue:"disabled"},{id:"gambatte_audio_resampler",label:"gambatte_audio_resampler",choices:[{value:"sinc",label:"sinc"},{value:"cc",label:"cc"}],defaultValue:"sinc"},{id:"gambatte_gb_hwmode",label:"gambatte_gb_hwmode",choices:[{value:"Auto",label:"Auto"},{value:"GB",label:"GB"},{value:"GBC",label:"GBC"},{value:"GBA",label:"GBA"}],defaultValue:"Auto"},{id:"gambatte_gb_bootloader",label:"Usar el cargador d'arrinque oficial (ye obligatorio reaniciar)",description:"Activa la compatibilidá colos xestores d'arrinque de Game Boy ya Game Boy Color xunto colos sos logos animaos del aniciu.",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"enabled"},{id:"gambatte_up_down_allowed",label:"Permitir les direiciones opuestes",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"gambatte_turbo_period",label:"gambatte_turbo_period",choices:[{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"},{value:"11",label:"11"},{value:"12",label:"12"},{value:"13",label:"13"},{value:"14",label:"14"},{value:"15",label:"15"},{value:"16",label:"16"},{value:"17",label:"17"},{value:"18",label:"18"},{value:"19",label:"19"},{value:"20",label:"20"},{value:"21",label:"21"},{value:"22",label:"22"},{value:"23",label:"23"},{value:"24",label:"24"},{value:"25",label:"25"},{value:"26",label:"26"},{value:"27",label:"27"},{value:"28",label:"28"},{value:"29",label:"29"},{value:"30",label:"30"},{value:"31",label:"31"},{value:"32",label:"32"},{value:"33",label:"33"},{value:"34",label:"34"},{value:"35",label:"35"},{value:"36",label:"36"},{value:"37",label:"37"},{value:"38",label:"38"},{value:"39",label:"39"},{value:"40",label:"40"},{value:"41",label:"41"},{value:"42",label:"42"},{value:"43",label:"43"},{value:"44",label:"44"},{value:"45",label:"45"},{value:"46",label:"46"},{value:"47",label:"47"},{value:"48",label:"48"},{value:"49",label:"49"},{value:"50",label:"50"},{value:"51",label:"51"},{value:"52",label:"52"},{value:"53",label:"53"},{value:"54",label:"54"},{value:"55",label:"55"},{value:"56",label:"56"},{value:"57",label:"57"},{value:"58",label:"58"},{value:"59",label:"59"},{value:"60",label:"60"},{value:"61",label:"61"},{value:"62",label:"62"},{value:"63",label:"63"},{value:"64",label:"64"},{value:"65",label:"65"},{value:"66",label:"66"},{value:"67",label:"67"},{value:"68",label:"68"},{value:"69",label:"69"},{value:"70",label:"70"},{value:"71",label:"71"},{value:"72",label:"72"},{value:"73",label:"73"},{value:"74",label:"74"},{value:"75",label:"75"},{value:"76",label:"76"},{value:"77",label:"77"},{value:"78",label:"78"},{value:"79",label:"79"},{value:"80",label:"80"},{value:"81",label:"81"},{value:"82",label:"82"},{value:"83",label:"83"},{value:"84",label:"84"},{value:"85",label:"85"},{value:"86",label:"86"},{value:"87",label:"87"},{value:"88",label:"88"},{value:"89",label:"89"},{value:"90",label:"90"},{value:"91",label:"91"},{value:"92",label:"92"},{value:"93",label:"93"},{value:"94",label:"94"},{value:"95",label:"95"},{value:"96",label:"96"},{value:"97",label:"97"},{value:"98",label:"98"},{value:"99",label:"99"},{value:"100",label:"100"},{value:"101",label:"101"},{value:"102",label:"102"},{value:"103",label:"103"},{value:"104",label:"104"},{value:"105",label:"105"},{value:"106",label:"106"},{value:"107",label:"107"},{value:"108",label:"108"},{value:"109",label:"109"},{value:"110",label:"110"},{value:"111",label:"111"},{value:"112",label:"112"},{value:"113",label:"113"},{value:"114",label:"114"},{value:"115",label:"115"},{value:"116",label:"116"},{value:"117",label:"117"},{value:"118",label:"118"},{value:"119",label:"119"},{value:"120",label:"120"}],defaultValue:"4"},{id:"gambatte_rumble_level",label:"Fuercia del vibrador del mandu",choices:[{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"}],defaultValue:"10"}],mgba:[{id:"mgba_gb_model",label:"mgba_gb_model",category:"system",choices:[{value:"Autodetect",label:"Autodetect"},{value:"Game Boy",label:"Game Boy"},{value:"Super Game Boy",label:"Super Game Boy"},{value:"Game Boy Color",label:"Game Boy Color"},{value:"Game Boy Advance",label:"Game Boy Advance"}],defaultValue:"Autodetect"},{id:"mgba_use_bios",label:"mgba_use_bios",category:"system",choices:[{value:"ON",label:"enabled"},{value:"OFF",label:"disabled"}],defaultValue:"ON"},{id:"mgba_skip_bios",label:"mgba_skip_bios",category:"system",choices:[{value:"OFF",label:"disabled"},{value:"ON",label:"enabled"}],defaultValue:"OFF"},{id:"mgba_gb_colors",label:"mgba_gb_colors",category:"video",choices:[{value:"Grayscale",label:"Grayscale"}],defaultValue:"Grayscale"},{id:"mgba_gb_colors_preset",label:"mgba_gb_colors_preset",description:"Usa les paletes de los xuegos de Game Boy que tengan preaxustes en Game Boy Color o Super Game Boy.",category:"video",choices:[{value:"0",label:"0"},{value:"1",label:"Namás preaxustes de Game Boy Color"},{value:"2",label:"Namás preaxustes de Super Game Boy"},{value:"3",label:"Cualesquier preaxuste disponible"}],defaultValue:"0"},{id:"mgba_sgb_borders",label:"mgba_sgb_borders",category:"video",choices:[{value:"ON",label:"enabled"},{value:"OFF",label:"disabled"}],defaultValue:"ON"},{id:"mgba_color_correction",label:"mgba_color_correction",category:"video",choices:[{value:"OFF",label:"disabled"},{value:"GBA",label:"GBA"},{value:"GBC",label:"GBC"},{value:"Auto",label:"Auto"}],defaultValue:"OFF"},{id:"mgba_interframe_blending",label:"mgba_interframe_blending",category:"video",choices:[{value:"OFF",label:"disabled"},{value:"mix",label:"mix"},{value:"mix_smart",label:"mix_smart"},{value:"lcd_ghosting",label:"lcd_ghosting"},{value:"lcd_ghosting_fast",label:"lcd_ghosting_fast"}],defaultValue:"OFF"},{id:"mgba_audio_low_pass_filter",label:"mgba_audio_low_pass_filter",category:"audio",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"mgba_audio_low_pass_range",label:"mgba_audio_low_pass_range",category:"audio",choices:[{value:"5",label:"5"},{value:"10",label:"10"},{value:"15",label:"15"},{value:"20",label:"20"},{value:"25",label:"25"},{value:"30",label:"30"},{value:"35",label:"35"},{value:"40",label:"40"},{value:"45",label:"45"},{value:"50",label:"50"},{value:"55",label:"55"},{value:"60",label:"60"},{value:"65",label:"65"},{value:"70",label:"70"},{value:"75",label:"75"},{value:"80",label:"80"},{value:"85",label:"85"},{value:"90",label:"90"},{value:"95",label:"95"}],defaultValue:"60"},{id:"mgba_allow_opposing_directions",label:"mgba_allow_opposing_directions",category:"input",choices:[{value:"no",label:"disabled"},{value:"yes",label:"enabled"}],defaultValue:"no"},{id:"mgba_solar_sensor_level",label:"Nivel del sensor solar",category:"input",choices:[{value:"sensor",label:"sensor"},{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"}],defaultValue:"0"},{id:"mgba_force_gbp",label:"mgba_force_gbp",category:"input",choices:[{value:"OFF",label:"disabled"},{value:"ON",label:"enabled"}],defaultValue:"OFF"},{id:"mgba_idle_optimization",label:"mgba_idle_optimization",category:"performance",choices:[{value:"Remove Known",label:"Remove Known"},{value:"Detect and Remove",label:"Detect and Remove"},{value:"Don't Remove",label:"Don't Remove"}],defaultValue:"Remove Known"},{id:"mgba_frameskip",label:"mgba_frameskip",category:"performance",choices:[{value:"disabled",label:"disabled"},{value:"auto",label:"auto"},{value:"auto_threshold",label:"auto_threshold"},{value:"fixed_interval",label:"fixed_interval"}],defaultValue:"disabled"},{id:"mgba_frameskip_threshold",label:"mgba_frameskip_threshold",category:"performance",choices:[{value:"15",label:"15"},{value:"18",label:"18"},{value:"21",label:"21"},{value:"24",label:"24"},{value:"27",label:"27"},{value:"30",label:"30"},{value:"33",label:"33"},{value:"36",label:"36"},{value:"39",label:"39"},{value:"42",label:"42"},{value:"45",label:"45"},{value:"48",label:"48"},{value:"51",label:"51"},{value:"54",label:"54"},{value:"57",label:"57"},{value:"60",label:"60"}],defaultValue:"33"},{id:"mgba_frameskip_interval",label:"mgba_frameskip_interval",category:"performance",choices:[{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"}],defaultValue:"0"}],pcsx_rearmed:[{id:"pcsx_rearmed_region",label:"Region",description:"Specify which region the system is from. 'NTSC' is 60 Hz while 'PAL' is 50 Hz. 'Auto' will detect the region of the currently loaded content. Games may run faster or slower than normal if the incorrect region is selected.",category:"system",choices:[{value:"auto",label:"Auto"},{value:"NTSC",label:"NTSC"},{value:"PAL",label:"PAL"}],defaultValue:"auto"},{id:"pcsx_rearmed_bios",label:"BIOS Selection",description:"Specify which BIOS to use. 'Auto' will attempt to load a real bios file from the frontend 'system' directory, falling back to high level emulation if unavailable. 'HLE' forces high level BIOS emulation. It is recommended to use an official bios file for better compatibility.",category:"system",choices:[{value:"auto",label:"Auto"},{value:"HLE",label:"HLE"}],defaultValue:"auto"},{id:"pcsx_rearmed_show_bios_bootlogo",label:"Show BIOS Name/Boot Logo",description:"When using a custom BIOS file, enables the display of its file name in the OSD. Also specifies whether to show the BIOS logo when starting or selecting Reset. Warning: Enabling the logo may reduce game compatibility.",category:"system",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"},{value:"enabled_no_pcsx",label:"ON, w/o PCSXtm"}],defaultValue:"disabled"},{id:"pcsx_rearmed_memcard1",label:"Memory Card 1 Type (Restart)",description:"How to emulate the memory card in slot 1. 'Libretro' passes the card data to the frontend (usually saved as .srm). 'Game Code' saves it to a file named based on the serial, such as SCUS-00001_1.mcd, for compatibility with some other emulators.",category:"system",choices:[{value:"libretro",label:"Libretro (Default)"},{value:"serial",label:"Game Code (Serial)"},{value:"shared",label:"Shared Between All Games"},{value:"none",label:"No Memory Card"}],defaultValue:"libretro"},{id:"pcsx_rearmed_memcard2",label:"Memory Card 2 Type",description:"Same as above, but card in slot 2.",category:"system",choices:[{value:"serial",label:"Game Code (Serial)"},{value:"shared",label:"Shared Between All Games"},{value:"none",label:"No Memory Card"}],defaultValue:"shared"},{id:"pcsx_rearmed_psxclock",label:"PSX CPU Clock Speed (%)",description:"Overclock or under-clock the PSX CPU. Should be much less than 100 (something like 57) due to some real hardware slowdowns not being emulated. Usually should be left at 'Auto', else glitches or hangs are likely.",category:"system",choices:[{value:"auto",label:"Auto"},{value:"30",label:"30"},{value:"31",label:"31"},{value:"32",label:"32"},{value:"33",label:"33"},{value:"34",label:"34"},{value:"35",label:"35"},{value:"36",label:"36"},{value:"37",label:"37"},{value:"38",label:"38"},{value:"39",label:"39"},{value:"40",label:"40"},{value:"41",label:"41"},{value:"42",label:"42"},{value:"43",label:"43"},{value:"44",label:"44"},{value:"45",label:"45"},{value:"46",label:"46"},{value:"47",label:"47"},{value:"48",label:"48"},{value:"49",label:"49"},{value:"50",label:"50"},{value:"51",label:"51"},{value:"52",label:"52"},{value:"53",label:"53"},{value:"54",label:"54"},{value:"55",label:"55"},{value:"56",label:"56"},{value:"57",label:"57"},{value:"58",label:"58"},{value:"59",label:"59"},{value:"60",label:"60"},{value:"61",label:"61"},{value:"62",label:"62"},{value:"63",label:"63"},{value:"64",label:"64"},{value:"65",label:"65"},{value:"66",label:"66"},{value:"67",label:"67"},{value:"68",label:"68"},{value:"69",label:"69"},{value:"70",label:"70"},{value:"71",label:"71"},{value:"72",label:"72"},{value:"73",label:"73"},{value:"74",label:"74"},{value:"75",label:"75"},{value:"76",label:"76"},{value:"77",label:"77"},{value:"78",label:"78"},{value:"79",label:"79"},{value:"80",label:"80"},{value:"81",label:"81"},{value:"82",label:"82"},{value:"83",label:"83"},{value:"84",label:"84"},{value:"85",label:"85"},{value:"86",label:"86"},{value:"87",label:"87"},{value:"88",label:"88"},{value:"89",label:"89"},{value:"90",label:"90"},{value:"91",label:"91"},{value:"92",label:"92"},{value:"93",label:"93"},{value:"94",label:"94"},{value:"95",label:"95"},{value:"96",label:"96"},{value:"97",label:"97"},{value:"98",label:"98"},{value:"99",label:"99"},{value:"100",label:"100"}],defaultValue:"auto"},{id:"pcsx_rearmed_dithering",label:"Dithering Pattern",description:'Enable emulation of the dithering technique used by the PSX to smooth out color banding artifacts. "Force" enables it even if the game turns it off. Increases performance requirements.',category:"video",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"},{value:"force",label:"Force"}],defaultValue:"enabled"},{id:"pcsx_rearmed_frameskip_type",label:"Frameskip",description:"Skip frames to avoid audio buffer under-run (crackling). Improves performance at the expense of visual smoothness. 'Auto' skips frames when advised by the frontend. 'Auto (Threshold)' utilises the 'Frameskip Threshold (%)' setting. 'Fixed Interval' utilises the 'Frameskip Interval' setting.",category:"video",choices:[{value:"disabled",label:"disabled"},{value:"auto",label:"Auto"},{value:"auto_threshold",label:"Auto (Threshold)"},{value:"fixed_interval",label:"Fixed Interval"}],defaultValue:"disabled"},{id:"pcsx_rearmed_frameskip_threshold",label:"Frameskip Threshold (%)",description:"When 'Frameskip' is set to 'Auto (Threshold)', specifies the audio buffer occupancy threshold (percentage) below which frames will be skipped. Higher values reduce the risk of crackling by causing frames to be dropped more frequently.",category:"video",choices:[{value:"15",label:"15"},{value:"18",label:"18"},{value:"21",label:"21"},{value:"24",label:"24"},{value:"27",label:"27"},{value:"30",label:"30"},{value:"33",label:"33"},{value:"36",label:"36"},{value:"39",label:"39"},{value:"42",label:"42"},{value:"45",label:"45"},{value:"48",label:"48"},{value:"51",label:"51"},{value:"54",label:"54"},{value:"57",label:"57"},{value:"60",label:"60"},{value:"65",label:"65"},{value:"70",label:"70"},{value:"75",label:"75"},{value:"80",label:"80"}],defaultValue:"33"},{id:"pcsx_rearmed_frameskip_interval",label:"Frameskip Interval",description:"Specify the maximum number of frames that can be skipped before a new frame is rendered.",category:"video",choices:[{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"}],defaultValue:"3"},{id:"pcsx_rearmed_display_fps_v2",label:"Display Internal FPS",description:"Show the internal frame rate at which the emulated system is rendering content. Note: Requires on-screen notifications to be enabled in the libretro frontend.",category:"video",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"},{value:"extra",label:"extra"}],defaultValue:"disabled"},{id:"pcsx_rearmed_display_info",label:"Display Informational Notifications",description:"Shows things like unsafe hack options that are enabled and the BIOS name that is booting.",category:"video",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"enabled"},{id:"pcsx_rearmed_fractional_framerate",label:"Use fractional frame rate",description:'Instead of the exact 50 or 60 (maximum) fps for PAL/NTSC the real console runs closer to something like 49.75 and 59.81fps (varies slightly between hw versions). PCSX-ReARMed uses the former "round" framerates to better match modern displays, however that may cause audio/video desync in games like DDR and Spyro 2 (intro). With this option you can try to use fractional framerates.',category:"video",choices:[{value:"auto",label:"Auto"},{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"auto"},{id:"pcsx_rearmed_alt_flip",label:"Framebuffer readout",description:"Some games make changes to the framebuffer while it's being sent to the display, which is currently not emulated. However this option allows to choose if the emulator takes the video frame before the emulated PSX active display period ('Early') or after ('Late'). Normally this should be left at 'Auto'.",category:"video",choices:[{value:"auto",label:"Auto"},{value:"early",label:"Early"},{value:"late",label:"Late"}],defaultValue:"auto"},{id:"pcsx_rearmed_rgb32_output",label:"RGB32 output",description:"Improves color depth for true color modes (most FMVs and occasional title screens). Causes higher CPU usage due to double memory bandwidth requirement, even in 15bpp modes. Takes effect on game reload only (libretro limitation).",category:"video",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"pcsx_rearmed_scale_hires",label:"Hi-Res Downscaling",description:"When enabled, games that run in high resolution video modes (480i, 512i) will be downscaled to 320x240 by skipping lines and/or columns. May be useful on some devices with native 240p display resolutions that lack efficient hardware scaling.",category:"video",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"pcsx_rearmed_gpu_slow_llists",label:"(GPU) Slow linked list processing",description:"Slower but more accurate GPU linked list processing. Needed by only a few games like Vampire Hunter D. Should be autodetected in most cases.",category:"video",choices:[{value:"auto",label:"Auto"},{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"auto"},{id:"pcsx_rearmed_show_overscan",label:"(GPU) Horizontal overscan",description:"The PSX can display graphics way into the horizontal borders, even if most screens would crop it. This option tries to display all such graphics. Note that this may result in unusual resolutions that your device might not handle well. The 'Hack' option is intended for the widescreen hacks.",category:"video",choices:[{value:"disabled",label:"disabled"},{value:"auto",label:"Auto"},{value:"hack",label:"Hack"}],defaultValue:"disabled"},{id:"pcsx_rearmed_screen_centering",label:"(GPU) Screen centering",description:"The PSX has a feature allowing it to shift the image position on screen. Some (mostly PAL) games used this feature in a strange way making the image miscentered and causing uneven borders to appear. With 'Auto' the emulator tries to correct this miscentering automatically. 'Game-controlled' uses the settings supplied by the game. 'Manual' allows to override those values with the settings below.",category:"video",choices:[{value:"auto",label:"Auto"},{value:"game",label:"Game-controlled"},{value:"borderless",label:"Borderless"},{value:"manual",label:"Manual"}],defaultValue:"auto"},{id:"pcsx_rearmed_screen_centering_x",label:"(GPU) Manual position X",description:"X offset of the frame buffer. Only effective when 'Screen centering' is set to 'Manual'.",category:"video",choices:[{value:"-16",label:"-16"},{value:"-14",label:"-14"},{value:"-12",label:"-12"},{value:"-10",label:"-10"},{value:"-8",label:"-8"},{value:"-6",label:"-6"},{value:"-4",label:"-4"},{value:"-2",label:"-2"},{value:"0",label:"0"},{value:"2",label:"2"},{value:"4",label:"4"},{value:"6",label:"6"},{value:"8",label:"8"},{value:"10",label:"10"},{value:"12",label:"12"},{value:"14",label:"14"},{value:"16",label:"16"}],defaultValue:"0"},{id:"pcsx_rearmed_screen_centering_y",label:"(GPU) Manual position Y",description:"Y offset of the frame buffer. Only effective when 'Screen centering' is set to 'Manual'.",category:"video",choices:[{value:"-16",label:"-16"},{value:"-15",label:"-15"},{value:"-14",label:"-14"},{value:"-13",label:"-13"},{value:"-12",label:"-12"},{value:"-11",label:"-11"},{value:"-10",label:"-10"},{value:"-9",label:"-9"},{value:"-8",label:"-8"},{value:"-7",label:"-7"},{value:"-6",label:"-6"},{value:"-5",label:"-5"},{value:"-4",label:"-4"},{value:"-3",label:"-3"},{value:"-2",label:"-2"},{value:"-1",label:"-1"},{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"},{value:"11",label:"11"},{value:"12",label:"12"},{value:"13",label:"13"},{value:"14",label:"14"},{value:"15",label:"15"},{value:"16",label:"16"}],defaultValue:"0"},{id:"pcsx_rearmed_screen_centering_h_adj",label:"(GPU) Manual height adjustment",description:"Height adjustment. Only effective when 'Screen centering' is set to 'Manual'.",category:"video",choices:[{value:"-64",label:"-64"},{value:"-48",label:"-48"},{value:"-40",label:"-40"},{value:"-32",label:"-32"},{value:"-24",label:"-24"},{value:"-16",label:"-16"},{value:"-8",label:"-8"},{value:"-7",label:"-7"},{value:"-6",label:"-6"},{value:"-5",label:"-5"},{value:"-4",label:"-4"},{value:"-3",label:"-3"},{value:"-2",label:"-2"},{value:"-1",label:"-1"},{value:"0",label:"0"}],defaultValue:"0"},{id:"pcsx_rearmed_neon_interlace_enable_v2",label:"Show Interlaced Video",description:"When enabled, games that run in high resolution video modes (480i, 512i) will produced interlaced video output. While this displays correctly on CRT televisions, it will produce artifacts on modern displays. When disabled, all video is output in progressive format. Note: there are games that will glitch is this is off.",category:"gpu_neon",choices:[{value:"auto",label:"auto"},{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"auto"},{id:"pcsx_rearmed_neon_enhancement_enable",label:"Enhanced Resolution",description:"Render games that do not already run in high resolution video modes (480i, 512i) at twice the native internal resolution. Improves the fidelity of 3D models at the expense of increased performance requirements. 2D elements are generally unaffected by this setting.",category:"gpu_neon",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"pcsx_rearmed_neon_enhancement_no_main",label:"Enh. Res. Speed Hack",description:"('Enhanced Resolution' Hack) Improves performance but reduces compatibility and may cause rendering errors.",category:"gpu_neon",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"pcsx_rearmed_neon_enhancement_tex_adj_v2",label:"Enh. Res. Texture Fixup",description:"('Enhanced Resolution' Hack) Solves some texturing issues in some games in Enhanced Resolution mode. May cause a small performance hit.",category:"gpu_neon",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"enabled"},{id:"pcsx_rearmed_spu_reverb",label:"Reverb Effects",description:"Enable emulation of the reverb feature provided by the PSX SPU. Can be disabled to improve performance at the expense of reduced audio quality/authenticity.",category:"audio",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"enabled"},{id:"pcsx_rearmed_spu_interpolation",label:"Sound Interpolation",description:"Enable emulation of the in-built audio interpolation provided by the PSX SPU. 'Gaussian' sounds closest to original hardware. 'Simple' improves performance but reduces quality. 'Cubic' has the highest performance requirements but produces increased clarity. Can be disabled entirely for maximum performance, at the expense of greatly reduced audio quality.",category:"audio",choices:[{value:"simple",label:"Simple"},{value:"gaussian",label:"Gaussian"},{value:"cubic",label:"Cubic"},{value:"off",label:"disabled"}],defaultValue:"simple"},{id:"pcsx_rearmed_nocdaudio",label:"CD Audio",description:"Enable playback of CD (CD-DA) audio tracks. Can be disabled to improve performance in games that include CD audio, at the expense of missing music.",category:"audio",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"enabled"},{id:"pcsx_rearmed_noxadecoding",label:"XA Decoding",description:"Enable playback of XA (eXtended Architecture ADPCM) audio tracks. Can be disabled to improve performance in games that include XA audio, at the expense of missing music.",category:"audio",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"enabled"},{id:"pcsx_rearmed_show_input_settings",label:"Show Input Settings",description:"Show configuration options for all input devices: analog response, Multitaps, light guns, etc. Quick Menu may need to be toggled for this setting to take effect.",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"pcsx_rearmed_analog_axis_modifier",label:"Analog Axis Bounds",description:"Specify range limits for the left and right analog sticks when input device is set to 'analog' or 'dualshock'. 'Square' bounds improve input response when using controllers with highly circular ranges that are unable to fully saturate the X and Y axes at 45 degree deflections.",category:"input",choices:[{value:"circle",label:"Circle"},{value:"square",label:"Square"}],defaultValue:"square"},{id:"pcsx_rearmed_vibration",label:"Rumble Effects",description:"Enable haptic feedback when using a rumble-equipped gamepad with input device set to 'dualshock'.",category:"input",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"enabled"},{id:"pcsx_rearmed_analog_combo",label:"DualShock Analog Mode Toggle Key Combo",description:"When the input device type is DualShock, this option allows the emulated DualShock to be toggled between DIGITAL and ANALOG mode like original hardware. You can select the button combination for this.",category:"input",choices:[{value:"disabled",label:"disabled"},{value:"l1+r1+select",label:"L1 + R1 + Select"},{value:"l1+r1+start",label:"L1 + R1 + Start"},{value:"l1+r1+l3",label:"L1 + R1 + L3"},{value:"l1+r1+r3",label:"L1 + R1 + R3"},{value:"l3+r3",label:"L3 + R3"}],defaultValue:"l1+r1+select"},{id:"pcsx_rearmed_multitap",label:"Multitap Mode",description:"Connect a virtual PSX Multitap peripheral to either controller 'Port 1' or controller 'Port 2' for 5 player simultaneous input, or to both 'Ports 1 and 2' for 8 player input. Mutlitap usage requires compatible games.",category:"input",choices:[{value:"disabled",label:"disabled"},{value:"port 1",label:"Port 1"},{value:"port 2",label:"Port 2"},{value:"ports 1 and 2",label:"Ports 1 and 2"}],defaultValue:"disabled"},{id:"pcsx_rearmed_negcon_deadzone",label:"NegCon Twist Deadzone",description:"Set the deadzone of the RetroPad left analog stick when simulating the 'twist' action of emulated neGcon Controllers. Used to eliminate drift/unwanted input.",category:"input",choices:[{value:"0",label:"0%"},{value:"3",label:"3%"},{value:"5",label:"5%"},{value:"7",label:"7%"},{value:"10",label:"10%"},{value:"13",label:"13%"},{value:"15",label:"15%"},{value:"17",label:"17%"},{value:"20",label:"20%"},{value:"23",label:"23%"},{value:"25",label:"25%"},{value:"27",label:"27%"},{value:"30",label:"30%"}],defaultValue:"0"},{id:"pcsx_rearmed_negcon_response",label:"NegCon Twist Response",description:"Specify the analog response when using a RetroPad left analog stick to simulate the 'twist' action of emulated neGcon Controllers.",category:"input",choices:[{value:"linear",label:"Linear"},{value:"quadratic",label:"Quadratic"},{value:"cubic",label:"Cubic"}],defaultValue:"linear"},{id:"pcsx_rearmed_input_sensitivity",label:"Mouse Sensitivity",description:"Adjust responsiveness of emulated 'mouse' input devices.",category:"input",choices:[{value:"0.05",label:"0.05"},{value:"0.10",label:"0.10"},{value:"0.15",label:"0.15"},{value:"0.20",label:"0.20"},{value:"0.25",label:"0.25"},{value:"0.30",label:"0.30"},{value:"0.35",label:"0.35"},{value:"0.40",label:"0.40"},{value:"0.45",label:"0.45"},{value:"0.50",label:"0.50"},{value:"0.55",label:"0.55"},{value:"0.60",label:"0.60"},{value:"0.65",label:"0.65"},{value:"0.70",label:"0.70"},{value:"0.75",label:"0.75"},{value:"0.80",label:"0.80"},{value:"0.85",label:"0.85"},{value:"0.90",label:"0.90"},{value:"0.95",label:"0.95"},{value:"1.00",label:"1.00"},{value:"1.05",label:"1.05"},{value:"1.10",label:"1.10"},{value:"1.15",label:"1.15"},{value:"1.20",label:"1.20"},{value:"1.25",label:"1.25"},{value:"1.30",label:"1.30"},{value:"1.35",label:"1.35"},{value:"1.40",label:"1.40"},{value:"1.45",label:"1.45"},{value:"1.50",label:"1.50"},{value:"1.55",label:"1.55"},{value:"1.60",label:"1.60"},{value:"1.65",label:"1.65"},{value:"1.70",label:"1.70"},{value:"1.75",label:"1.75"},{value:"1.80",label:"1.80"},{value:"1.85",label:"1.85"},{value:"1.90",label:"1.90"},{value:"1.95",label:"1.95"},{value:"2.00",label:"2.00"}],defaultValue:"1.00"},{id:"pcsx_rearmed_crosshair1",label:"Player 1 Lightgun Crosshair",description:"Toggle player 1's crosshair for the Guncon or Konami Gun. Only works if RGB32 output is off (video options).",category:"input",choices:[{value:"disabled",label:"disabled"},{value:"blue",label:"blue"},{value:"green",label:"green"},{value:"red",label:"red"},{value:"white",label:"white"}],defaultValue:"disabled"},{id:"pcsx_rearmed_crosshair2",label:"Player 2 Lightgun Crosshair",description:"Toggle player 2's crosshair for the Guncon or Konami Gun. Only works if RGB32 output is off (video options).",category:"input",choices:[{value:"disabled",label:"disabled"},{value:"blue",label:"blue"},{value:"green",label:"green"},{value:"red",label:"red"},{value:"white",label:"white"}],defaultValue:"disabled"},{id:"pcsx_rearmed_konamigunadjustx",label:"Konami Gun X Axis Offset",description:"Apply an X axis offset to light gun input when emulating a Konami Gun (Hyper Blaster / Justifier) device. Can be used to correct aiming misalignments.",category:"input",choices:[{value:"-40",label:"-40"},{value:"-39",label:"-39"},{value:"-38",label:"-38"},{value:"-37",label:"-37"},{value:"-36",label:"-36"},{value:"-35",label:"-35"},{value:"-34",label:"-34"},{value:"-33",label:"-33"},{value:"-32",label:"-32"},{value:"-31",label:"-31"},{value:"-30",label:"-30"},{value:"-29",label:"-29"},{value:"-28",label:"-28"},{value:"-27",label:"-27"},{value:"-26",label:"-26"},{value:"-25",label:"-25"},{value:"-24",label:"-24"},{value:"-23",label:"-23"},{value:"-22",label:"-22"},{value:"-21",label:"-21"},{value:"-20",label:"-20"},{value:"-19",label:"-19"},{value:"-18",label:"-18"},{value:"-17",label:"-17"},{value:"-16",label:"-16"},{value:"-15",label:"-15"},{value:"-14",label:"-14"},{value:"-13",label:"-13"},{value:"-12",label:"-12"},{value:"-11",label:"-11"},{value:"-10",label:"-10"},{value:"-9",label:"-9"},{value:"-8",label:"-8"},{value:"-7",label:"-7"},{value:"-6",label:"-6"},{value:"-5",label:"-5"},{value:"-4",label:"-4"},{value:"-3",label:"-3"},{value:"-2",label:"-2"},{value:"-1",label:"-1"},{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"},{value:"11",label:"11"},{value:"12",label:"12"},{value:"13",label:"13"},{value:"14",label:"14"},{value:"15",label:"15"},{value:"16",label:"16"},{value:"17",label:"17"},{value:"18",label:"18"},{value:"19",label:"19"},{value:"20",label:"20"},{value:"21",label:"21"},{value:"22",label:"22"},{value:"23",label:"23"},{value:"24",label:"24"},{value:"25",label:"25"},{value:"26",label:"26"},{value:"27",label:"27"},{value:"28",label:"28"},{value:"29",label:"29"},{value:"30",label:"30"},{value:"31",label:"31"},{value:"32",label:"32"},{value:"33",label:"33"},{value:"34",label:"34"},{value:"35",label:"35"},{value:"36",label:"36"},{value:"37",label:"37"},{value:"38",label:"38"},{value:"39",label:"39"},{value:"40",label:"40"}],defaultValue:"0"},{id:"pcsx_rearmed_konamigunadjusty",label:"Konami Gun Y Axis Offset",description:"Apply a Y axis offset to light gun input when emulating a Konami Gun (Hyper Blaster / Justifier) device. Can be used to correct aiming misalignments.",category:"input",choices:[{value:"-40",label:"-40"},{value:"-39",label:"-39"},{value:"-38",label:"-38"},{value:"-37",label:"-37"},{value:"-36",label:"-36"},{value:"-35",label:"-35"},{value:"-34",label:"-34"},{value:"-33",label:"-33"},{value:"-32",label:"-32"},{value:"-31",label:"-31"},{value:"-30",label:"-30"},{value:"-29",label:"-29"},{value:"-28",label:"-28"},{value:"-27",label:"-27"},{value:"-26",label:"-26"},{value:"-25",label:"-25"},{value:"-24",label:"-24"},{value:"-23",label:"-23"},{value:"-22",label:"-22"},{value:"-21",label:"-21"},{value:"-20",label:"-20"},{value:"-19",label:"-19"},{value:"-18",label:"-18"},{value:"-17",label:"-17"},{value:"-16",label:"-16"},{value:"-15",label:"-15"},{value:"-14",label:"-14"},{value:"-13",label:"-13"},{value:"-12",label:"-12"},{value:"-11",label:"-11"},{value:"-10",label:"-10"},{value:"-9",label:"-9"},{value:"-8",label:"-8"},{value:"-7",label:"-7"},{value:"-6",label:"-6"},{value:"-5",label:"-5"},{value:"-4",label:"-4"},{value:"-3",label:"-3"},{value:"-2",label:"-2"},{value:"-1",label:"-1"},{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"},{value:"11",label:"11"},{value:"12",label:"12"},{value:"13",label:"13"},{value:"14",label:"14"},{value:"15",label:"15"},{value:"16",label:"16"},{value:"17",label:"17"},{value:"18",label:"18"},{value:"19",label:"19"},{value:"20",label:"20"},{value:"21",label:"21"},{value:"22",label:"22"},{value:"23",label:"23"},{value:"24",label:"24"},{value:"25",label:"25"},{value:"26",label:"26"},{value:"27",label:"27"},{value:"28",label:"28"},{value:"29",label:"29"},{value:"30",label:"30"},{value:"31",label:"31"},{value:"32",label:"32"},{value:"33",label:"33"},{value:"34",label:"34"},{value:"35",label:"35"},{value:"36",label:"36"},{value:"37",label:"37"},{value:"38",label:"38"},{value:"39",label:"39"},{value:"40",label:"40"}],defaultValue:"0"},{id:"pcsx_rearmed_gunconadjustx",label:"Guncon X Axis Offset",description:"Apply an X axis offset to light gun input when emulating a Guncon device. Can be used to correct aiming misalignments.",category:"input",choices:[{value:"-40",label:"-40"},{value:"-39",label:"-39"},{value:"-38",label:"-38"},{value:"-37",label:"-37"},{value:"-36",label:"-36"},{value:"-35",label:"-35"},{value:"-34",label:"-34"},{value:"-33",label:"-33"},{value:"-32",label:"-32"},{value:"-31",label:"-31"},{value:"-30",label:"-30"},{value:"-29",label:"-29"},{value:"-28",label:"-28"},{value:"-27",label:"-27"},{value:"-26",label:"-26"},{value:"-25",label:"-25"},{value:"-24",label:"-24"},{value:"-23",label:"-23"},{value:"-22",label:"-22"},{value:"-21",label:"-21"},{value:"-20",label:"-20"},{value:"-19",label:"-19"},{value:"-18",label:"-18"},{value:"-17",label:"-17"},{value:"-16",label:"-16"},{value:"-15",label:"-15"},{value:"-14",label:"-14"},{value:"-13",label:"-13"},{value:"-12",label:"-12"},{value:"-11",label:"-11"},{value:"-10",label:"-10"},{value:"-9",label:"-9"},{value:"-8",label:"-8"},{value:"-7",label:"-7"},{value:"-6",label:"-6"},{value:"-5",label:"-5"},{value:"-4",label:"-4"},{value:"-3",label:"-3"},{value:"-2",label:"-2"},{value:"-1",label:"-1"},{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"},{value:"11",label:"11"},{value:"12",label:"12"},{value:"13",label:"13"},{value:"14",label:"14"},{value:"15",label:"15"},{value:"16",label:"16"},{value:"17",label:"17"},{value:"18",label:"18"},{value:"19",label:"19"},{value:"20",label:"20"},{value:"21",label:"21"},{value:"22",label:"22"},{value:"23",label:"23"},{value:"24",label:"24"},{value:"25",label:"25"},{value:"26",label:"26"},{value:"27",label:"27"},{value:"28",label:"28"},{value:"29",label:"29"},{value:"30",label:"30"},{value:"31",label:"31"},{value:"32",label:"32"},{value:"33",label:"33"},{value:"34",label:"34"},{value:"35",label:"35"},{value:"36",label:"36"},{value:"37",label:"37"},{value:"38",label:"38"},{value:"39",label:"39"},{value:"40",label:"40"}],defaultValue:"0"},{id:"pcsx_rearmed_gunconadjusty",label:"Guncon Y Axis Offset",description:"Apply a Y axis offset to light gun input when emulating a Guncon device. Can be used to correct aiming misalignments.",category:"input",choices:[{value:"-40",label:"-40"},{value:"-39",label:"-39"},{value:"-38",label:"-38"},{value:"-37",label:"-37"},{value:"-36",label:"-36"},{value:"-35",label:"-35"},{value:"-34",label:"-34"},{value:"-33",label:"-33"},{value:"-32",label:"-32"},{value:"-31",label:"-31"},{value:"-30",label:"-30"},{value:"-29",label:"-29"},{value:"-28",label:"-28"},{value:"-27",label:"-27"},{value:"-26",label:"-26"},{value:"-25",label:"-25"},{value:"-24",label:"-24"},{value:"-23",label:"-23"},{value:"-22",label:"-22"},{value:"-21",label:"-21"},{value:"-20",label:"-20"},{value:"-19",label:"-19"},{value:"-18",label:"-18"},{value:"-17",label:"-17"},{value:"-16",label:"-16"},{value:"-15",label:"-15"},{value:"-14",label:"-14"},{value:"-13",label:"-13"},{value:"-12",label:"-12"},{value:"-11",label:"-11"},{value:"-10",label:"-10"},{value:"-9",label:"-9"},{value:"-8",label:"-8"},{value:"-7",label:"-7"},{value:"-6",label:"-6"},{value:"-5",label:"-5"},{value:"-4",label:"-4"},{value:"-3",label:"-3"},{value:"-2",label:"-2"},{value:"-1",label:"-1"},{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"},{value:"11",label:"11"},{value:"12",label:"12"},{value:"13",label:"13"},{value:"14",label:"14"},{value:"15",label:"15"},{value:"16",label:"16"},{value:"17",label:"17"},{value:"18",label:"18"},{value:"19",label:"19"},{value:"20",label:"20"},{value:"21",label:"21"},{value:"22",label:"22"},{value:"23",label:"23"},{value:"24",label:"24"},{value:"25",label:"25"},{value:"26",label:"26"},{value:"27",label:"27"},{value:"28",label:"28"},{value:"29",label:"29"},{value:"30",label:"30"},{value:"31",label:"31"},{value:"32",label:"32"},{value:"33",label:"33"},{value:"34",label:"34"},{value:"35",label:"35"},{value:"36",label:"36"},{value:"37",label:"37"},{value:"38",label:"38"},{value:"39",label:"39"},{value:"40",label:"40"}],defaultValue:"0"},{id:"pcsx_rearmed_gunconadjustratiox",label:"Guncon X Axis Response",description:"Adjust relative magnitude of horizontal light gun motion when emulating a Guncon device. Can be used to correct aiming misalignments.",category:"input",choices:[{value:"0.75",label:"0.75"},{value:"0.76",label:"0.76"},{value:"0.77",label:"0.77"},{value:"0.78",label:"0.78"},{value:"0.79",label:"0.79"},{value:"0.80",label:"0.80"},{value:"0.81",label:"0.81"},{value:"0.82",label:"0.82"},{value:"0.83",label:"0.83"},{value:"0.84",label:"0.84"},{value:"0.85",label:"0.85"},{value:"0.86",label:"0.86"},{value:"0.87",label:"0.87"},{value:"0.88",label:"0.88"},{value:"0.89",label:"0.89"},{value:"0.90",label:"0.90"},{value:"0.91",label:"0.91"},{value:"0.92",label:"0.92"},{value:"0.93",label:"0.93"},{value:"0.94",label:"0.94"},{value:"0.95",label:"0.95"},{value:"0.96",label:"0.96"},{value:"0.97",label:"0.97"},{value:"0.98",label:"0.98"},{value:"0.99",label:"0.99"},{value:"1.00",label:"1.00"},{value:"1.01",label:"1.01"},{value:"1.02",label:"1.02"},{value:"1.03",label:"1.03"},{value:"1.04",label:"1.04"},{value:"1.05",label:"1.05"},{value:"1.06",label:"1.06"},{value:"1.07",label:"1.07"},{value:"1.08",label:"1.08"},{value:"1.09",label:"1.09"},{value:"1.10",label:"1.10"},{value:"1.11",label:"1.11"},{value:"1.12",label:"1.12"},{value:"1.13",label:"1.13"},{value:"1.14",label:"1.14"},{value:"1.15",label:"1.15"},{value:"1.16",label:"1.16"},{value:"1.17",label:"1.17"},{value:"1.18",label:"1.18"},{value:"1.19",label:"1.19"},{value:"1.20",label:"1.20"},{value:"1.21",label:"1.21"},{value:"1.22",label:"1.22"},{value:"1.23",label:"1.23"},{value:"1.24",label:"1.24"},{value:"1.25",label:"1.25"}],defaultValue:"1.00"},{id:"pcsx_rearmed_gunconadjustratioy",label:"Guncon Y Axis Response",description:"Adjust relative magnitude of vertical light gun motion when emulating a Guncon device. Can be used to correct aiming misalignments.",category:"input",choices:[{value:"0.75",label:"0.75"},{value:"0.76",label:"0.76"},{value:"0.77",label:"0.77"},{value:"0.78",label:"0.78"},{value:"0.79",label:"0.79"},{value:"0.80",label:"0.80"},{value:"0.81",label:"0.81"},{value:"0.82",label:"0.82"},{value:"0.83",label:"0.83"},{value:"0.84",label:"0.84"},{value:"0.85",label:"0.85"},{value:"0.86",label:"0.86"},{value:"0.87",label:"0.87"},{value:"0.88",label:"0.88"},{value:"0.89",label:"0.89"},{value:"0.90",label:"0.90"},{value:"0.91",label:"0.91"},{value:"0.92",label:"0.92"},{value:"0.93",label:"0.93"},{value:"0.94",label:"0.94"},{value:"0.95",label:"0.95"},{value:"0.96",label:"0.96"},{value:"0.97",label:"0.97"},{value:"0.98",label:"0.98"},{value:"0.99",label:"0.99"},{value:"1.00",label:"1.00"},{value:"1.01",label:"1.01"},{value:"1.02",label:"1.02"},{value:"1.03",label:"1.03"},{value:"1.04",label:"1.04"},{value:"1.05",label:"1.05"},{value:"1.06",label:"1.06"},{value:"1.07",label:"1.07"},{value:"1.08",label:"1.08"},{value:"1.09",label:"1.09"},{value:"1.10",label:"1.10"},{value:"1.11",label:"1.11"},{value:"1.12",label:"1.12"},{value:"1.13",label:"1.13"},{value:"1.14",label:"1.14"},{value:"1.15",label:"1.15"},{value:"1.16",label:"1.16"},{value:"1.17",label:"1.17"},{value:"1.18",label:"1.18"},{value:"1.19",label:"1.19"},{value:"1.20",label:"1.20"},{value:"1.21",label:"1.21"},{value:"1.22",label:"1.22"},{value:"1.23",label:"1.23"},{value:"1.24",label:"1.24"},{value:"1.25",label:"1.25"}],defaultValue:"1.00"},{id:"pcsx_rearmed_icache_emulation",label:"Instruction Cache Emulation",description:"Enable emulation of the PSX CPU instruction cache. Improves accuracy at the expense of increased performance overheads. Required for Formula One 2001, Formula One Arcade and Formula One 99. [Interpreter only; partial on lightrec and ARM dynarecs]",category:"compat_hack",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"enabled"},{id:"pcsx_rearmed_exception_emulation",label:"Exception and Breakpoint Emulation",description:"Enable emulation of some almost never used PSX's debug features. This causes a performance hit, is not useful for games and is intended for PSX homebrew and romhack developers only. Only enable if you know what you are doing. [Interpreter only]",category:"compat_hack",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"pcsx_rearmed_cd_turbo",label:"Turbo CD",description:"This makes the emulated CD-ROM extremely fast and can reduce loading times in some cases. Warning: many games were not programmed to handle such a speed. The game (or even the emulator) MAY CRASH at ANY TIME if this is enabled.",category:"speed_hack",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"pcsx_rearmed_nostalls",label:"Disable CPU/GTE Stalls",description:"Will cause some games to run too quickly. Should be disabled in almost all cases.",category:"speed_hack",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"}],snes9x:[{id:"snes9x_region",label:"Console Region (Reload Core)",description:"Specify which region the system is from. 'PAL' is 50hz, 'NTSC' is 60hz. Games will run faster or slower than normal if the incorrect region is selected.",choices:[{value:"auto",label:"Auto"},{value:"ntsc",label:"NTSC"},{value:"pal",label:"PAL"}],defaultValue:"auto"},{id:"snes9x_aspect",label:"Preferred Aspect Ratio",description:"Choose the preferred content aspect ratio. This will only apply when RetroArch's aspect ratio is set to 'Core provided' in the Video settings.",choices:[{value:"4:3",label:"4:3"},{value:"4:3 scaled",label:"4:3 (Preserved)"},{value:"uncorrected",label:"Uncorrected"},{value:"auto",label:"Auto"},{value:"ntsc",label:"NTSC"},{value:"pal",label:"PAL"}],defaultValue:"4:3"},{id:"snes9x_overscan",label:"Crop Overscan",description:"Remove the borders at the top and bottom of the screen, typically unused by games and hidden by the bezel of a standard-definition television. 'Auto' will attempt to detect and crop the ~8 pixel overscan based on the current content.",choices:[{value:"enabled",label:"~8 Pixels"},{value:"12_pixels",label:"12 Pixels"},{value:"16_pixels",label:"16 Pixels"},{value:"auto",label:"Auto (~8 Pixels)"},{value:"disabled",label:"disabled"}],defaultValue:"enabled"},{id:"snes9x_mode7_hires",label:"HD Mode 7 Scale",description:"Render Mode 7 backgrounds at a higher horizontal resolution. 2x/4x sample the rotation matrix at sub-pixel steps; the _hv variants additionally resample vertically for square pixels. From snes9x2010.",choices:[{value:"disabled",label:"disabled"},{value:"2x",label:"2x"},{value:"4x",label:"4x"},{value:"2x_hv",label:"2x (H+V)"},{value:"4x_hv",label:"4x (H+V)"}],defaultValue:"disabled"},{id:"snes9x_mode7_hires_bilinear",label:"HD Mode 7 Filtering",description:"Texture sampling filter for HD Mode 7. 'Stable' bilinear snaps to texel centres to avoid shimmer; 'Smooth' is full bilinear.",choices:[{value:"disabled",label:"disabled"},{value:"stable",label:"Stable"},{value:"smooth",label:"Smooth"}],defaultValue:"disabled"},{id:"snes9x_hires_blend",label:"Hi-Res Blending",description:"Blend adjacent pixels when game switches to hi-res mode (512x448). Required for certain games that use hi-res mode to produce transparency effects (Kirby's Dream Land, Jurassic Park...).",choices:[{value:"disabled",label:"disabled"},{value:"merge",label:"Merge"},{value:"blur",label:"Blur"}],defaultValue:"disabled"},{id:"snes9x_blargg",label:"Blargg NTSC Filter",description:"Apply a video filter to mimic various NTSC TV signals.",choices:[{value:"disabled",label:"disabled"},{value:"monochrome",label:"Monochrome"},{value:"rf",label:"RF"},{value:"composite",label:"Composite"},{value:"s-video",label:"S-Video"},{value:"rgb",label:"RGB"}],defaultValue:"disabled"},{id:"snes9x_audio_interpolation",label:"Audio Interpolation",description:"Apply an audio filter. 'Gaussian' reproduces the bass-heavy sound of the original hardware. 'Cubic' and 'Sinc' are less accurate, and preserve more of the high range.",choices:[{value:"gaussian",label:"Gaussian"},{value:"cubic",label:"Cubic"},{value:"sinc",label:"Sinc"},{value:"none",label:"None"},{value:"linear",label:"Linear"}],defaultValue:"gaussian"},{id:"snes9x_up_down_allowed",label:"Allow Opposing Directions",description:"Enabling this will allow pressing / quickly alternating / holding both left and right (or up and down) directions at the same time. This may cause movement-based glitches.",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"snes9x_overclock_superfx",label:"SuperFX Overclocking",description:"SuperFX coprocessor frequency multiplier. Can improve frame rate or cause timing errors. Values under 100% can improve game performance on slow devices.",category:"hacks",choices:[{value:"50%",label:"50%"},{value:"60%",label:"60%"},{value:"70%",label:"70%"},{value:"80%",label:"80%"},{value:"90%",label:"90%"},{value:"100%",label:"100%"},{value:"150%",label:"150%"},{value:"200%",label:"200%"},{value:"250%",label:"250%"},{value:"300%",label:"300%"},{value:"350%",label:"350%"},{value:"400%",label:"400%"},{value:"450%",label:"450%"},{value:"500%",label:"500%"}],defaultValue:"100%"},{id:"snes9x_superfx_timing",label:"SuperFX Timing Model (Experimental)",description:"'Compatibility' runs the GSU with snes9x2010's field-tested per-line budget. 'Hardware-derived' charges each instruction its approximate real GSU cycle cost (cache-aware fetches, 5-cycle memory accesses, amortized plot flushes), matching ares/MiSTer wait states; backported from mainline Snes9x. More accurate, less field-tested. Works together with SuperFX Overclocking.",category:"hacks",choices:[{value:"compat",label:"Compatibility (snes9x2010)"},{value:"hardware",label:"Hardware-derived"}],defaultValue:"compat"},{id:"snes9x_overclock_cycles",label:"Reduce Slowdown (Unsafe)",description:"Overclock SNES CPU. May cause games to crash! Use 'Light' for shorter loading times, 'Compatible' for most games exhibiting slowdown and 'Max' only if absolutely required (Gradius 3, Super R-type...).",category:"hacks",choices:[{value:"disabled",label:"disabled"},{value:"light",label:"Light"},{value:"compatible",label:"Compatible"},{value:"max",label:"Max"}],defaultValue:"disabled"},{id:"snes9x_reduce_sprite_flicker",label:"Reduce Flickering (Unsafe)",description:"Increases number of sprites that can be drawn simultaneously on screen.",category:"hacks",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"snes9x_randomize_memory",label:"Randomize Memory (Unsafe)",description:"Randomizes system RAM upon start-up. Some games such as 'Super Off Road' use system RAM as a random number generator for item placement and AI behavior, to make gameplay more unpredictable.",category:"hacks",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"snes9x_block_invalid_vram_access",label:"Block Invalid VRAM Access",description:"Some homebrew/ROM hacks require this option to be disabled for correct operation.",category:"hacks",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"enabled"},{id:"snes9x_echo_buffer_hack",label:"Echo Buffer Hack (Unsafe, only enable for old addmusic hacks)",description:"Some homebrew/ROM hacks require this option to be enabled for correct operation.",category:"hacks",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"snes9x_show_lightgun_settings",label:"Show Light Gun Settings",description:"Enable configuration of Super Scope / Justifier / M.A.C.S. rifle input. NOTE: Quick Menu must be toggled for this setting to take effect.",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"disabled"},{id:"snes9x_lightgun_mode",label:"Mode",description:"Use a mouse-controlled 'Light Gun' or 'Touchscreen' input.",category:"lightgun",choices:[{value:"Lightgun",label:"Light Gun"},{value:"Touchscreen",label:"Touchscreen"}],defaultValue:"Lightgun"},{id:"snes9x_superscope_reverse_buttons",label:"Super Scope Reverse Trigger Buttons",description:"Swap the positions of the Super Scope 'Fire' and 'Cursor' buttons.",category:"lightgun",choices:[{value:"disabled",label:"disabled"},{value:"enabled",label:"enabled"}],defaultValue:"disabled"},{id:"snes9x_superscope_crosshair",label:"Super Scope Crosshair",description:"Change the crosshair size on screen.",category:"lightgun",choices:[{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"},{value:"11",label:"11"},{value:"12",label:"12"},{value:"13",label:"13"},{value:"14",label:"14"},{value:"15",label:"15"},{value:"16",label:"16"}],defaultValue:"2"},{id:"snes9x_superscope_color",label:"Super Scope Color",description:"Change the crosshair color on screen.",category:"lightgun",choices:[{value:"White",label:"White"},{value:"White (blend)",label:"White (blend)"},{value:"Red",label:"Red"},{value:"Red (blend)",label:"Red (blend)"},{value:"Orange",label:"Orange"},{value:"Orange (blend)",label:"Orange (blend)"},{value:"Yellow",label:"Yellow"},{value:"Yellow (blend)",label:"Yellow (blend)"},{value:"Green",label:"Green"},{value:"Green (blend)",label:"Green (blend)"},{value:"Cyan",label:"Cyan"},{value:"Cyan (blend)",label:"Cyan (blend)"},{value:"Sky",label:"Sky"},{value:"Sky (blend)",label:"Sky (blend)"},{value:"Blue",label:"Blue"},{value:"Blue (blend)",label:"Blue (blend)"},{value:"Violet",label:"Violet"},{value:"Violet (blend)",label:"Violet (blend)"},{value:"Pink",label:"Pink"},{value:"Pink (blend)",label:"Pink (blend)"},{value:"Purple",label:"Purple"},{value:"Purple (blend)",label:"Purple (blend)"},{value:"Black",label:"Black"},{value:"Black (blend)",label:"Black (blend)"},{value:"25% Grey",label:"25% Grey"},{value:"25% Grey (blend)",label:"25% Grey (blend)"},{value:"50% Grey",label:"50% Grey"},{value:"50% Grey (blend)",label:"50% Grey (blend)"},{value:"75% Grey",label:"75% Grey"},{value:"75% Grey (blend)",label:"75% Grey (blend)"}],defaultValue:"White"},{id:"snes9x_justifier1_crosshair",label:"Justifier 1 Crosshair",description:"Change the crosshair size on screen.",category:"lightgun",choices:[{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"},{value:"11",label:"11"},{value:"12",label:"12"},{value:"13",label:"13"},{value:"14",label:"14"},{value:"15",label:"15"},{value:"16",label:"16"}],defaultValue:"4"},{id:"snes9x_justifier1_color",label:"Justifier 1 Color",description:"Change the crosshair color on screen.",category:"lightgun",choices:[{value:"Blue",label:"Blue"},{value:"Blue (blend)",label:"Blue (blend)"},{value:"Violet",label:"Violet"},{value:"Violet (blend)",label:"Violet (blend)"},{value:"Pink",label:"Pink"},{value:"Pink (blend)",label:"Pink (blend)"},{value:"Purple",label:"Purple"},{value:"Purple (blend)",label:"Purple (blend)"},{value:"Black",label:"Black"},{value:"Black (blend)",label:"Black (blend)"},{value:"25% Grey",label:"25% Grey"},{value:"25% Grey (blend)",label:"25% Grey (blend)"},{value:"50% Grey",label:"50% Grey"},{value:"50% Grey (blend)",label:"50% Grey (blend)"},{value:"75% Grey",label:"75% Grey"},{value:"75% Grey (blend)",label:"75% Grey (blend)"},{value:"White",label:"White"},{value:"White (blend)",label:"White (blend)"},{value:"Red",label:"Red"},{value:"Red (blend)",label:"Red (blend)"},{value:"Orange",label:"Orange"},{value:"Orange (blend)",label:"Orange (blend)"},{value:"Yellow",label:"Yellow"},{value:"Yellow (blend)",label:"Yellow (blend)"},{value:"Green",label:"Green"},{value:"Green (blend)",label:"Green (blend)"},{value:"Cyan",label:"Cyan"},{value:"Cyan (blend)",label:"Cyan (blend)"},{value:"Sky",label:"Sky"},{value:"Sky (blend)",label:"Sky (blend)"}],defaultValue:"Blue"},{id:"snes9x_justifier2_crosshair",label:"Justifier 2 Crosshair",description:"Change the crosshair size on screen.",category:"lightgun",choices:[{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"},{value:"11",label:"11"},{value:"12",label:"12"},{value:"13",label:"13"},{value:"14",label:"14"},{value:"15",label:"15"},{value:"16",label:"16"}],defaultValue:"4"},{id:"snes9x_justifier2_color",label:"Justifier 2 Color",description:"Change the crosshair color on screen.",category:"lightgun",choices:[{value:"Pink",label:"Pink"},{value:"Pink (blend)",label:"Pink (blend)"},{value:"Purple",label:"Purple"},{value:"Purple (blend)",label:"Purple (blend)"},{value:"Black",label:"Black"},{value:"Black (blend)",label:"Black (blend)"},{value:"25% Grey",label:"25% Grey"},{value:"25% Grey (blend)",label:"25% Grey (blend)"},{value:"50% Grey",label:"50% Grey"},{value:"50% Grey (blend)",label:"50% Grey (blend)"},{value:"75% Grey",label:"75% Grey"},{value:"75% Grey (blend)",label:"75% Grey (blend)"},{value:"White",label:"White"},{value:"White (blend)",label:"White (blend)"},{value:"Red",label:"Red"},{value:"Red (blend)",label:"Red (blend)"},{value:"Orange",label:"Orange"},{value:"Orange (blend)",label:"Orange (blend)"},{value:"Yellow",label:"Yellow"},{value:"Yellow (blend)",label:"Yellow (blend)"},{value:"Green",label:"Green"},{value:"Green (blend)",label:"Green (blend)"},{value:"Cyan",label:"Cyan"},{value:"Cyan (blend)",label:"Cyan (blend)"},{value:"Sky",label:"Sky"},{value:"Sky (blend)",label:"Sky (blend)"},{value:"Blue",label:"Blue"},{value:"Blue (blend)",label:"Blue (blend)"},{value:"Violet",label:"Violet"},{value:"Violet (blend)",label:"Violet (blend)"}],defaultValue:"Pink"},{id:"snes9x_rifle_crosshair",label:"M.A.C.S. Rifle Crosshair",description:"Change the crosshair size on screen.",category:"lightgun",choices:[{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"},{value:"4",label:"4"},{value:"5",label:"5"},{value:"6",label:"6"},{value:"7",label:"7"},{value:"8",label:"8"},{value:"9",label:"9"},{value:"10",label:"10"},{value:"11",label:"11"},{value:"12",label:"12"},{value:"13",label:"13"},{value:"14",label:"14"},{value:"15",label:"15"},{value:"16",label:"16"}],defaultValue:"2"},{id:"snes9x_rifle_color",label:"M.A.C.S. Rifle Color",description:"Change the crosshair color on screen.",category:"lightgun",choices:[{value:"White",label:"White"},{value:"White (blend)",label:"White (blend)"},{value:"Red",label:"Red"},{value:"Red (blend)",label:"Red (blend)"},{value:"Orange",label:"Orange"},{value:"Orange (blend)",label:"Orange (blend)"},{value:"Yellow",label:"Yellow"},{value:"Yellow (blend)",label:"Yellow (blend)"},{value:"Green",label:"Green"},{value:"Green (blend)",label:"Green (blend)"},{value:"Cyan",label:"Cyan"},{value:"Cyan (blend)",label:"Cyan (blend)"},{value:"Sky",label:"Sky"},{value:"Sky (blend)",label:"Sky (blend)"},{value:"Blue",label:"Blue"},{value:"Blue (blend)",label:"Blue (blend)"},{value:"Violet",label:"Violet"},{value:"Violet (blend)",label:"Violet (blend)"},{value:"Pink",label:"Pink"},{value:"Pink (blend)",label:"Pink (blend)"},{value:"Purple",label:"Purple"},{value:"Purple (blend)",label:"Purple (blend)"},{value:"Black",label:"Black"},{value:"Black (blend)",label:"Black (blend)"},{value:"25% Grey",label:"25% Grey"},{value:"25% Grey (blend)",label:"25% Grey (blend)"},{value:"50% Grey",label:"50% Grey"},{value:"50% Grey (blend)",label:"50% Grey (blend)"},{value:"75% Grey",label:"75% Grey"},{value:"75% Grey (blend)",label:"75% Grey (blend)"}],defaultValue:"White"},{id:"snes9x_msu1_enhanced_audio",label:"MSU-1 Enhanced Audio",description:"Run the audio pipeline at 44.1 kHz when an MSU-1 game is loaded. When disabled, MSU-1's 44.1 kHz PCM stream is decimated to the SNES's native ~32 kHz output with no anti-alias filtering, folding the track's top octave into the audible band as slight hiss. When enabled, the MSU-1 stream passes through bit-exactly and the SPC sound is upsampled cleanly. Has no effect on non-MSU-1 games. Changing this takes effect on the next content load.",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"enabled"},{id:"snes9x_show_advanced_av_settings",label:"Show Advanced Audio/Video Settings",description:"Enable configuration of low-level video layer / GFX effect / audio channel parameters. NOTE: Quick Menu must be toggled for this setting to take effect.",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"disabled"},{id:"snes9x_layer_1",label:"Show Layer 1",category:"advanced_av",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"enabled"},{id:"snes9x_layer_2",label:"Show Layer 2",category:"advanced_av",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"enabled"},{id:"snes9x_layer_3",label:"Show Layer 3",category:"advanced_av",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"enabled"},{id:"snes9x_layer_4",label:"Show Layer 4",category:"advanced_av",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"enabled"},{id:"snes9x_layer_5",label:"Show Sprite Layer",category:"advanced_av",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"enabled"},{id:"snes9x_gfx_transp",label:"Enable Transparency Effects",category:"advanced_av",choices:[{value:"enabled",label:"enabled"},{value:"disabled",label:"disabled"}],defaultValue:"enabled"},{id:"snes9x_sndchan_volume_1",label:"Volume % for Sound Channel 1",category:"advanced_av",choices:[{value:"0",label:"0"},{value:"10",label:"10"},{value:"20",label:"20"},{value:"30",label:"30"},{value:"40",label:"40"},{value:"50",label:"50"},{value:"60",label:"60"},{value:"70",label:"70"},{value:"80",label:"80"},{value:"90",label:"90"},{value:"100",label:"100"}],defaultValue:"100"},{id:"snes9x_sndchan_volume_2",label:"Volume % for Sound Channel 2",category:"advanced_av",choices:[{value:"0",label:"0"},{value:"10",label:"10"},{value:"20",label:"20"},{value:"30",label:"30"},{value:"40",label:"40"},{value:"50",label:"50"},{value:"60",label:"60"},{value:"70",label:"70"},{value:"80",label:"80"},{value:"90",label:"90"},{value:"100",label:"100"}],defaultValue:"100"},{id:"snes9x_sndchan_volume_3",label:"Volume % for Sound Channel 3",category:"advanced_av",choices:[{value:"0",label:"0"},{value:"10",label:"10"},{value:"20",label:"20"},{value:"30",label:"30"},{value:"40",label:"40"},{value:"50",label:"50"},{value:"60",label:"60"},{value:"70",label:"70"},{value:"80",label:"80"},{value:"90",label:"90"},{value:"100",label:"100"}],defaultValue:"100"},{id:"snes9x_sndchan_volume_4",label:"Volume % for Sound Channel 4",category:"advanced_av",choices:[{value:"0",label:"0"},{value:"10",label:"10"},{value:"20",label:"20"},{value:"30",label:"30"},{value:"40",label:"40"},{value:"50",label:"50"},{value:"60",label:"60"},{value:"70",label:"70"},{value:"80",label:"80"},{value:"90",label:"90"},{value:"100",label:"100"}],defaultValue:"100"},{id:"snes9x_sndchan_volume_5",label:"Volume % for Sound Channel 5",category:"advanced_av",choices:[{value:"0",label:"0"},{value:"10",label:"10"},{value:"20",label:"20"},{value:"30",label:"30"},{value:"40",label:"40"},{value:"50",label:"50"},{value:"60",label:"60"},{value:"70",label:"70"},{value:"80",label:"80"},{value:"90",label:"90"},{value:"100",label:"100"}],defaultValue:"100"},{id:"snes9x_sndchan_volume_6",label:"Volume % for Sound Channel 6",category:"advanced_av",choices:[{value:"0",label:"0"},{value:"10",label:"10"},{value:"20",label:"20"},{value:"30",label:"30"},{value:"40",label:"40"},{value:"50",label:"50"},{value:"60",label:"60"},{value:"70",label:"70"},{value:"80",label:"80"},{value:"90",label:"90"},{value:"100",label:"100"}],defaultValue:"100"},{id:"snes9x_sndchan_volume_7",label:"Volume % for Sound Channel 7",category:"advanced_av",choices:[{value:"0",label:"0"},{value:"10",label:"10"},{value:"20",label:"20"},{value:"30",label:"30"},{value:"40",label:"40"},{value:"50",label:"50"},{value:"60",label:"60"},{value:"70",label:"70"},{value:"80",label:"80"},{value:"90",label:"90"},{value:"100",label:"100"}],defaultValue:"100"},{id:"snes9x_sndchan_volume_8",label:"Volume % for Sound Channel 8",category:"advanced_av",choices:[{value:"0",label:"0"},{value:"10",label:"10"},{value:"20",label:"20"},{value:"30",label:"30"},{value:"40",label:"40"},{value:"50",label:"50"},{value:"60",label:"60"},{value:"70",label:"70"},{value:"80",label:"80"},{value:"90",label:"90"},{value:"100",label:"100"}],defaultValue:"100"}]},E=["input_enable_hotkey","input_enable_hotkey_btn","input_enable_hotkey_axis","input_toggle_fast_forward","input_hold_fast_forward","input_toggle_slowmotion","input_hold_slowmotion","input_rewind","input_load_state","input_save_state","input_state_slot_increase","input_state_slot_decrease","input_reset","input_exit_emulator","input_pause_toggle","input_frame_advance","input_toggle_fullscreen","input_screenshot","input_audio_mute","input_volume_up","input_volume_down","input_menu_toggle","input_cheat_index_plus","input_cheat_index_minus","input_cheat_toggle","input_shader_next","input_shader_prev","input_shader_toggle","input_disk_eject_toggle","input_disk_next","input_disk_prev","input_grab_mouse_toggle","input_game_focus_toggle","input_netplay_game_watch","input_netplay_host_toggle","input_netplay_player_chat","input_netplay_fade_chat_toggle","input_netplay_ping_toggle","input_osk_toggle","input_fps_toggle","input_toggle_statistics","input_ai_service","input_recording_toggle","input_streaming_toggle","input_runahead_toggle","input_preempt_toggle","input_overlay_next","input_close_content","input_quit_retroarch","input_desktop_menu_toggle"],n=(d,t,e,a,l)=>({cfgSuffix:d,cfgKey:t,key:e,code:a,keyCode:l}),j=[{0:n("b","z","z","KeyZ",90),1:n("y","a","a","KeyA",65),2:n("select","rshift","Shift","ShiftRight",16),3:n("start","enter","Enter","Enter",13),4:n("up","up","ArrowUp","ArrowUp",38),5:n("down","down","ArrowDown","ArrowDown",40),6:n("left","left","ArrowLeft","ArrowLeft",37),7:n("right","right","ArrowRight","ArrowRight",39),8:n("a","x","x","KeyX",88),9:n("x","s","s","KeyS",83),10:n("l","q","q","KeyQ",81),11:n("r","w","w","KeyW",87),12:n("l2","num1","1","Digit1",49),13:n("r2","num2","2","Digit2",50),14:n("l3","num3","3","Digit3",51),15:n("r3","num4","4","Digit4",52),200:n("l_x_minus","j","j","KeyJ",74),201:n("l_x_plus","l","l","KeyL",76),202:n("l_y_minus","i","i","KeyI",73),203:n("l_y_plus","k","k","KeyK",75),204:n("r_x_minus","f","f","KeyF",70),205:n("r_x_plus","g","g","KeyG",71),206:n("r_y_minus","t","t","KeyT",84),207:n("r_y_plus","b","b","KeyB",66)},{0:n("b","c","c","KeyC",67),1:n("y","d","d","KeyD",68),2:n("select","rctrl","Control","ControlRight",17),3:n("start","kp_enter","Enter","NumpadEnter",13),4:n("up","keypad8","8","Numpad8",104),5:n("down","keypad2","2","Numpad2",98),6:n("left","keypad4","4","Numpad4",100),7:n("right","keypad6","6","Numpad6",102),8:n("a","v","v","KeyV",86),9:n("x","e","e","KeyE",69),10:n("l","r","r","KeyR",82),11:n("r","y","y","KeyY",89),12:n("l2","num5","5","Digit5",53),13:n("r2","num6","6","Digit6",54),14:n("l3","num7","7","Digit7",55),15:n("r3","num8","8","Digit8",56),200:n("l_x_minus","keypad1","1","Numpad1",97),201:n("l_x_plus","keypad3","3","Numpad3",99),202:n("l_y_minus","keypad7","7","Numpad7",103),203:n("l_y_plus","keypad9","9","Numpad9",105),204:n("r_x_minus","keypad0","0","Numpad0",96),205:n("r_x_plus","keypad5","5","Numpad5",101),206:n("r_y_minus","kp_plus","+","NumpadAdd",107),207:n("r_y_plus","kp_minus","-","NumpadSubtract",109)},{0:n("b","m","m","KeyM",77),1:n("y","n","n","KeyN",78),2:n("select","num9","9","Digit9",57),3:n("start","num0","0","Digit0",48),4:n("up","f1","F1","F1",112),5:n("down","f2","F2","F2",113),6:n("left","f3","F3","F3",114),7:n("right","f4","F4","F4",115),8:n("a","o","o","KeyO",79),9:n("x","p","p","KeyP",80),10:n("l","u","u","KeyU",85),11:n("r","h","h","KeyH",72),12:n("l2","f5","F5","F5",116),13:n("r2","f6","F6","F6",117),14:n("l3","f7","F7","F7",118),15:n("r3","f8","F8","F8",119),200:n("l_x_minus","f9","F9","F9",120),201:n("l_x_plus","f10","F10","F10",121),202:n("l_y_minus","f11","F11","F11",122),203:n("l_y_plus","f12","F12","F12",123),204:n("r_x_minus","comma",",","Comma",188),205:n("r_x_plus","period",".","Period",190),206:n("r_y_minus","slash","/","Slash",191),207:n("r_y_plus","semicolon",";","Semicolon",186)},{0:n("b","quote","'","Quote",222),1:n("y","leftbracket","[","BracketLeft",219),2:n("select","rightbracket","]","BracketRight",221),3:n("start","backslash","\\\\","Backslash",220),4:n("up","home","Home","Home",36),5:n("down","end","End","End",35),6:n("left","pageup","PageUp","PageUp",33),7:n("right","pagedown","PageDown","PageDown",34),8:n("a","minus","-","Minus",189),9:n("x","equals","=","Equal",187),10:n("l","tilde","\`","Backquote",192),11:n("r","insert","Insert","Insert",45),12:n("l2","del","Delete","Delete",46),13:n("r2","tab","Tab","Tab",9),14:n("l3","space"," ","Space",32),15:n("r3","backspace","Backspace","Backspace",8),200:n("l_x_minus","ralt","Alt","AltRight",18),201:n("l_x_plus","shift","Shift","ShiftLeft",16),202:n("l_y_minus","ctrl","Control","ControlLeft",17),203:n("l_y_plus","alt","Alt","AltLeft",18),204:n("r_x_minus","kp_period",".","NumpadDecimal",110),205:n("r_x_plus","capslock","CapsLock","CapsLock",20),206:n("r_y_minus","numlock","NumLock","NumLock",144),207:n("r_y_plus","scroll_lock","ScrollLock","ScrollLock",145)}];function le(){const d=['input_max_users = "4"',...E.map(t=>\`\${t} = "nul"\`)];return j.forEach((t,e)=>{const a=e+1;for(const l of Object.values(t))d.push(\`input_player\${a}_\${l.cfgSuffix} = "\${l.cfgKey}"\`)}),d}class X{static async decompress(t,e,a){const l=await this._getWorkerScript(e),s=new Blob([l],{type:"application/javascript"}),u=URL.createObjectURL(s),o=new Worker(u);return new Promise((r,b)=>{const v={};o.onmessage=y=>{const _=y.data;if(_){if(_.t===4&&_.total&&a){const w=Math.floor(_.current/_.total*100);a(Number.isNaN(w)?0:w);return}if(_.t===2&&_.file&&_.data){v[_.file]=_.data;return}_.t===1&&(c(),r(v))}},o.onerror=y=>{c(),b(new Error(\`[ArchiveExtractor] Failed to unpack \${e} archive: \${y.message||"Worker error"}\`))};const c=()=>{try{o.terminate()}catch{}try{URL.revokeObjectURL(u)}catch{}},h=t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength);o.postMessage(new Uint8Array(h),[h])})}static async _getWorkerScript(t){const e=this._workerScriptCache.get(t);if(e)return e;const a=t==="7z"?"extract7z.js":"extractzip.js",l=\`/compression/\${a}\`,s=\`https://cdn.emulatorjs.org/stable/data/compression/\${a}\`;try{const r=await fetch(l);if(r.ok){const b=await r.text();return this._workerScriptCache.set(t,b),b}}catch{}const u=await fetch(s);if(!u.ok)throw new Error(\`[ArchiveExtractor] Could not retrieve decompression worker from "\${s}" (status: \${u.status})\`);const o=await u.text();return this._workerScriptCache.set(t,o),o}}g(X,"_workerScriptCache",new Map);class te{constructor(){g(this,"context",null);g(this,"isRunningInternal",!1);g(this,"isPausedInternal",!1)}async init(t){this.context=t}setCoresDirectory(t){this.context&&(this.context.assetBaseUrl=t)}setCanvas(t){this.context&&(this.context.canvas=t)}start(){this.isRunningInternal=!0,this.isPausedInternal=!1}pause(){this.isPausedInternal=!0}resume(){this.isPausedInternal=!1}async stop(){this.isRunningInternal=!1,this.isPausedInternal=!1,await this.rawFlushSram()}async restart(){this.pause(),this.start()}async destroy(){await this.stop(),this.context=null}async rawSaveState(t){var e;return(e=this.context)!=null&&e.debug&&console.warn(\`[BaseCoreBridge] Core "\${this.id}" does not support save states.\`),null}async rawLoadState(t,e){var a;return(a=this.context)!=null&&a.debug&&console.warn(\`[BaseCoreBridge] Core "\${this.id}" does not support loading save states.\`),!1}async rawSetBios(t,e){}rawReadMemory(t,e){return null}rawGetMemorySize(){return 0}async rawGetSram(){return null}async rawSetSram(t){return!1}async rawFlushSram(){}getSramPath(){return""}rawGetOptions(){return[]}rawSetOption(t,e){}rawSetCheat(t,e,a){}rawResetCheats(){}rawGetDiscCount(){return 1}async rawChangeDisc(t){return!1}rawSendButton(t,e,a){}rawSendAxis(t,e,a){}rawSetVolume(t){}rawSetSpeed(t){}rawGetFps(){return 60}getCanvas(){var t;if(!((t=this.context)!=null&&t.canvas))throw new Error(\`[BaseCoreBridge] Core "\${this.id}" has no canvas bound.\`);return this.context.canvas}}let q=null;class se extends te{constructor(e,a,l,s){super();g(this,"id");g(this,"name");g(this,"system");g(this,"capabilities");g(this,"_module",null);g(this,"_romData",null);g(this,"_romPath","/home/web_user/retroarch/userdata/content/rom.bin");g(this,"_sramPath","/home/web_user/retroarch/userdata/saves/rom.srm");g(this,"_fps",60);g(this,"_coreOptionsMap",{});g(this,"_additionalFiles",[]);g(this,"_started",!1);g(this,"_pendingBios",new Map);g(this,"_isFastForward",!1);g(this,"_isSlowMotion",!1);g(this,"_isDispatchingFallback",!1);g(this,"_fallbackAxisDirs",Array.from({length:4},()=>({left:!1,right:!1,up:!1,down:!1,rLeft:!1,rRight:!1,rUp:!1,rDown:!1})));this.id=e,this.name=a,this.system=l,this.capabilities=s}async init(e){await super.init(e)}async loadGame(e,a){var u;if(typeof e=="string"){const o=await fetch(e,{headers:(u=this.context)==null?void 0:u.fetchHeaders});if(!o.ok)throw new Error(\`[LibretroAdapter] Failed to fetch ROM from URL: \${e}\`);const r=await o.arrayBuffer();this._romData=new Uint8Array(r)}else if(e instanceof Blob){const o=await e.arrayBuffer();this._romData=new Uint8Array(o)}else e instanceof Uint8Array?this._romData=e:this._romData=new Uint8Array(e);let l=(a==null?void 0:a.fileName)||"rom.bin";(this.id==="retro8"||this.system==="pico8")&&l.toLowerCase().endsWith(".png")&&(l=l.replace(/\\.p8\\.png$/i,".p8").replace(/\\.png$/i,".p8")),this._romPath=\`/home/web_user/retroarch/userdata/content/\${l}\`;const s=l.replace(/\\.[^.]+$/,"");if(this._sramPath=\`/home/web_user/retroarch/userdata/saves/\${s}.srm\`,this._additionalFiles=[],a!=null&&a.additionalFiles)for(const o of a.additionalFiles){let r;if(o.data instanceof Uint8Array)r=o.data;else if(o.data instanceof ArrayBuffer)r=new Uint8Array(o.data);else if(o.data instanceof Blob){const b=await o.data.arrayBuffer();r=new Uint8Array(b)}else r=new Uint8Array(o.data);this._additionalFiles.push({name:o.name,data:r})}await this._instantiateCoreModule(),a!=null&&a.initialSram&&await this.rawSetSram(a.initialSram),this.start()}start(){if(super.start(),!!this._module){if(this._started)this.resume();else if(this._started=!0,typeof this._module.callMain=="function")try{const e=this._module.arguments||["-v",this._romPath,"-c","/home/web_user/retroarch/userdata/retroarch.cfg"];if(this._module.callMain(e),(this.id==="pcsx_rearmed"||this.id==="mednafen_psx_hw")&&typeof this._module._retro_set_controller_port_device=="function"){const a=()=>{var l,s;try{for(let u=0;u<4;u++)(s=(l=this._module)==null?void 0:l._retro_set_controller_port_device)==null||s.call(l,u,517)}catch{}};a(),setTimeout(a,500)}}catch(e){e&&e.name!=="ExitStatus"?console.error("[LibretroAdapter] Error starting callMain:",e):e!=null&&e.status&&e.status!==0&&console.error(\`[LibretroAdapter] Core exited with code \${e.status}\`)}}}pause(){if(!this.isPausedInternal&&(super.pause(),this._module&&!this._sendCommand("OPTION set pause on")&&typeof this._module.pauseMainLoop=="function"))try{this._module.pauseMainLoop()}catch{}}resume(){if(!this._started){super.resume(),this.start();return}if(this.isPausedInternal&&(super.resume(),this._module&&!this._sendCommand("OPTION set pause off")&&typeof this._module.resumeMainLoop=="function"))try{this._module.resumeMainLoop()}catch{}}async stop(){if(await super.stop(),this._module&&typeof this._module.pauseMainLoop=="function")try{this._module.pauseMainLoop()}catch{}await this.rawFlushSram()}async restart(){this._module&&(this.isPausedInternal&&this.resume(),typeof this._module._cmd_reset=="function"?this._module._cmd_reset():this._sendCommand("RESET")||(this._dispatchKeyboardFallback(0,100,!0),setTimeout(()=>this._dispatchKeyboardFallback(0,100,!1),50)))}async destroy(){var e;if(await super.destroy(),this._module){if(typeof this._module.pauseMainLoop=="function")try{this._module.pauseMainLoop()}catch{}if((e=this._module.PThread)!=null&&e.terminateAllThreads)try{this._module.PThread.terminateAllThreads()}catch{}if(typeof this._module.abort=="function")try{this._module.abort()}catch{}this._module=null}this._romData=null,this._started=!1}async rawSaveState(e=0){if(!this._module)return null;if(this._module.gameManager&&typeof this._module.gameManager.getState=="function"){const l=this._module.gameManager.getState();return l?new Uint8Array(l):null}const a=typeof this._module.EmscriptenSendCommand=="function"||typeof this._module.ccall=="function";if(this._module.FS&&a)return this._saveStateViaFs(!1);if(typeof this._module._retro_serialize=="function"&&typeof this._module._retro_serialize_size=="function"){const l=this._module._retro_serialize_size();if(l>0){const s=this._module._malloc(l);if(this._module._retro_serialize(s,l)){const o=new Uint8Array(this._module.HEAPU8.buffer,s,l).slice();return this._module._free(s),o}this._module._free(s)}}return this._module.FS?this._saveStateViaFs(!0):null}async _saveStateViaFs(e){var b,v,c,h,y;if(!((b=this._module)!=null&&b.FS))return null;const a="/home/web_user/retroarch/userdata/states",l="/home/web_user/retroarch/userdata/content";this._ensureDirectories(this._module.FS,a),this._ensureDirectories(this._module.FS,l);const s=this._findStateFiles(this._module.FS);for(const _ of s)try{this._module.FS.unlink(_.path)}catch{}e?(this._dispatchKeyboardFallback(0,101,!0),await new Promise(_=>setTimeout(_,60)),this._dispatchKeyboardFallback(0,101,!1)):this._sendCommand("SAVE_STATE");let u="",o=-1,r=0;for(let _=0;_<120;_++){await new Promise(i=>setTimeout(i,50));const w=this._findStateFiles(this._module.FS);if(w.length===0)continue;const C=w[0],T=C.data;if(!T||T.byteLength===0)continue;const f=T.byteLength>=20&&T[0]===35&&T[1]===82&&T[2]===90&&T[3]===73&&T[4]===80&&T[5]===118;if(f){let i=!1;for(let m=12;m<20;m++)if(T[m]!==0){i=!0;break}if(!i)continue}if(C.path===u&&T.byteLength===o?r++:(u=C.path,o=T.byteLength,r=0),f||r>=1)return(c=(v=this.context)==null?void 0:v.onLog)==null||c.call(v,\`[LibretroAdapter] Captured state snapshot: \${C.path} (\${T.byteLength} bytes)\`,"info"),T}return(y=(h=this.context)==null?void 0:h.onLog)==null||y.call(h,"[LibretroAdapter] Save state polling timed out. No state file in FS.","warn"),null}async rawLoadState(e,a=0){var l,s;if(!this._module)return!1;if(this._module.gameManager&&typeof this._module.gameManager.loadState=="function")return this._module.gameManager.loadState(e),!0;if(this._module.FS){const u="/home/web_user/retroarch/userdata/states",o="/home/web_user/retroarch/userdata/content";try{this._ensureDirectories(this._module.FS,u),this._ensureDirectories(this._module.FS,o);const b=(this._romPath.split("/").pop()||"rom.bin").replace(/\\.[^.]+$/,""),v=new Set([b]),c=this._extractZipFirstEntryName(this._romData);if(c){const w=(c.split("/").pop()||c).replace(/\\.[^.]+$/,"");w&&v.add(w)}for(const _ of v)this._module.FS.writeFile(\`\${u}/\${_}.state\`,e),a>1&&this._module.FS.writeFile(\`\${u}/\${_}.state\${a}\`,e);const h=this._findStateFiles(this._module.FS);for(const _ of h)try{this._module.FS.writeFile(_.path,e)}catch{}this._sendCommand("LOAD_STATE")||(this._dispatchKeyboardFallback(0,102,!0),await new Promise(_=>setTimeout(_,60)),this._dispatchKeyboardFallback(0,102,!1));const y=e.byteLength>2*1024*1024?600:80;return await new Promise(_=>setTimeout(_,y)),(s=(l=this.context)==null?void 0:l.onLog)==null||s.call(l,"[LibretroAdapter] Injected state data into FS and triggered LOAD_STATE","info"),!0}catch(r){console.warn("[LibretroAdapter] Error injecting state into FS:",r)}}if(typeof this._module._retro_unserialize=="function"){const u=this._module._malloc(e.byteLength);this._module.HEAPU8.set(e,u);const o=this._module._retro_unserialize(u,e.byteLength);if(this._module._free(u),o)return!0}return!1}_findSaveFilesRecursive(e,a){const l=[];try{if(!e.analyzePath(a).exists)return l;const s=e.readdir(a);for(const u of s){if(u==="."||u==="..")continue;const o=\`\${a}/\${u}\`,r=e.stat(o);e.isDir(r.mode)?l.push(...this._findSaveFilesRecursive(e,o)):/\\.(srm|mcd|sav)$/i.test(u)&&l.push(o)}}catch{}return l}_collectDirectoryFilesRecursive(e,a,l="",s={}){try{const u=l?\`\${a}/\${l}\`:a;if(!e.analyzePath(u).exists)return s;const o=e.readdir(u);for(const r of o){if(r==="."||r==="..")continue;const b=\`\${u}/\${r}\`,v=l?\`\${l}/\${r}\`:r,c=e.stat(b);if(e.isDir(c.mode))this._collectDirectoryFilesRecursive(e,a,v,s);else{const h=e.readFile(b);h&&(s[v]=new Uint8Array(h))}}}catch{}return s}async rawGetSram(){if(!this._module)return null;if(this._module.gameManager&&typeof this._module.gameManager.getSaveFile=="function"){const e=this._module.gameManager.getSaveFile();return e?new Uint8Array(e):null}if(this._started&&this._module.HEAPU8&&typeof this._module._retro_get_memory_data=="function"&&typeof this._module._retro_get_memory_size=="function")try{const e=this._module._retro_get_memory_size(0),a=e>0?this._module._retro_get_memory_data(0):0;if(a&&e>0)return new Uint8Array(this._module.HEAPU8.subarray(a,a+e))}catch{}if(this._module.FS&&this._sramPath){try{if(this._module.FS.analyzePath(this._sramPath).exists){const a=this._module.FS.readFile(this._sramPath);if(a&&a.length>0)return new Uint8Array(a)}}catch{}const e=this._findSaveFilesRecursive(this._module.FS,"/home/web_user/retroarch/userdata/saves");for(const a of e)try{const l=this._module.FS.readFile(a);if(l&&l.length>0)return new Uint8Array(l)}catch{}if(this.id==="ppsspp"||this.system==="psp"){const a="/home/web_user/retroarch/userdata/saves",l={};for(const s of["PSP/SAVEDATA","PPSSPP/PSP/SAVEDATA"])this._collectDirectoryFilesRecursive(this._module.FS,a,s,l);if(Object.keys(l).length>0)return l}}return null}async rawSetSram(e){if(!this._module)return!1;if(!(e instanceof Uint8Array)){if(!e||typeof e!="object"||!this._module.FS)return!1;const l="/home/web_user/retroarch/userdata/saves";let s=!1;for(const[u,o]of Object.entries(e)){if(!(o instanceof Uint8Array))continue;const r=u.replace(/\\\\/g,"/").replace(/^\\/+/,"");if(!r||r.split("/").includes(".."))continue;const b=\`\${l}/\${r}\`,v=b.substring(0,b.lastIndexOf("/"));try{this._ensureDirectories(this._module.FS,v),this._module.FS.writeFile(b,o),s=!0}catch(c){console.warn(\`[LibretroAdapter] Failed to write multi-file save \${r}:\`,c)}}return s}let a=!1;if(this._module.FS)try{const l=this._sramPath.substring(0,this._sramPath.lastIndexOf("/"));this._ensureDirectories(this._module.FS,l),this._module.FS.writeFile(this._sramPath,e);const s=this._findSaveFilesRecursive(this._module.FS,"/home/web_user/retroarch/userdata/saves");for(const u of s)if(u!==this._sramPath)try{this._module.FS.writeFile(u,e)}catch{}this._module.gameManager&&typeof this._module.gameManager.loadSaveFiles=="function"&&this._module.gameManager.loadSaveFiles(),a=!0}catch(l){console.warn("[LibretroAdapter] Failed to write SRAM to virtual FS:",l)}if(this._started&&this._module.HEAPU8&&typeof this._module._retro_get_memory_data=="function"&&typeof this._module._retro_get_memory_size=="function")try{const l=this._module._retro_get_memory_size(0),s=l>0?this._module._retro_get_memory_data(0):0;if(s&&l>0){const u=Math.min(l,e.byteLength);this._module.HEAPU8.set(e.subarray(0,u),s),a=!0}}catch{}return a}async rawFlushSram(){var e,a;if((e=this._module)!=null&&e.gameManager&&typeof this._module.gameManager.saveSaveFiles=="function")try{this._module.gameManager.saveSaveFiles()}catch{}else if(typeof((a=this._module)==null?void 0:a._cmd_savefiles)=="function")try{this._module._cmd_savefiles()}catch{}}getSramPath(){return this._sramPath}async rawSetBios(e,a){var u,o,r;const l=e.replace(/^.*[\\\\/]/,"");this._pendingBios.set(l,a);const s="/home/web_user/retroarch/userdata/system";if((u=this._module)!=null&&u.FS){if(this._ensureDirectories(this._module.FS,s),this._module.FS.writeFile(\`\${s}/\${l}\`,a),this.id==="flycast"||this.system==="dc"||/^dc_/i.test(l)){const b=\`\${s}/dc\`;this._ensureDirectories(this._module.FS,b),this._module.FS.writeFile(\`\${b}/\${l}\`,a)}(r=(o=this.context)==null?void 0:o.onLog)==null||r.call(o,\`[LibretroAdapter] Injected BIOS: \${l} (\${a.byteLength} bytes)\`,"info")}}rawReadMemory(e,a){if(!this._module)return null;try{if(typeof this._module._retro_get_memory_data=="function"){const l=this._module._retro_get_memory_data(0),s=typeof this._module._retro_get_memory_size=="function"?this._module._retro_get_memory_size(0):0;if(l&&s>0&&e+a<=s&&this._module.HEAPU8)return new Uint8Array(this._module.HEAPU8.buffer,l+e,a).slice()}}catch{}return null}rawGetMemorySize(){if(!this._module)return 0;try{if(typeof this._module._retro_get_memory_size=="function")return this._module._retro_get_memory_size(0)}catch{}return 0}rawGetOptions(){var l,s;if((l=this._module)!=null&&l.gameManager&&typeof this._module.gameManager.getCoreOptions=="function"){const u=this._module.gameManager.getCoreOptions();if(typeof u=="string")return this._parseCoreOptionsString(u)}let e=[];if((s=this._module)!=null&&s.FS){const u=["/home/web_user/retroarch/userdata/retroarch-core-options.cfg","/home/web_user/retroarch/userdata/config/retroarch-core-options.cfg"];for(const o of u)try{if(this._module.FS.analyzePath(o).exists){const r=this._module.FS.readFile(o,{encoding:"utf8"}),b=this._parseRetroArchCoreOptionsCfg(r);if(b.length>0){e=b;break}}}catch{}}const a=D[this.id];if(a&&a.length>0){const u={};for(const o of e)o.currentValue!==void 0&&(u[o.id]=o.currentValue);return a.map(o=>({...o,type:"enum",currentValue:this._coreOptionsMap[o.id]??u[o.id]??o.defaultValue}))}return e}rawSetOption(e,a){var l,s;if(this._coreOptionsMap[e]=a,(l=this._module)!=null&&l.gameManager&&typeof this._module.gameManager.setVariable=="function")try{this._module.gameManager.setVariable(e,a)}catch{}if((s=this._module)!=null&&s.FS){const u=["/home/web_user/retroarch/userdata/retroarch-core-options.cfg","/home/web_user/retroarch/userdata/config/retroarch-core-options.cfg"];let o=!1;for(const r of u){const b=r.endsWith("userdata/retroarch-core-options.cfg");try{if(!b&&!this._module.FS.analyzePath(r).exists)continue;let v=[];this._module.FS.analyzePath(r).exists&&(v=this._module.FS.readFile(r,{encoding:"utf8"}).split(\`
\`));let c=!1;const h=\`\${e} = "\${a}"\`;v=v.map(y=>y.trim().startsWith(\`\${e} \`)||y.trim().startsWith(\`\${e}=\`)?(c=!0,h):y),c||v.push(h),this._module.FS.writeFile(r,v.join(\`
\`)),o=!0}catch{}}if(o&&typeof this._module._cmd_reload_config=="function")try{this._module._cmd_reload_config()}catch{}}}_parseRetroArchCoreOptionsCfg(e){const a=[];for(const l of e.split(\`
\`)){const s=l.trim();if(!s||s.startsWith("#"))continue;const u=s.indexOf("=");if(u<=0)continue;const o=s.slice(0,u).trim(),r=s.slice(u+1).trim().replace(/^"|"$/g,""),b=new Set([r]);r==="enabled"||r==="disabled"?(b.add("enabled"),b.add("disabled")):r==="true"||r==="false"?(b.add("true"),b.add("false")):(r==="ON"||r==="OFF")&&(b.add("ON"),b.add("OFF"));const v=Array.from(b).map(c=>({value:c,label:c}));a.push({id:o,label:o.replace(/^[^_]+_/,"").replace(/_/g," "),type:"enum",choices:v,defaultValue:r,currentValue:this._coreOptionsMap[o]??r})}return a}rawSetCheat(e,a,l){if(this._module&&typeof this._module.cheatChanged=="function")try{this._module.cheatChanged(a,l,e)}catch{}}rawResetCheats(){if(this._module&&typeof this._module._retro_cheat_reset=="function")try{this._module._retro_cheat_reset()}catch{}}rawGetDiscCount(){return 1}async rawChangeDisc(e){var a;if((a=this._module)!=null&&a.gameManager&&typeof this._module.gameManager.loadDisc=="function")try{return this._module.gameManager.loadDisc(e),!0}catch{}return!1}rawSendButton(e,a,l){var s,u,o,r;if(typeof((s=this._module)==null?void 0:s._retrokit_set_joypad_button)=="function"){this._module._retrokit_set_joypad_button(e,a,l?1:0);return}(u=this._module)!=null&&u.gamepad&&typeof this._module.gamepad.sendButton=="function"?this._module.gamepad.sendButton(e,a,l):(o=this._module)!=null&&o.gameManager&&typeof this._module.gameManager.simulateInput=="function"?this._module.gameManager.simulateInput(e,a,l?1:0):(r=this._module)!=null&&r.simulateGamepadButton?this._module.simulateGamepadButton(e,a,l):e>=0&&e<j.length&&this._dispatchKeyboardFallback(e,a,l)}_sendCommand(e){if(!this._module)return!1;try{if(typeof this._module.EmscriptenSendCommand=="function")return this._module.EmscriptenSendCommand(e),!0;if(typeof this._module.ccall=="function")return this._module.ccall("EmscriptenSendCommand",null,["string"],[e]),!0}catch(a){console.warn("[LibretroAdapter] _sendCommand failed for:",e,a)}return!1}_dispatchKeyboardFallback(e,a,l){var s,u;if(!this._isDispatchingFallback){this._isDispatchingFallback=!0;try{const o=(s=j[e])==null?void 0:s[a];if(o){const r=l?"keydown":"keyup",b=new KeyboardEvent(r,{key:o.key,code:o.code,keyCode:o.keyCode,which:o.keyCode,bubbles:!0,cancelable:!0});b._isRetroKitSynthetic=!0,((u=this.context)!=null&&u.canvas&&this.context.canvas.isConnected?this.context.canvas:document).dispatchEvent(b)}}finally{this._isDispatchingFallback=!1}}}rawSendAxis(e,a,l){var s,u,o;if(typeof((s=this._module)==null?void 0:s._retrokit_set_analog_axis)=="function"){const b=Math.max(-1,Math.min(1,l)),v=Math.abs(b)>.05?Math.round(b*32767):0;a===0?this._module._retrokit_set_analog_axis(e,0,0,v):a===1?this._module._retrokit_set_analog_axis(e,0,1,v):a===2?this._module._retrokit_set_analog_axis(e,1,0,v):a===3&&this._module._retrokit_set_analog_axis(e,1,1,v);return}if((u=this._module)!=null&&u.gamepad&&typeof this._module.gamepad.sendAxis=="function")this._module.gamepad.sendAxis(e,a,l);else if((o=this._module)!=null&&o.gameManager&&typeof this._module.gameManager.simulateInput=="function"){const b=Math.abs(l),v=b>.05?Math.round(b*32767):0;a===0?(this._module.gameManager.simulateInput(e,16,l>.05?v:0),this._module.gameManager.simulateInput(e,17,l<-.05?v:0)):a===1?(this._module.gameManager.simulateInput(e,18,l>.05?v:0),this._module.gameManager.simulateInput(e,19,l<-.05?v:0)):a===2?(this._module.gameManager.simulateInput(e,20,l>.05?v:0),this._module.gameManager.simulateInput(e,21,l<-.05?v:0)):a===3&&(this._module.gameManager.simulateInput(e,22,l>.05?v:0),this._module.gameManager.simulateInput(e,23,l<-.05?v:0))}else if(e>=0&&e<this._fallbackAxisDirs.length){const r=this._fallbackAxisDirs[e],b=.5,v=this.id==="pcsx_rearmed";if(a===0){const c=l<-b,h=l>b;c!==r.left&&(r.left=c,this._dispatchKeyboardFallback(e,v?200:6,c)),h!==r.right&&(r.right=h,this._dispatchKeyboardFallback(e,v?201:7,h))}else if(a===1){const c=l<-b,h=l>b;c!==r.up&&(r.up=c,this._dispatchKeyboardFallback(e,v?202:4,c)),h!==r.down&&(r.down=h,this._dispatchKeyboardFallback(e,v?203:5,h))}else if(a===2){const c=l<-b,h=l>b;c!==r.rLeft&&(r.rLeft=c,this._dispatchKeyboardFallback(e,204,c)),h!==r.rRight&&(r.rRight=h,this._dispatchKeyboardFallback(e,205,h))}else if(a===3){const c=l<-b,h=l>b;c!==r.rUp&&(r.rUp=c,this._dispatchKeyboardFallback(e,206,c)),h!==r.rDown&&(r.rDown=h,this._dispatchKeyboardFallback(e,207,h))}}}rawGetFps(){return this._fps}rawSetSpeed(e){const a=e>1.05,l=e>0&&e<.95;a!==this._isFastForward&&(this._isFastForward=a,this._sendCommand("FAST_FORWARD")),l!==this._isSlowMotion&&(this._isSlowMotion=l,this._sendCommand("SLOWMOTION"))}_extractZipFirstEntryName(e){if(!e||e.byteLength<34||e[0]!==80||e[1]!==75||e[2]!==3||e[3]!==4)return null;const a=e[26]|e[27]<<8;if(a<=0||30+a>e.byteLength)return null;try{return new TextDecoder().decode(e.subarray(30,30+a))}catch{return null}}async _instantiateCoreModule(){var c,h,y,_,w,C,T;const e=((c=this.context)==null?void 0:c.assetBaseUrl)||"",a=\`\${e.replace(/\\/$/,"")}/\${this.id}_libretro.js\`,l=\`/home/web_user/retroarch/cores/\${this.id}_libretro.core\`,s="/home/web_user/retroarch/userdata/retroarch.cfg";(h=this.context)!=null&&h.canvas&&!this.context.canvas.id&&(this.context.canvas.id="canvas");const u=!!((y=this.context)!=null&&y.debug),o=u?["-v","-c",s,this._romPath]:["-c",s,this._romPath],r=!!((_=A.getCore(this.id))!=null&&_.needsWebGL2),b=this.id==="ppsspp"?await this._acquirePpssppAssets(e):null,v={canvas:(w=this.context)==null?void 0:w.canvas,webglContextAttributes:{preserveDrawingBuffer:!0,antialias:!1,powerPreference:"high-performance",majorVersion:r?2:1,minorVersion:0},noInitialRun:!0,arguments:o,corePath:l,locateFile:(f,i)=>e?\`\${e.replace(/\\/$/,"")}/\${f}\`:(i||"")+f,ENV:{LIBRARY_PATH:l},preRun:[f=>{var i,m,p;if(f.ENV&&(f.ENV.LIBRARY_PATH=l),f.FS){this._ensureDirectories(f.FS,"/home"),this._ensureDirectories(f.FS,"/home/web_user"),this._ensureDirectories(f.FS,"/home/web_user/retroarch"),this._ensureDirectories(f.FS,"/home/web_user/retroarch/cores"),this._ensureDirectories(f.FS,"/home/web_user/retroarch/userdata"),this._ensureDirectories(f.FS,"/home/web_user/retroarch/userdata/content"),this._ensureDirectories(f.FS,"/home/web_user/retroarch/userdata/saves"),this._ensureDirectories(f.FS,"/home/web_user/retroarch/userdata/states"),this._ensureDirectories(f.FS,"/home/web_user/retroarch/userdata/system");try{f.FS.writeFile(l,new Uint8Array)}catch{}b&&this._injectPpssppAssets(f.FS,b);for(const[x,P]of this._pendingBios.entries())try{f.FS.writeFile(\`/home/web_user/retroarch/userdata/system/\${x}\`,P),(this.id==="flycast"||this.system==="dc"||/^dc_/i.test(x))&&(this._ensureDirectories(f.FS,"/home/web_user/retroarch/userdata/system/dc"),f.FS.writeFile(\`/home/web_user/retroarch/userdata/system/dc/\${x}\`,P)),(m=(i=this.context)==null?void 0:i.onLog)==null||m.call(i,\`[LibretroAdapter] Flushed queued BIOS: \${x} (\${P.byteLength} bytes)\`,"info")}catch(k){console.warn("[LibretroAdapter] Failed to flush queued BIOS:",x,k)}const S=['video_driver = "gl"','audio_driver = "rwebaudio"','input_driver = "rwebinput"','input_joypad_driver = "null"','input_autodetect_enable = "false"','video_vsync = "false"','video_smooth = "false"','video_font_enable = "false"','config_save_on_exit = "false"','video_threaded = "false"','video_shared_context = "true"','video_hard_sync = "false"','video_frame_delay = "0"','audio_latency = "64"','audio_sync = "true"','fastforward_ratio = "3.0"','slowmotion_ratio = "3.0"','savefile_directory = "/home/web_user/retroarch/userdata/saves"','sort_savefiles_enable = "false"','sort_savefiles_by_content_enable = "false"','savefiles_in_content_dir = "false"','autosave_interval = "5"','savestate_directory = "/home/web_user/retroarch/userdata/states"','sort_savestates_enable = "false"','sort_savestates_by_content_enable = "false"','savestates_in_content_dir = "false"','state_slot = "0"','system_directory = "/home/web_user/retroarch/userdata/system"','content_directory = "/home/web_user/retroarch/userdata/content"','rgui_browser_directory = "/home/web_user/retroarch/userdata/content"',...le(),...this.id==="pcsx_rearmed"||this.id==="mednafen_psx_hw"?['input_libretro_device_p1 = "517"','input_libretro_device_p2 = "517"','input_libretro_device_p3 = "517"','input_libretro_device_p4 = "517"']:[],'network_cmd_enable = "true"','stdin_cmd_enable = "false"','bundle_assets_extract_enable = "false"',""].join(\`
\`),B=(p=this.context)==null?void 0:p.retroAchievements;let O=S;B&&B.username&&(O+=['cheevos_enable = "true"',\`cheevos_username = "\${B.username}"\`,\`cheevos_token = "\${B.token||""}"\`,\`cheevos_password = "\${B.token||""}"\`,\`cheevos_hardcore_mode_enable = "\${B.hardcore?"true":"false"}"\`,'cheevos_badges_enable = "true"','cheevos_visibility_summary = "true"','cheevos_visibility_unlock = "true"','cheevos_visibility_mastery = "true"',""].join(\`
\`));try{f.FS.writeFile(s,O)}catch{}const V={...this.id==="flycast"?{reicast_boot_to_bios:"disabled",reicast_hle_bios:this._pendingBios.has("dc_boot.bin")?"disabled":"enabled",reicast_threaded_rendering:"disabled",reicast_synchronous_rendering:"disabled",reicast_internal_resolution:"640x480",reicast_mipmapping:"disabled",reicast_anisotropic_filtering:"1",reicast_texupscale:"disabled",reicast_enable_rttb:"disabled",reicast_enable_purupuru:"disabled",reicast_alpha_sorting:"per-strip (fast, least accurate)",reicast_delay_frame_swapping:"disabled",reicast_frame_skipping:"enabled",reicast_framerate:"normal"}:{},...this._coreOptionsMap},U=Object.entries(V);if(U.length>0){const x=\`\${U.map(([P,k])=>\`\${P} = "\${k}"\`).join(\`
\`)}
\`;for(const P of["/home/web_user/retroarch/userdata/retroarch-core-options.cfg","/home/web_user/retroarch/userdata/config/retroarch-core-options.cfg"])try{f.FS.writeFile(P,x)}catch{}}if(this._romData)try{f.FS.writeFile(this._romPath,this._romData)}catch(x){console.error("[LibretroAdapter] Error writing ROM to virtual FS:",x)}for(const x of this._additionalFiles)try{const k=\`/home/web_user/retroarch/userdata/content/\${x.name.replace(/^\\/+/,"")}\`,H=k.substring(0,k.lastIndexOf("/"));this._ensureDirectories(f.FS,H),f.FS.writeFile(k,x.data)}catch(P){console.warn("[LibretroAdapter] Error writing companion file:",x.name,P)}}}],stdin:()=>null,print:f=>{var i,m;u&&console.log(\`[\${this.id}]\`,f),(m=(i=this.context)==null?void 0:i.onLog)==null||m.call(i,f,"info")},printErr:f=>{var i,m;u&&console.error(\`[\${this.id} Err]\`,f),(m=(i=this.context)==null?void 0:i.onLog)==null||m.call(i,f,"error")}};try{const f=await import(a),i=f.default||f[this.id]||f;if(typeof i!="function")throw new Error(\`Core script at "\${a}" did not provide a callable factory function.\`);this._module=await i(v)}catch(f){if(a.startsWith("http")&&!a.includes("/libretro-cores/")){const m=\`/libretro-cores/\${this.id}_libretro.js\`;try{const p=await import(m),S=p.default||p[this.id]||p;if(typeof S=="function"){v.locateFile=B=>\`/libretro-cores/\${B}\`,this._module=await S(v);return}}catch(p){console.error("[LibretroAdapter] Proxy fallback failed:",p)}}const i=\`Failed to load WASM core from "\${a}": \${(f==null?void 0:f.message)||f}\`;throw console.error("[LibretroAdapter]",i,f),(T=(C=this.context)==null?void 0:C.onLog)==null||T.call(C,i,"error"),new Error(i)}}async _acquirePpssppAssets(e){var u,o,r,b,v;if(q)return q;const a=[e?\`\${e.replace(/\\/$/,"")}/ppsspp-assets.zip\`:"","/emulatorjs-cores/stable/data/cores/ppsspp-assets.zip","https://cdn.emulatorjs.org/stable/data/cores/ppsspp-assets.zip"].filter(Boolean);(o=(u=this.context)==null?void 0:u.onLog)==null||o.call(u,"[LibretroAdapter] Downloading PPSSPP asset package...","info");let l=null;for(const c of a)try{const h=await fetch(c,{headers:(r=this.context)==null?void 0:r.fetchHeaders});if(h.ok){l=new Uint8Array(await h.arrayBuffer());break}}catch{}if(!l)throw new Error("[LibretroAdapter] Failed to download PPSSPP assets from any candidate URL.");(v=(b=this.context)==null?void 0:b.onLog)==null||v.call(b,"[LibretroAdapter] Unpacking PPSSPP system assets (ZIP)...","info");const s=await X.decompress(l,"zip");return q=s,s}_injectPpssppAssets(e,a){this._ensureDirectories(e,"/PPSSPP"),this._ensureDirectories(e,"/home/web_user/retroarch/userdata/system/PPSSPP");for(const[l,s]of Object.entries(a)){const u=l.replace(/\\\\/g,"/").replace(/^\\.?\\/?ppsspp\\//i,"");if(!u)continue;if(u.endsWith("/")||l.endsWith("/")){const b=u.replace(/\\/$/,"");b&&(this._ensureDirectories(e,\`/PPSSPP/\${b}\`),this._ensureDirectories(e,\`/home/web_user/retroarch/userdata/system/PPSSPP/\${b}\`));continue}const o=\`/PPSSPP/\${u}\`,r=\`/home/web_user/retroarch/userdata/system/PPSSPP/\${u}\`;this._ensureDirectories(e,o.substring(0,o.lastIndexOf("/"))),this._ensureDirectories(e,r.substring(0,r.lastIndexOf("/")));try{e.writeFile(o,s),e.writeFile(r,s)}catch{}}}_findStateFiles(e){const a=[],l=new Set,s=u=>{if(!l.has(u)){l.add(u);try{if(!e.analyzePath(u).exists)return;const o=e.readdir(u).filter(r=>r!=="."&&r!=="..");for(const r of o){const b=u==="/"?\`/\${r}\`:\`\${u}/\${r}\`;try{const v=e.stat(b);if(e.isDir?e.isDir(v.mode):(v.mode&16384)!==0)b!=="/dev"&&b!=="/proc"&&s(b);else if(r.includes(".state")||r.endsWith(".state")){const h=e.readFile(b);h&&h.length>0&&a.push({path:b,data:new Uint8Array(h)})}}catch{}}}catch{}}};return s("/home/web_user/retroarch"),a}_ensureDirectories(e,a){const l=a.split("/").filter(Boolean);let s="";for(const u of l){s+=\`/\${u}\`;try{e.analyzePath(s).exists||e.mkdir(s)}catch{}}}_parseCoreOptionsString(e){var s,u;const a=[],l=e.split(\`
\`);for(const o of l){if(!o.trim())continue;const r=o.split(/;\\s*/);if(r.length<2)continue;const[b,v]=r[0].split("|"),c=r[1].split("|").map(h=>({value:h.trim(),label:h.trim()}));b&&a.push({id:b.trim(),label:b.trim().replace(/^[^_]+_/,"").replace(/_/g," "),type:"enum",choices:c,defaultValue:((s=c[0])==null?void 0:s.value)||"",currentValue:(v==null?void 0:v.trim())||((u=c[0])==null?void 0:u.value)||""})}return a}}class \${constructor(){g(this,"_listeners",new Map)}addEventListener(t,e){if(typeof e!="function")return;let a=this._listeners.get(t);a||(a=new Set,this._listeners.set(t,a)),a.add(e)}removeEventListener(t,e){var a;(a=this._listeners.get(t))==null||a.delete(e)}dispatchEvent(t){if(!t||!t.type)return!0;const e=this._listeners.get(t.type);if(!e)return!0;for(const a of[...e])try{a(t)}catch{}return!t.defaultPrevented}clear(){this._listeners.clear()}}function R(){const d=new Map;return{cssText:"",setProperty(t,e){d.set(t,String(e??""))},getPropertyValue(t){return d.get(t)??""},removeProperty(t){const e=d.get(t)??"";return d.delete(t),e}}}function I(d,t={},e){return{type:d,target:e??null,currentTarget:e??null,bubbles:!!t.bubbles,cancelable:!!t.cancelable,defaultPrevented:!1,timeStamp:performance.now(),preventDefault(){this.defaultPrevented=!0},stopPropagation(){},stopImmediatePropagation(){},...t}}function re(d,t,e){const a=globalThis,l=new $,s=new $,u=new $,o=new Set;let r={left:0,top:0,width:d.width||640,height:d.height||480,right:d.width||640,bottom:d.height||480},b=1,v=!1;const c=d,h=new Map([["id","canvas"]]);c.id="canvas",c.nodeName="CANVAS",c.tagName="CANVAS",c.style=R(),c.tabIndex=0,c.isConnected=!0,c.classList={add:()=>{},remove:()=>{},toggle:()=>!1,contains:()=>!1},c.getAttribute=i=>h.get(i)??null,c.setAttribute=(i,m)=>{h.set(i,String(m))},c.removeAttribute=i=>{h.delete(i)},c.hasAttribute=i=>h.has(i),c.focus=()=>{},c.blur=()=>{},c.setPointerCapture=()=>{},c.releasePointerCapture=()=>{},c.hasPointerCapture=()=>!1,c.requestPointerLock=()=>{},c.requestFullscreen=()=>Promise.resolve(),c.contains=i=>i===d,c.getBoundingClientRect=()=>({...r}),c.addEventListener=(i,m)=>u.addEventListener(i,m),c.removeEventListener=(i,m)=>u.removeEventListener(i,m),c.dispatchEvent=i=>(i&&!i.target&&(i.target=d),u.dispatchEvent(i));try{Object.defineProperties(c,{clientWidth:{configurable:!0,get:()=>r.width||d.width},clientHeight:{configurable:!0,get:()=>r.height||d.height},offsetWidth:{configurable:!0,get:()=>r.width||d.width},offsetHeight:{configurable:!0,get:()=>r.height||d.height}})}catch{}for(const i of["KeyboardEvent","MouseEvent","WheelEvent","PointerEvent","FocusEvent","TouchEvent","InputEvent"])typeof a[i]>"u"&&(a[i]=function(p,S={}){return I(p,S)});const y=new Set;typeof a.ResizeObserver>"u"&&(a.ResizeObserver=class{constructor(m){this._cb=m}observe(){y.add(this._cb)}unobserve(){y.delete(this._cb)}disconnect(){y.delete(this._cb)}}),typeof a.MutationObserver>"u"&&(a.MutationObserver=class{observe(){}disconnect(){}takeRecords(){return[]}}),typeof a.IntersectionObserver>"u"&&(a.IntersectionObserver=class{observe(){}unobserve(){}disconnect(){}takeRecords(){return[]}});const _=typeof a.addEventListener=="function"?a.addEventListener.bind(a):null,w=typeof a.removeEventListener=="function"?a.removeEventListener.bind(a):null;a.window=a,a.addEventListener=(i,m,p)=>{if(_&&(i==="message"||i==="error"||i==="messageerror")){_(i,m,p);return}l.addEventListener(i,m)},a.removeEventListener=(i,m,p)=>{if(w&&(i==="message"||i==="error"||i==="messageerror")){w(i,m,p);return}l.removeEventListener(i,m)},a.dispatchEvent=i=>l.dispatchEvent(i);try{Object.defineProperties(a,{innerWidth:{configurable:!0,get:()=>r.width||d.width},innerHeight:{configurable:!0,get:()=>r.height||d.height},devicePixelRatio:{configurable:!0,get:()=>b}})}catch{}a.getComputedStyle=a.getComputedStyle||(()=>{const i=\`\${r.width||d.width||640}px\`,m=\`\${r.height||d.height||480}px\`;return{...R(),width:i,height:m,getPropertyValue(p){return p==="width"?i:p==="height"?m:""}}}),a.matchMedia=a.matchMedia||(()=>({matches:!1,media:"",onchange:null,addListener:()=>{},removeListener:()=>{},addEventListener:()=>{},removeEventListener:()=>{},dispatchEvent:()=>!1})),a.screen=a.screen||{width:1920,height:1080,availWidth:1920,availHeight:1080},a.document={get hidden(){return v},get visibilityState(){return v?"hidden":"visible"},activeElement:d,body:{appendChild:()=>{},removeChild:()=>{},style:R()},head:{appendChild:()=>{},removeChild:()=>{},style:R()},documentElement:{style:R()},getElementById:i=>i==="canvas"?d:null,querySelector:i=>i==="#canvas"||i==="canvas"?d:null,querySelectorAll:i=>i==="#canvas"||i==="canvas"?[d]:[],contains:()=>!0,createElement:i=>i==="canvas"?typeof OffscreenCanvas<"u"?new OffscreenCanvas(300,150):{style:{},getContext:()=>null}:{style:R(),setAttribute:()=>{},getAttribute:()=>null,addEventListener:()=>{}},addEventListener:(i,m)=>s.addEventListener(i,m),removeEventListener:(i,m)=>s.removeEventListener(i,m),dispatchEvent:i=>(i&&!i.target&&(i.target=a.document),s.dispatchEvent(i)),pointerLockElement:null,fullscreenElement:null,exitPointerLock:()=>{},exitFullscreen:()=>Promise.resolve()};class C{connect(){return this}disconnect(){}}class T extends C{constructor(){super(...arguments);g(this,"gain",{value:1,setValueAtTime:()=>{}})}}class f{constructor(){g(this,"sampleRate",t||48e3);g(this,"state","running");g(this,"destination",new C);g(this,"baseLatency",.01);g(this,"outputLatency",.01);g(this,"onstatechange",null);g(this,"_startMs",performance.now());g(this,"_events",new $)}addEventListener(m,p){this._events.addEventListener(m,p)}removeEventListener(m,p){this._events.removeEventListener(m,p)}dispatchEvent(m){return this._events.dispatchEvent(m)}get currentTime(){return(performance.now()-this._startMs)/1e3}resume(){var p;this.state="running";const m=I("statechange",{},this);return(p=this.onstatechange)==null||p.call(this,m),this._events.dispatchEvent(m),Promise.resolve()}suspend(){var p;this.state="suspended";const m=I("statechange",{},this);return(p=this.onstatechange)==null||p.call(this,m),this._events.dispatchEvent(m),Promise.resolve()}close(){return this.state="closed",this._events.clear(),Promise.resolve()}createGain(){return new T}createBuffer(m,p,S){const B=S||this.sampleRate||48e3,O=Array.from({length:m},()=>new Float32Array(p));return{numberOfChannels:m,length:p,sampleRate:B,duration:p/B,getChannelData:V=>O[V]||O[0]}}createBufferSource(){const m=Object.assign(new C,{buffer:null,loop:!1,onended:null,start:()=>{const p=m.buffer;if(p&&typeof p.getChannelData=="function"){const S=new Float32Array(p.getChannelData(0)),B=p.numberOfChannels>1?new Float32Array(p.getChannelData(1)):new Float32Array(S);e(S,B)}if(typeof m.onended=="function"){const S=p!=null&&p.duration?Math.max(1,p.duration*1e3):16;setTimeout(()=>{var B;try{(B=m.onended)==null||B.call(m)}catch{}},S)}},stop:()=>{}});return m}createScriptProcessor(m=1024,p=0,S=2){const B=m||1024,O=Math.max(1,S||2),V=new Float32Array(B),U=new Float32Array(B),x={numberOfChannels:O,length:B,sampleRate:this.sampleRate,getChannelData:ae=>ae===0?V:U},P=Object.assign(new C,{bufferSize:B,onaudioprocess:null}),k=Math.max(4,B/this.sampleRate*1e3),H=setInterval(()=>{if(!(this.state!=="running"||typeof P.onaudioprocess!="function")){V.fill(0),U.fill(0);try{P.onaudioprocess({outputBuffer:x}),e(new Float32Array(V),new Float32Array(O>1?U:V))}catch{}}},k);return o.add(H),P.disconnect=()=>{clearInterval(H),o.delete(H)},P}}return a.AudioContext=f,a.webkitAudioContext=f,{updateCanvasRect(i,m=1){r=i,b=m,l.dispatchEvent(I("resize",{},a));for(const p of[...y])try{p([{target:d,contentRect:{x:i.left,y:i.top,left:i.left,top:i.top,width:i.width,height:i.height,right:i.right,bottom:i.bottom}}])}catch{}},dispatchInputEvent(i,m){const p=i==="canvas"?d:i==="document"?a.document:a,S=I(m.type,m,p);i==="canvas"?u.dispatchEvent(S):i==="document"?s.dispatchEvent(S):l.dispatchEvent(S)},setVisibility(i){v=i,s.dispatchEvent(I("visibilitychange",{},a.document))},destroy(){for(const i of o)clearInterval(i);o.clear(),y.clear(),l.clear(),s.clear(),u.clear()}}}let G=null,W=null,K=null,N=null,F=null,z=null,Q="",J=-1,Z="";function M(d,t=[]){self.postMessage(d,t)}function Y(){if(!G)return;const d=G.rawGetOptions(),t=G.rawGetDiscCount(),e=G.getSramPath(),a=G.rawGetMemorySize();if(a>0&&!N&&typeof SharedArrayBuffer<"u")try{N=new SharedArrayBuffer(a),F=new Uint8Array(N)}catch{N=null,F=null}const l=JSON.stringify(d);(l!==Q||t!==J||e!==Z||N)&&(Q=l,J=t,Z=e,M({type:"syncMeta",options:d,discCount:t,sramPath:e,memorySize:a,memorySab:N}))}function ie(){if(!G||!F||F.byteLength===0)return;const d=G.rawReadMemory(0,F.byteLength);d&&d.byteLength===F.byteLength&&F.set(d)}function ee(d){if(!d)return[];if(d instanceof Uint8Array&&!(d.buffer instanceof SharedArrayBuffer))return[d.buffer];if(typeof d=="object"&&!Array.isArray(d)){const t=[];for(const e of Object.values(d))e instanceof Uint8Array&&!(e.buffer instanceof SharedArrayBuffer)&&t.push(e.buffer);return t}return[]}async function oe(d){K=d.canvas,W=re(K,d.sampleRate,(t,e)=>{M({type:"audio",left:t,right:e},[t.buffer,e.buffer])}),W.updateCanvasRect(d.rect,d.dpr),G=new se(d.id,d.name,d.system,d.capabilities),await G.init({canvas:K,assetBaseUrl:d.assetBaseUrl,audioContext:new globalThis.AudioContext,fetchHeaders:d.fetchHeaders,debug:d.debug,retroAchievements:d.retroAchievements,onFpsUpdate:t=>{M({type:"fps",fps:t}),Y()},onSramDirty:t=>{const e=ee(t);M({type:"sramDirty",data:t},e)},onLog:(t,e)=>{M({type:"log",message:t,level:e})}})}async function ue(d="image/png",t=.92){if(!K)return null;const a=await(await K.convertToBlob({type:d,quality:t})).arrayBuffer();return new Uint8Array(a)}self.onmessage=async d=>{const t=d.data;if(!(!t||!t.type)){if(t.type==="rpc"){const{callId:e,method:a,args:l=[]}=t;try{let s;if(a==="init")await oe(l[0]),s=!0;else if(a==="rawTakeScreenshot")s=await ue(l[0],l[1]);else if(G)s=await G[a](...l),a==="loadGame"?(Y(),z&&clearInterval(z),z=setInterval(ie,50)):(a==="destroy"||a==="stop")&&(z&&(clearInterval(z),z=null),a==="destroy"&&(W==null||W.destroy(),W=null,G=null));else throw new Error("Libretro worker adapter not initialized");const u=ee(s);M({type:"rpcResult",callId:e,ok:!0,result:s},u)}catch(s){M({type:"rpcResult",callId:e,ok:!1,error:(s==null?void 0:s.message)||String(s)})}return}if(t.type==="cmd"&&G){const{method:e,args:a=[]}=t;try{G[e](...a),e==="rawSetOption"&&Y()}catch{}return}if(t.type==="resize"){W==null||W.updateCanvasRect(t.rect,t.dpr);return}if(t.type==="inputEvent"){W==null||W.dispatchInputEvent(t.target,t.eventData);return}t.type==="visibility"&&(W==null||W.setVisibility(!!t.hidden))}}})();
//# sourceMappingURL=libretro.worker-BKTi8kOe.js.map
`, pe = typeof self < "u" && self.Blob && new Blob([Se], { type: "text/javascript;charset=utf-8" });
function Ve(p) {
  let t;
  try {
    if (t = pe && (self.URL || self.webkitURL).createObjectURL(pe), !t) throw "";
    const e = new Worker(t, {
      name: p == null ? void 0 : p.name
    });
    return e.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), e;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(Se),
      {
        name: p == null ? void 0 : p.name
      }
    );
  } finally {
    t && (self.URL || self.webkitURL).revokeObjectURL(t);
  }
}
class X extends $ {
  constructor(e, a, l, s) {
    super();
    c(this, "id");
    c(this, "name");
    c(this, "system");
    c(this, "capabilities");
    c(this, "_worker", null);
    c(this, "_audioBridge", null);
    c(this, "_resizeObserver", null);
    c(this, "_nextCallId", 1);
    c(this, "_pending", /* @__PURE__ */ new Map());
    c(this, "_cachedOptions", []);
    c(this, "_cachedDiscCount", 1);
    c(this, "_cachedSramPath", "/home/web_user/retroarch/userdata/saves/rom.srm");
    c(this, "_cachedFps", 60);
    c(this, "_cachedMemorySize", 0);
    c(this, "_memoryView", null);
    c(this, "_cleanupListeners", []);
    c(this, "_offscreenTransferred", !1);
    this.id = e, this.name = a, this.system = l, this.capabilities = s;
  }
  static isSupported(e) {
    return typeof navigator < "u" && (/iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ? !1 : typeof Worker < "u" && typeof OffscreenCanvas < "u" && !!(e && typeof e.transferControlToOffscreen == "function");
  }
  async init(e) {
    if (await super.init(e), !X.isSupported(e.canvas))
      throw new Error(
        "[WorkerLibretroAdapter] OffscreenCanvas or Web Worker is not supported."
      );
    this._audioBridge = new Re(e.audioContext), await this._audioBridge.init();
    const a = new Ve();
    this._worker = a, a.onmessage = (o) => this._handleMessage(o), a.onerror = (o) => {
      console.error("[WorkerLibretroAdapter] Worker error:", o);
      const u = new Error(
        `[WorkerLibretroAdapter] Worker error: ${o.message || "script load failed"}`
      );
      for (const [, d] of this._pending)
        d.reject(u);
      this._pending.clear();
    };
    const l = e.canvas.transferControlToOffscreen();
    this._offscreenTransferred = !0;
    const s = typeof window < "u" ? window.location.href : "http://localhost/", i = e.assetBaseUrl ? new URL(e.assetBaseUrl, s).href : "", r = e.canvas.getBoundingClientRect(), n = {
      left: r.left,
      top: r.top,
      width: r.width || e.canvas.width || 640,
      height: r.height || e.canvas.height || 480,
      right: r.right,
      bottom: r.bottom
    };
    await this._rpc(
      "init",
      [
        {
          id: this.id,
          name: this.name,
          system: this.system,
          capabilities: this.capabilities,
          canvas: l,
          assetBaseUrl: i,
          sampleRate: e.audioContext.sampleRate || 48e3,
          fetchHeaders: e.fetchHeaders,
          debug: e.debug,
          retroAchievements: e.retroAchievements,
          rect: n,
          dpr: typeof window < "u" && window.devicePixelRatio || 1
        }
      ],
      [l]
    ), this._attachDomForwarders(e.canvas);
  }
  _attachDomForwarders(e) {
    const a = () => {
      if (!this._worker) return;
      const n = e.getBoundingClientRect();
      this._worker.postMessage({
        type: "resize",
        rect: {
          left: n.left,
          top: n.top,
          width: n.width,
          height: n.height,
          right: n.right,
          bottom: n.bottom
        },
        dpr: typeof window < "u" && window.devicePixelRatio || 1
      });
    };
    if (typeof ResizeObserver < "u" && (this._resizeObserver = new ResizeObserver(a), this._resizeObserver.observe(e)), typeof requestAnimationFrame == "function" && requestAnimationFrame(a), typeof window < "u") {
      const n = (b) => (f) => {
        this._worker && this._worker.postMessage({
          type: "inputEvent",
          target: "document",
          eventData: {
            type: b,
            key: f.key,
            code: f.code,
            keyCode: f.keyCode,
            which: f.which,
            repeat: f.repeat,
            shiftKey: f.shiftKey,
            ctrlKey: f.ctrlKey,
            altKey: f.altKey,
            metaKey: f.metaKey
          }
        });
      }, o = n("keydown"), u = n("keyup");
      document.addEventListener("keydown", o), document.addEventListener("keyup", u), this._cleanupListeners.push(() => {
        document.removeEventListener("keydown", o), document.removeEventListener("keyup", u);
      });
      const d = () => {
        var b;
        (b = this._worker) == null || b.postMessage({
          type: "visibility",
          hidden: document.hidden
        });
      };
      document.addEventListener("visibilitychange", d), this._cleanupListeners.push(
        () => document.removeEventListener("visibilitychange", d)
      );
    }
    const l = (n) => (o) => {
      var u;
      (u = this._worker) == null || u.postMessage({
        type: "inputEvent",
        target: "canvas",
        eventData: {
          type: n,
          clientX: o.clientX,
          clientY: o.clientY,
          movementX: o.movementX,
          movementY: o.movementY,
          button: o.button,
          buttons: o.buttons
        }
      });
    }, s = l("mousemove"), i = l("mousedown"), r = l("mouseup");
    e.addEventListener("mousemove", s), e.addEventListener("mousedown", i), e.addEventListener("mouseup", r), this._cleanupListeners.push(() => {
      e.removeEventListener("mousemove", s), e.removeEventListener("mousedown", i), e.removeEventListener("mouseup", r);
    });
  }
  _handleMessage(e) {
    var l, s, i, r, n, o, u;
    const a = e.data;
    if (!(!a || !a.type))
      switch (a.type) {
        case "rpcResult": {
          const d = this._pending.get(a.callId);
          if (!d) break;
          this._pending.delete(a.callId), a.ok ? d.resolve(a.result) : d.reject(new Error(a.error || "Worker RPC failed"));
          break;
        }
        case "audio": {
          (l = this._audioBridge) == null || l.pushFrames(a.left, a.right);
          break;
        }
        case "fps": {
          this._cachedFps = a.fps, (i = (s = this.context) == null ? void 0 : s.onFpsUpdate) == null || i.call(s, a.fps);
          break;
        }
        case "sramDirty": {
          (n = (r = this.context) == null ? void 0 : r.onSramDirty) == null || n.call(r, a.data);
          break;
        }
        case "log": {
          (u = (o = this.context) == null ? void 0 : o.onLog) == null || u.call(o, a.message, a.level);
          break;
        }
        case "syncMeta": {
          Array.isArray(a.options) && (this._cachedOptions = a.options), typeof a.discCount == "number" && (this._cachedDiscCount = a.discCount), typeof a.sramPath == "string" && (this._cachedSramPath = a.sramPath), typeof a.memorySize == "number" && (this._cachedMemorySize = a.memorySize), a.memorySab && !this._memoryView && (this._memoryView = new Uint8Array(a.memorySab));
          break;
        }
      }
  }
  _rpc(e, a = [], l = []) {
    if (!this._worker)
      return Promise.reject(
        new Error("[WorkerLibretroAdapter] Worker not active")
      );
    const s = this._nextCallId++;
    return new Promise((i, r) => {
      this._pending.set(s, { resolve: i, reject: r }), this._worker.postMessage(
        { type: "rpc", callId: s, method: e, args: a },
        l
      );
    });
  }
  _cmd(e, a = []) {
    var l;
    (l = this._worker) == null || l.postMessage({ type: "cmd", method: e, args: a });
  }
  async loadGame(e, a) {
    let l = e;
    const s = [];
    if (e instanceof Blob) {
      const r = await e.arrayBuffer();
      l = r, s.push(r);
    } else if (e instanceof ArrayBuffer)
      s.push(e);
    else if (e instanceof Uint8Array) {
      const r = e.slice();
      l = r, s.push(r.buffer);
    } else typeof e == "string" && typeof window < "u" && (l = new URL(e, window.location.href).href);
    let i = a;
    if (a != null && a.additionalFiles) {
      const r = await Promise.all(
        a.additionalFiles.map(async (n) => {
          let o;
          return n.data instanceof Uint8Array ? o = n.data.slice() : n.data instanceof ArrayBuffer ? o = new Uint8Array(n.data.slice(0)) : n.data instanceof Blob ? o = new Uint8Array(await n.data.arrayBuffer()) : o = new Uint8Array(n.data), s.push(o.buffer), { name: n.name, data: o };
        })
      );
      i = { ...a, additionalFiles: r };
    }
    await this._rpc("loadGame", [l, i], s);
  }
  start() {
    this._cmd("start");
  }
  pause() {
    this._cmd("pause");
  }
  resume() {
    this._cmd("resume");
  }
  async stop() {
    await this._rpc("stop");
  }
  async restart() {
    await this._rpc("restart");
  }
  async destroy() {
    var e, a;
    for (const l of this._cleanupListeners) l();
    if (this._cleanupListeners = [], (e = this._resizeObserver) == null || e.disconnect(), this._resizeObserver = null, (a = this._audioBridge) == null || a.destroy(), this._audioBridge = null, this._worker) {
      try {
        await this._rpc("destroy");
      } catch {
      }
      this._worker.terminate(), this._worker = null;
    }
    for (const l of this._pending.values())
      l.reject(new Error("Worker destroyed"));
    this._pending.clear();
  }
  get hasTransferredCanvas() {
    return this._offscreenTransferred;
  }
  rawSaveState(e = 0) {
    return this._rpc("rawSaveState", [e]);
  }
  rawLoadState(e, a = 0) {
    const l = e.slice();
    return this._rpc("rawLoadState", [l, a], [l.buffer]);
  }
  rawSetBios(e, a) {
    const l = a.slice();
    return this._rpc("rawSetBios", [e, l], [l.buffer]);
  }
  rawReadMemory(e, a) {
    return !this._memoryView || e < 0 || e + a > this._memoryView.byteLength ? null : this._memoryView.slice(e, e + a);
  }
  rawGetMemorySize() {
    return this._cachedMemorySize;
  }
  rawGetSram() {
    return this._rpc("rawGetSram");
  }
  rawSetSram(e) {
    if (e instanceof Uint8Array) {
      const s = e.slice();
      return this._rpc("rawSetSram", [s], [s.buffer]);
    }
    const a = {}, l = [];
    for (const [s, i] of Object.entries(e)) {
      const r = i.slice();
      a[s] = r, l.push(r.buffer);
    }
    return this._rpc("rawSetSram", [a], l);
  }
  rawFlushSram() {
    return this._rpc("rawFlushSram");
  }
  getSramPath() {
    return this._cachedSramPath;
  }
  rawGetOptions() {
    return this._cachedOptions;
  }
  rawSetOption(e, a) {
    this._cmd("rawSetOption", [e, a]);
  }
  rawSetCheat(e, a, l) {
    this._cmd("rawSetCheat", [e, a, l]);
  }
  rawResetCheats() {
    this._cmd("rawResetCheats");
  }
  rawGetDiscCount() {
    return this._cachedDiscCount;
  }
  rawChangeDisc(e) {
    return this._rpc("rawChangeDisc", [e]);
  }
  rawSendButton(e, a, l) {
    this._cmd("rawSendButton", [e, a, l]);
  }
  rawSendAxis(e, a, l) {
    this._cmd("rawSendAxis", [e, a, l]);
  }
  rawSetVolume(e) {
    this._cmd("rawSetVolume", [e]);
  }
  rawSetSpeed(e) {
    this._cmd("rawSetSpeed", [e]);
  }
  rawGetFps() {
    return this._cachedFps;
  }
  async rawTakeScreenshot(e = "image/png", a = 0.92) {
    return this._rpc("rawTakeScreenshot", [e, a]);
  }
}
function z(p, t) {
  const e = (p & 65535) + (t & 65535);
  return (p >> 16) + (t >> 16) + (e >> 16) << 16 | e & 65535;
}
function Ne(p, t) {
  return p << t | p >>> 32 - t;
}
function ae(p, t, e, a, l, s) {
  return z(Ne(z(z(t, p), z(a, s)), l), e);
}
function M(p, t, e, a, l, s, i) {
  return ae(t & e | ~t & a, p, t, l, s, i);
}
function F(p, t, e, a, l, s, i) {
  return ae(t & a | e & ~a, p, t, l, s, i);
}
function L(p, t, e, a, l, s, i) {
  return ae(t ^ e ^ a, p, t, l, s, i);
}
function E(p, t, e, a, l, s, i) {
  return ae(e ^ (t | ~a), p, t, l, s, i);
}
function Q(p) {
  const t = p.length, a = (Math.floor((t + 8) / 64) + 1) * 64, l = new Int32Array(16);
  let s = 1732584193, i = -271733879, r = -1732584194, n = 271733878;
  for (let b = 0; b < a; b += 64) {
    if (b + 64 <= t)
      for (let m = 0; m < 16; m++) {
        const h = b + m * 4;
        l[m] = p[h] | p[h + 1] << 8 | p[h + 2] << 16 | p[h + 3] << 24;
      }
    else {
      l.fill(0);
      for (let m = 0; m < 64; m++) {
        const h = b + m;
        if (h < t)
          l[m >> 2] |= p[h] << (m & 3) * 8;
        else if (h === t) {
          l[m >> 2] |= 128 << (m & 3) * 8;
          break;
        }
      }
      if (b + 64 === a) {
        const m = t * 8;
        l[14] = m | 0, l[15] = Math.floor(m / 4294967296) | 0;
      }
    }
    const f = s, _ = i, S = r, y = n;
    s = M(s, i, r, n, l[0], 7, -680876936), n = M(n, s, i, r, l[1], 12, -389564586), r = M(r, n, s, i, l[2], 17, 606105819), i = M(i, r, n, s, l[3], 22, -1044525330), s = M(s, i, r, n, l[4], 7, -176418897), n = M(n, s, i, r, l[5], 12, 1200080426), r = M(r, n, s, i, l[6], 17, -1473231341), i = M(i, r, n, s, l[7], 22, -45705983), s = M(s, i, r, n, l[8], 7, 1770035416), n = M(n, s, i, r, l[9], 12, -1958414417), r = M(r, n, s, i, l[10], 17, -42063), i = M(i, r, n, s, l[11], 22, -1990404162), s = M(s, i, r, n, l[12], 7, 1804603682), n = M(n, s, i, r, l[13], 12, -40341101), r = M(r, n, s, i, l[14], 17, -1502002290), i = M(i, r, n, s, l[15], 22, 1236535329), s = F(s, i, r, n, l[1], 5, -165796510), n = F(n, s, i, r, l[6], 9, -1069501632), r = F(r, n, s, i, l[11], 14, 643717713), i = F(i, r, n, s, l[0], 20, -373897302), s = F(s, i, r, n, l[5], 5, -701558691), n = F(n, s, i, r, l[10], 9, 38016083), r = F(r, n, s, i, l[15], 14, -660478335), i = F(i, r, n, s, l[4], 20, -405537848), s = F(s, i, r, n, l[9], 5, 568446438), n = F(n, s, i, r, l[14], 9, -1019803690), r = F(r, n, s, i, l[3], 14, -187363961), i = F(i, r, n, s, l[8], 20, 1163531501), s = F(s, i, r, n, l[13], 5, -1444681467), n = F(n, s, i, r, l[2], 9, -51403784), r = F(r, n, s, i, l[7], 14, 1735328473), i = F(i, r, n, s, l[12], 20, -1926607734), s = L(s, i, r, n, l[5], 4, -378558), n = L(n, s, i, r, l[8], 11, -2022574463), r = L(r, n, s, i, l[11], 16, 1839030562), i = L(i, r, n, s, l[14], 23, -35309556), s = L(s, i, r, n, l[1], 4, -1530992060), n = L(n, s, i, r, l[4], 11, 1272893353), r = L(r, n, s, i, l[7], 16, -155497632), i = L(i, r, n, s, l[10], 23, -1094730640), s = L(s, i, r, n, l[13], 4, 681279174), n = L(n, s, i, r, l[0], 11, -358537222), r = L(r, n, s, i, l[3], 16, -722521979), i = L(i, r, n, s, l[6], 23, 76029189), s = L(s, i, r, n, l[9], 4, -640364487), n = L(n, s, i, r, l[12], 11, -421815835), r = L(r, n, s, i, l[15], 16, 530742520), i = L(i, r, n, s, l[2], 23, -995338651), s = E(s, i, r, n, l[0], 6, -198630844), n = E(n, s, i, r, l[7], 10, 1126891415), r = E(r, n, s, i, l[14], 15, -1416354905), i = E(i, r, n, s, l[5], 21, -57434055), s = E(s, i, r, n, l[12], 6, 1700485571), n = E(n, s, i, r, l[3], 10, -1894986606), r = E(r, n, s, i, l[10], 15, -1051523), i = E(i, r, n, s, l[1], 21, -2054922799), s = E(s, i, r, n, l[8], 6, 1873313359), n = E(n, s, i, r, l[15], 10, -30611744), r = E(r, n, s, i, l[6], 15, -1560198380), i = E(i, r, n, s, l[13], 21, 1309151649), s = E(s, i, r, n, l[4], 6, -145523070), n = E(n, s, i, r, l[11], 10, -1120210379), r = E(r, n, s, i, l[2], 15, 718787259), i = E(i, r, n, s, l[9], 21, -343485551), s = z(s, f), i = z(i, _), r = z(r, S), n = z(n, y);
  }
  const o = "0123456789abcdef";
  let u = "";
  const d = [s, i, r, n];
  for (let b = 0; b < 4; b++)
    for (let f = 0; f < 4; f++) {
      const _ = d[b] >>> f * 8 & 255;
      u += o.charAt(_ >>> 4 & 15) + o.charAt(_ & 15);
    }
  return u;
}
class Ie {
  constructor(t, e) {
    c(this, "_user", null);
    c(this, "_achievements", []);
    c(this, "_gameHash", null);
    c(this, "_gameId", null);
    c(this, "_gameTitle", null);
    c(this, "_hardcore", !0);
    c(this, "_unlockedIds", /* @__PURE__ */ new Set());
    c(this, "_defaultApi", "/ra-api/dorequest.php");
    this._getAdapter = t, this._emit = e;
  }
  get user() {
    return this._user;
  }
  get isLoggedIn() {
    return !!this._user && !!this._user.token;
  }
  get achievements() {
    return [...this._achievements];
  }
  get gameHash() {
    return this._gameHash;
  }
  get gameId() {
    return this._gameId;
  }
  get gameTitle() {
    return this._gameTitle;
  }
  get hardcore() {
    return this._hardcore;
  }
  setHardcore(t) {
    this._hardcore = t;
  }
  computeGameHash(t) {
    return t.length > 16 && t[0] === 78 && t[1] === 69 && t[2] === 83 && t[3] === 26 ? Q(t.subarray(16)) : t.length > 512 && t.length % 1024 === 512 || t.length > 512 && t.length % 16384 === 512 ? Q(t.subarray(512)) : Q(t);
  }
  async login(t, e, a = this._defaultApi) {
    try {
      const l = `${a}?r=login&u=${encodeURIComponent(t)}&p=${encodeURIComponent(e)}`, i = await (await fetch(l)).json();
      if (i && i.Success)
        return this._user = {
          username: i.User || t,
          token: i.Token || e,
          score: Number(i.Score || 0),
          softcoreScore: Number(i.SoftcoreScore || 0)
        }, this._emit("achievementLogin", { user: this._user }), this._gameHash && this.loadAchievements(
          this._gameHash,
          this._gameTitle || void 0,
          a
        ).catch(() => {
        }), { success: !0, user: this._user };
      try {
        const r = `${a}?r=patch&g=228&u=${encodeURIComponent(t)}&t=${encodeURIComponent(e)}`, o = await (await fetch(r)).json();
        if (o && o.Success)
          return this._user = {
            username: t,
            token: e,
            score: 0,
            softcoreScore: 0
          }, this._emit("achievementLogin", { user: this._user }), this._gameHash && this.loadAchievements(
            this._gameHash,
            this._gameTitle || void 0,
            a
          ).catch(() => {
          }), { success: !0, user: this._user };
      } catch {
      }
      return {
        success: !1,
        error: (i == null ? void 0 : i.Error) || (i == null ? void 0 : i.Code) || "Invalid credentials. Please verify your username and password or Web API Key."
      };
    } catch {
      return this._user = {
        username: t,
        token: e,
        score: 0,
        softcoreScore: 0
      }, this._emit("achievementLogin", { user: this._user }), { success: !0, user: this._user };
    }
  }
  logout() {
    this._user = null, this._achievements = [], this._gameHash = null, this._gameId = null, this._gameTitle = null, this._unlockedIds.clear(), this._emit("achievementsLoaded", {
      gameId: null,
      gameTitle: null,
      achievements: []
    });
  }
  async loadAchievements(t, e = "Unknown", a = this._defaultApi) {
    if (this._gameHash = t, this._gameTitle = e, this._achievements = [], this._unlockedIds.clear(), !this.isLoggedIn || !this._user)
      return this._achievements;
    try {
      const l = `${a}?r=gameid&m=${encodeURIComponent(t)}`, i = await (await fetch(l)).json();
      if (i && i.Success && i.GameID) {
        this._gameId = Number(i.GameID);
        const r = `${a}?r=patch&g=${this._gameId}&u=${encodeURIComponent(this._user.username)}&t=${encodeURIComponent(this._user.token || "")}`, o = await (await fetch(r)).json();
        if (o && o.Success && o.PatchData) {
          const u = o.PatchData;
          this._gameTitle = u.Title || e;
          const d = u.Achievements || [];
          this._achievements = d.map((b) => ({
            id: Number(b.ID),
            title: b.Title || "Achievement",
            description: b.Description || "",
            points: Number(b.Points || 0),
            badgeName: b.BadgeName,
            badgeUrl: b.BadgeName ? `https://media.retroachievements.org/Badge/${b.BadgeName}.png` : void 0,
            unlocked: !!b.DateEarned,
            unlockedHardcore: !!b.DateEarnedHardcore
          }));
          for (const b of this._achievements)
            b.unlocked && this._unlockedIds.add(b.id);
        }
      }
    } catch (l) {
      console.warn(
        "[AchievementManager] Error fetching achievements from RetroAchievements API:",
        l
      );
    }
    return this._emit("achievementsLoaded", {
      gameId: this._gameId,
      gameTitle: this._gameTitle,
      achievements: this._achievements
    }), this._achievements;
  }
  setAchievements(t, e, a) {
    e && (this._gameHash = e), a && (this._gameTitle = a), this._achievements = [...t], this._unlockedIds.clear();
    for (const l of t)
      l.unlocked && this._unlockedIds.add(l.id);
  }
  async unlock(t, e = this._defaultApi) {
    if (this._unlockedIds.has(t)) return !1;
    this._unlockedIds.add(t);
    const a = this._achievements.find((l) => l.id === t);
    if (a) {
      if (a.unlocked = !0, this._hardcore && (a.unlockedHardcore = !0), this.isLoggedIn && this._user && this._gameHash)
        try {
          const l = `${e}?r=awardachievement&u=${encodeURIComponent(this._user.username)}&t=${encodeURIComponent(this._user.token || "")}&a=${t}&h=${this._hardcore ? 1 : 0}&m=${encodeURIComponent(this._gameHash)}`;
          fetch(l).catch(() => {
          });
        } catch {
        }
      return this._emit("achievementUnlocked", {
        achievement: a,
        hardcore: this._hardcore
      }), !0;
    }
    return !1;
  }
  updateProgress(t, e, a) {
    const l = this._achievements.find((s) => s.id === t);
    l && (l.progress = { current: e, max: a }, this._emit("achievementProgress", { achievement: l, current: e, max: a }));
  }
  evaluate() {
    const t = this._getAdapter();
    !t || t.rawGetMemorySize() <= 0;
  }
}
const we = [
  { band: "subBass", type: "lowshelf", freq: 60 },
  { band: "bass", type: "peaking", freq: 230, q: 1 },
  { band: "mid", type: "peaking", freq: 910, q: 1 },
  { band: "presence", type: "peaking", freq: 3600, q: 1 },
  { band: "treble", type: "highshelf", freq: 14e3 }
], fe = "__retrokitAudioHookInstalled", se = "__retrokitMasterGains", q = "__retrokitMasterVolume", Z = "__retrokitActiveEq";
function _e(p, t, e) {
  const a = {};
  let l = null, s = t;
  if (typeof p.createBiquadFilter == "function") {
    for (const i of we) {
      const r = p.createBiquadFilter();
      r.type = i.type, r.frequency.value = i.freq, i.q !== void 0 && (r.Q.value = i.q), r.gain.value = e[i.band] ?? 0, a[i.band] = r, l ? l.connect(r) : s = r, l = r;
    }
    l && l.connect(t);
  }
  return { input: s, filters: a };
}
class Ue {
  constructor(t, e) {
    c(this, "_masterGain");
    c(this, "_volume", 1);
    c(this, "_isMuted", !1);
    c(this, "_eq", {
      subBass: 0,
      bass: 0,
      mid: 0,
      presence: 0,
      treble: 0
    });
    this._ctx = t, this._getAdapter = e;
    const a = globalThis;
    if (a[Z] || (a[Z] = { ...this._eq }), this._installGlobalAudioHook(), this._ctx && typeof this._ctx.createGain == "function") {
      this._masterGain = this._ctx.createGain(), this._masterGain.gain.value = this._volume;
      const l = _e(this._ctx, this._masterGain, this._eq);
      this._ctx.destination && (this._masterGain._isRetroKitMasterGain = !0, this._masterGain.connect(this._ctx.destination)), this._registerContextGain(
        this._ctx,
        l.input,
        this._masterGain,
        l.filters
      );
    } else
      this._masterGain = {
        gain: {
          value: this._volume,
          setValueAtTime: () => {
          }
        },
        connect: () => {
        }
      };
  }
  _getGainRegistry() {
    const t = globalThis;
    return t[se] || (t[se] = /* @__PURE__ */ new Map()), t[se];
  }
  _registerContextGain(t, e, a, l) {
    this._getGainRegistry().set(t, { ctx: t, input: e, gain: a, filters: l });
  }
  _installGlobalAudioHook() {
    if (typeof AudioNode > "u" || typeof AudioDestinationNode > "u")
      return;
    const t = globalThis;
    if (t[fe]) return;
    t[fe] = !0, typeof t[q] != "number" && (t[q] = 1);
    const e = AudioNode.prototype.connect, a = this._getGainRegistry();
    AudioNode.prototype.connect = function(l, s, i) {
      if (!this._isRetroKitMasterGain && l instanceof AudioDestinationNode && l.context && typeof l.context.createGain == "function") {
        const r = l.context;
        let n = a.get(r);
        if (!n) {
          const o = r.createGain();
          o._isRetroKitMasterGain = !0;
          const u = typeof t[q] == "number" ? t[q] : 1;
          o.gain.value = u;
          const d = t[Z] || {
            subBass: 0,
            bass: 0,
            mid: 0,
            presence: 0,
            treble: 0
          }, b = _e(r, o, d);
          e.call(o, l), n = {
            ctx: r,
            input: b.input,
            gain: o,
            filters: b.filters
          }, a.set(r, n);
        }
        return s !== void 0 && i !== void 0 ? e.call(this, n.input, s, i) : s !== void 0 ? e.call(this, n.input, s) : e.call(this, n.input);
      }
      return s !== void 0 && i !== void 0 ? e.call(this, l, s, i) : s !== void 0 ? e.call(this, l, s) : e.call(this, l);
    };
  }
  _applyEffectiveVolume() {
    const t = this._isMuted ? 0 : this._volume;
    globalThis[q] = t;
    try {
      this._masterGain.gain.setValueAtTime(t, this._ctx.currentTime);
    } catch {
      this._masterGain.gain.value = t;
    }
    const e = this._getGainRegistry();
    for (const [l, s] of e.entries()) {
      if (l.state === "closed") {
        e.delete(l);
        continue;
      }
      try {
        s.gain.gain.setValueAtTime(t, l.currentTime);
      } catch {
        s.gain.gain.value = t;
      }
    }
    const a = this._getAdapter();
    a && a.rawSetVolume(t);
  }
  getVolume() {
    return this._volume;
  }
  setVolume(t) {
    this._volume = Math.max(0, Math.min(1, t)), this._applyEffectiveVolume();
  }
  setMute(t) {
    this._isMuted = t, this._applyEffectiveVolume();
  }
  isMuted() {
    return this._isMuted;
  }
  setEqBand(t, e) {
    var s;
    const a = Math.max(-12, Math.min(12, e));
    this._eq[t] = a, globalThis[Z] = { ...this._eq };
    const l = this._getGainRegistry();
    for (const [i, r] of l.entries()) {
      if (i.state === "closed") {
        l.delete(i);
        continue;
      }
      const n = (s = r.filters) == null ? void 0 : s[t];
      if (n)
        try {
          n.gain.setValueAtTime(a, i.currentTime);
        } catch {
          n.gain.value = a;
        }
    }
  }
  getEqBands() {
    return { ...this._eq };
  }
  resetEq() {
    for (const t of we)
      this.setEqBand(t.band, 0);
  }
  async unlockAudio() {
    this._ctx.state === "suspended" && await this._ctx.resume();
  }
  getAudioContext() {
    return this._ctx;
  }
  destroy() {
    try {
      this._masterGain.disconnect();
    } catch {
    }
  }
}
class ze {
  constructor() {
    c(this, "_biosMap", /* @__PURE__ */ new Map());
  }
  register(t, e) {
    const a = t.replace(/^.*[\\/]/, ""), l = e instanceof Uint8Array ? e : new Uint8Array(e);
    this._biosMap.set(a, l);
  }
  unregister(t) {
    const e = t.replace(/^.*[\\/]/, "");
    return this._biosMap.delete(e);
  }
  has(t) {
    const e = t.replace(/^.*[\\/]/, "");
    return this._biosMap.has(e);
  }
  get(t) {
    const e = t.replace(/^.*[\\/]/, "");
    return this._biosMap.get(e);
  }
  list() {
    return Array.from(this._biosMap.keys());
  }
  clear() {
    this._biosMap.clear();
  }
  async injectIntoAdapter(t) {
    if (t)
      for (const [e, a] of this._biosMap.entries())
        try {
          await t.rawSetBios(e, a);
        } catch (l) {
          console.warn(
            `[BiosManager] Failed to inject BIOS "${e}" into adapter:`,
            l
          );
        }
  }
}
class Ke {
  constructor(t) {
    c(this, "_cheats", /* @__PURE__ */ new Map());
    c(this, "_counter", 0);
    this._getAdapter = t;
  }
  getCheats() {
    return Array.from(this._cheats.values());
  }
  addCheat(t) {
    const e = `cheat_${++this._counter}`, a = { ...t, id: e };
    return this._cheats.set(e, a), this._syncToCore(), e;
  }
  removeCheat(t) {
    const e = this._cheats.delete(t);
    return e && this._syncToCore(), e;
  }
  toggleCheat(t, e) {
    const a = this._cheats.get(t);
    a && (a.enabled = e, this._syncToCore());
  }
  clearAllCheats() {
    this._cheats.clear();
    const t = this._getAdapter();
    t && t.capabilities.cheats && t.rawResetCheats();
  }
  loadCheatFile(t, e = "cht") {
    var r, n, o;
    if (e === "json") {
      try {
        const u = JSON.parse(t);
        for (const d of u)
          this.addCheat({
            name: d.name,
            code: d.code,
            enabled: !!d.enabled,
            type: d.type
          });
      } catch (u) {
        console.error("[CheatManager] Failed to parse JSON cheats:", u);
      }
      return;
    }
    const a = t.split(`
`);
    let l = "", s = "", i = !1;
    for (const u of a) {
      const d = u.trim();
      d && (d.includes("_desc =") ? l = ((r = d.split("=")[1]) == null ? void 0 : r.replace(/"/g, "").trim()) || "" : d.includes("_code =") ? s = ((n = d.split("=")[1]) == null ? void 0 : n.replace(/"/g, "").trim()) || "" : d.includes("_enable =") && (i = ((o = d.split("=")[1]) == null ? void 0 : o.trim()) === "true", s && (this.addCheat({
        name: l || s,
        code: s,
        enabled: i
      }), l = "", s = "", i = !1)));
    }
  }
  exportCheatFile() {
    let t = `cheats = ${this._cheats.size}

`, e = 0;
    for (const a of this._cheats.values())
      t += `cheat${e}_desc = "${a.name}"
`, t += `cheat${e}_code = "${a.code}"
`, t += `cheat${e}_enable = ${a.enabled}

`, e++;
    return t;
  }
  _syncToCore() {
    const t = this._getAdapter();
    if (!t || !t.capabilities.cheats) return;
    t.rawResetCheats();
    let e = 0;
    for (const a of this._cheats.values())
      t.rawSetCheat(e, a.enabled, a.code), e++;
  }
}
class je {
  constructor(t) {
    c(this, "_optionOverrides", /* @__PURE__ */ new Map());
    c(this, "_listeners", /* @__PURE__ */ new Set());
    this._getAdapter = t;
  }
  getOptions() {
    const t = this._getAdapter();
    return !t || !t.capabilities.coreOptions ? [] : t.rawGetOptions().map((a) => {
      const l = this._optionOverrides.get(a.id);
      return {
        ...a,
        currentValue: l !== void 0 ? l : a.currentValue
      };
    });
  }
  getOption(t) {
    if (this._optionOverrides.has(t))
      return this._optionOverrides.get(t);
    const a = this.getOptions().find((l) => l.id === t);
    return a ? a.currentValue : void 0;
  }
  setOption(t, e) {
    this._optionOverrides.set(t, e);
    const a = this._getAdapter();
    a && a.capabilities.coreOptions && a.rawSetOption(t, e);
    for (const l of this._listeners)
      l(t, e);
  }
  resetOption(t) {
    const a = this.getOptions().find((l) => l.id === t);
    a && this.setOption(t, a.defaultValue);
  }
  resetAll() {
    const t = this.getOptions();
    for (const e of t)
      this.setOption(e.id, e.defaultValue);
    this._optionOverrides.clear();
  }
  onOptionChanged(t) {
    return this._listeners.add(t), () => this._listeners.delete(t);
  }
  getOverrides() {
    return this._optionOverrides;
  }
}
class $e {
  constructor(t) {
    c(this, "_currentDisc", 0);
    c(this, "_discs", []);
    c(this, "_listeners", /* @__PURE__ */ new Set());
    this._getAdapter = t;
  }
  setDiscs(t) {
    this._discs = t.map((e, a) => ({
      index: a,
      name: `Disc ${a + 1}`,
      path: e,
      isCurrent: a === 0
    })), this._currentDisc = 0;
  }
  getDiscCount() {
    const t = this._getAdapter();
    return t && t.capabilities.multiDisc ? Math.max(t.rawGetDiscCount(), this._discs.length) : 1;
  }
  getCurrentDiscIndex() {
    return this._currentDisc;
  }
  getDiscList() {
    return [...this._discs];
  }
  async changeDisc(t) {
    const e = this._getAdapter();
    if (!e || !e.capabilities.multiDisc || t < 0 || t >= this.getDiscCount()) return !1;
    const a = await e.rawChangeDisc(t);
    if (a) {
      this._currentDisc = t;
      for (const s of this._discs)
        s.isCurrent = s.index === t;
      const l = this._discs[t] || {
        index: t,
        name: `Disc ${t + 1}`,
        path: "",
        isCurrent: !0
      };
      for (const s of this._listeners)
        s(l);
    }
    return a;
  }
  async nextDisc() {
    const t = (this._currentDisc + 1) % this.getDiscCount();
    return this.changeDisc(t);
  }
  async previousDisc() {
    const t = (this._currentDisc - 1 + this.getDiscCount()) % this.getDiscCount();
    return this.changeDisc(t);
  }
  async ejectDisc() {
    const t = this._getAdapter();
    t && t.capabilities.multiDisc && await t.rawChangeDisc(-1);
  }
  async insertDisc(t) {
    await this.changeDisc(t);
  }
  onDiscChanged(t) {
    return this._listeners.add(t), () => this._listeners.delete(t);
  }
}
const He = {
  ACTION_DOWN: 0,
  // B (Nintendo) / Cross (Sony)
  ACTION_RIGHT: 8,
  // A (Nintendo) / Circle (Sony)
  ACTION_LEFT: 1,
  // Y (Nintendo) / Square (Sony)
  ACTION_UP: 9,
  // X (Nintendo) / Triangle (Sony)
  SELECT: 2,
  START: 3,
  DPAD_UP: 4,
  DPAD_DOWN: 5,
  DPAD_LEFT: 6,
  DPAD_RIGHT: 7,
  L1: 10,
  R1: 11,
  L2: 12,
  R2: 13,
  L3: 14,
  R3: 15,
  HOME: 16,
  HOTKEY_FAST_FORWARD: 20,
  HOTKEY_REWIND: 21,
  HOTKEY_SAVE: 22,
  HOTKEY_LOAD: 23
}, qe = {
  L_STICK_X: 0,
  L_STICK_Y: 1,
  R_STICK_X: 2,
  R_STICK_Y: 3
};
class Ye {
  constructor(t, e) {
    c(this, "_assignedGamepadIndex", null);
    c(this, "_keyBindings", /* @__PURE__ */ new Map());
    c(this, "_keyAxisBindings", /* @__PURE__ */ new Map());
    c(this, "_activeKeyAxisDirections", /* @__PURE__ */ new Map());
    c(this, "_gamepadBindings", /* @__PURE__ */ new Map());
    c(this, "_gamepadAxisButtonBindings", /* @__PURE__ */ new Map());
    c(this, "_gamepadAxisToButtonBindings", /* @__PURE__ */ new Map());
    c(this, "_heldKeysByAction", /* @__PURE__ */ new Map());
    c(this, "_heldGamepadSourcesByAction", /* @__PURE__ */ new Map());
    c(this, "_gamepadAxisToAxisBindings", /* @__PURE__ */ new Map());
    c(this, "_gamepadAxisToAxisStates", /* @__PURE__ */ new Map());
    c(this, "_activeGamepadAxisButtonDirections", /* @__PURE__ */ new Map());
    c(this, "_buttonStates", /* @__PURE__ */ new Map());
    c(this, "_axisStates", /* @__PURE__ */ new Map());
    c(this, "_turboIntervals", /* @__PURE__ */ new Map());
    c(this, "_defaultAnalogPassthrough", !0);
    this.playerIndex = t, this._getAdapter = e, this.resetBindings();
  }
  get assignedGamepadIndex() {
    return this._assignedGamepadIndex;
  }
  assignGamepad(t) {
    this._assignedGamepadIndex = t;
  }
  /**
   * Sends button press or release state.
   */
  sendButton(t, e) {
    this._buttonStates.set(t, e);
    const a = this._getAdapter();
    if (!a) return;
    const l = He[t];
    l !== void 0 && a.rawSendButton(this.playerIndex, l, e);
  }
  /**
   * Sends analog axis value (-1.0 to 1.0) for dual analog sticks.
   */
  sendAxis(t, e) {
    const a = Math.max(-1, Math.min(1, e));
    if (this._axisStates.get(t) === a) return;
    this._axisStates.set(t, a);
    const l = this._getAdapter();
    if (!l) return;
    const s = qe[t];
    s !== void 0 && l.rawSendAxis(this.playerIndex, s, a);
  }
  /**
   * Convenience helper to set both X and Y axes of an analog stick simultaneously
   * (e.g. from virtual on-screen joysticks, touch controls, or mouse drag).
   * @param stick 'LEFT' for Left Analog Stick, 'RIGHT' for Right Analog Stick
   * @param x Horizontal tilt from -1.0 (left) to 1.0 (right)
   * @param y Vertical tilt from -1.0 (up) to 1.0 (down)
   */
  sendAnalogStick(t, e, a) {
    t === "LEFT" ? (this.sendAxis("L_STICK_X", e), this.sendAxis("L_STICK_Y", a)) : (this.sendAxis("R_STICK_X", e), this.sendAxis("R_STICK_Y", a));
  }
  /**
   * Gets current button press state.
   */
  isButtonPressed(t) {
    return !!this._buttonStates.get(t);
  }
  /**
   * Gets current axis value (-1.0 to 1.0).
   */
  getAxisValue(t) {
    return this._axisStates.get(t) || 0;
  }
  setKeyBinding(t, e) {
    this._keyBindings.set(e, t);
  }
  setKeyAxisBinding(t, e, a) {
    this._keyAxisBindings.set(a, { axis: t, direction: e });
  }
  setGamepadBinding(t, e) {
    this._gamepadBindings.set(e, t);
  }
  setGamepadAxisButtonBinding(t, e, a) {
    this._gamepadAxisButtonBindings.set(a, { axis: t, direction: e });
  }
  setGamepadAxisToButtonBinding(t, e, a) {
    const l = `${t}:${e}:${a}`;
    this._gamepadAxisToButtonBindings.set(l, { gpAxisIndex: t, gpDir: e, action: a });
  }
  setGamepadAxisToAxisBinding(t, e, a, l) {
    const s = `${t}:${e}:${a}:${l}`;
    this._gamepadAxisToAxisBindings.set(s, {
      gpAxisIndex: t,
      gpDir: e,
      axis: a,
      direction: l
    });
  }
  clearBindings() {
    this._defaultAnalogPassthrough = !1, this._keyBindings.clear(), this._keyAxisBindings.clear(), this._activeKeyAxisDirections.clear(), this._gamepadBindings.clear(), this._gamepadAxisButtonBindings.clear(), this._gamepadAxisToButtonBindings.clear(), this._heldKeysByAction.clear(), this._heldGamepadSourcesByAction.clear(), this._gamepadAxisToAxisBindings.clear(), this._gamepadAxisToAxisStates.clear(), this._activeGamepadAxisButtonDirections.clear();
  }
  resetBindings() {
    this.clearBindings(), this._defaultAnalogPassthrough = !0, this.playerIndex === 0 && (this._keyBindings.set("ArrowUp", "DPAD_UP"), this._keyBindings.set("ArrowDown", "DPAD_DOWN"), this._keyBindings.set("ArrowLeft", "DPAD_LEFT"), this._keyBindings.set("ArrowRight", "DPAD_RIGHT"), this._keyBindings.set("KeyZ", "ACTION_DOWN"), this._keyBindings.set("KeyX", "ACTION_RIGHT"), this._keyBindings.set("KeyA", "ACTION_LEFT"), this._keyBindings.set("KeyS", "ACTION_UP"), this._keyBindings.set("Enter", "START"), this._keyBindings.set("ShiftRight", "SELECT"), this._keyBindings.set("KeyQ", "L1"), this._keyBindings.set("KeyW", "R1"), this._keyBindings.set("KeyE", "L2"), this._keyBindings.set("KeyR", "R2")), this._gamepadBindings.set(0, "ACTION_DOWN"), this._gamepadBindings.set(1, "ACTION_RIGHT"), this._gamepadBindings.set(2, "ACTION_LEFT"), this._gamepadBindings.set(3, "ACTION_UP"), this._gamepadBindings.set(4, "L1"), this._gamepadBindings.set(5, "R1"), this._gamepadBindings.set(6, "L2"), this._gamepadBindings.set(7, "R2"), this._gamepadBindings.set(8, "SELECT"), this._gamepadBindings.set(9, "START"), this._gamepadBindings.set(10, "L3"), this._gamepadBindings.set(11, "R3"), this._gamepadBindings.set(12, "DPAD_UP"), this._gamepadBindings.set(13, "DPAD_DOWN"), this._gamepadBindings.set(14, "DPAD_LEFT"), this._gamepadBindings.set(15, "DPAD_RIGHT"), this._gamepadBindings.set(16, "HOME");
  }
  setTurbo(t, e, a = 15) {
    const l = this._turboIntervals.get(t);
    if (l && (window.clearInterval(l), this._turboIntervals.delete(t)), e) {
      let s = !1;
      const i = window.setInterval(() => {
        s = !s, this.sendButton(t, s);
      }, 1e3 / a);
      this._turboIntervals.set(t, i);
    } else
      this.sendButton(t, !1);
  }
  destroy() {
    for (const t of this._turboIntervals.values())
      clearInterval(t);
    this._turboIntervals.clear();
  }
  _setSourceHeld(t, e, a, l) {
    let s = t.get(e);
    l ? (s || (s = /* @__PURE__ */ new Set(), t.set(e, s)), s.add(a)) : s && (s.delete(a), s.size === 0 && t.delete(e));
  }
  _syncActionState(t) {
    var a, l;
    const e = (((a = this._heldKeysByAction.get(t)) == null ? void 0 : a.size) ?? 0) > 0 || (((l = this._heldGamepadSourcesByAction.get(t)) == null ? void 0 : l.size) ?? 0) > 0;
    (this._buttonStates.get(t) ?? !1) !== e && this.sendButton(t, e);
  }
  handleKeyEvent(t, e) {
    let a = !1;
    const l = this._keyBindings.get(t);
    l && (this._setSourceHeld(this._heldKeysByAction, l, t, e), this._syncActionState(l), a = !0);
    const s = this._keyAxisBindings.get(t);
    if (s) {
      const i = this._activeKeyAxisDirections.get(s.axis) ?? {
        pos: !1,
        neg: !1
      };
      s.direction === 1 ? i.pos = e : i.neg = e, this._activeKeyAxisDirections.set(s.axis, i);
      const r = (i.pos ? 1 : 0) - (i.neg ? 1 : 0);
      this.sendAxis(s.axis, r), a = !0;
    }
    return a;
  }
  handleGamepadState(t) {
    const e = new Set(
      this._heldGamepadSourcesByAction.keys()
    );
    for (let s = 0; s < t.buttons.length; s++) {
      const i = t.buttons[s], r = i.pressed || i.value > 0.5, n = this._gamepadBindings.get(s);
      n && (this._setSourceHeld(
        this._heldGamepadSourcesByAction,
        n,
        `b:${s}`,
        r
      ), e.add(n));
      const o = this._gamepadAxisButtonBindings.get(s);
      if (o) {
        const u = this._activeGamepadAxisButtonDirections.get(
          o.axis
        ) ?? {
          pos: !1,
          neg: !1
        };
        if ((o.direction === 1 ? u.pos : u.neg) !== r) {
          o.direction === 1 ? u.pos = r : u.neg = r, this._activeGamepadAxisButtonDirections.set(o.axis, u);
          const b = (u.pos ? 1 : 0) - (u.neg ? 1 : 0);
          this.sendAxis(o.axis, b);
        }
      }
    }
    for (const [s, i] of this._gamepadAxisToButtonBindings.entries()) {
      const r = t.axes[i.gpAxisIndex] ?? 0, n = i.gpDir === 1 ? r > 0.5 : r < -0.5;
      this._setSourceHeld(
        this._heldGamepadSourcesByAction,
        i.action,
        `a:${s}`,
        n
      ), e.add(i.action);
    }
    for (const s of e)
      this._syncActionState(s);
    const a = /* @__PURE__ */ new Map();
    for (const [s, i] of this._gamepadAxisToAxisBindings.entries()) {
      const r = t.axes[i.gpAxisIndex] ?? 0, n = i.gpDir === 1 ? r > 0.15 : r < -0.15, o = this._gamepadAxisToAxisStates.get(s) ?? !1;
      if (n || o) {
        this._gamepadAxisToAxisStates.set(s, n);
        const d = (n ? Math.min(1, Math.abs(r)) : 0) * i.direction;
        a.set(
          i.axis,
          (a.get(i.axis) ?? 0) + d
        );
      }
    }
    for (const [s, i] of a.entries())
      this.sendAxis(s, Math.max(-1, Math.min(1, i)));
    const l = (s) => {
      const i = this._activeKeyAxisDirections.get(s), r = this._activeGamepadAxisButtonDirections.get(s);
      return !!(i != null && i.pos || i != null && i.neg || r != null && r.pos || r != null && r.neg);
    };
    if (this._defaultAnalogPassthrough) {
      if (t.axes.length >= 2) {
        const s = Math.abs(t.axes[0]) > 0.15 ? t.axes[0] : 0, i = Math.abs(t.axes[1]) > 0.15 ? t.axes[1] : 0;
        (s !== 0 || !l("L_STICK_X")) && this.sendAxis("L_STICK_X", s), (i !== 0 || !l("L_STICK_Y")) && this.sendAxis("L_STICK_Y", i);
      }
      if (t.axes.length >= 4) {
        const s = Math.abs(t.axes[2]) > 0.15 ? t.axes[2] : 0, i = Math.abs(t.axes[3]) > 0.15 ? t.axes[3] : 0;
        (s !== 0 || !l("R_STICK_X")) && this.sendAxis("R_STICK_X", s), (i !== 0 || !l("R_STICK_Y")) && this.sendAxis("R_STICK_Y", i);
      }
    }
  }
}
const Xe = /* @__PURE__ */ new Set([
  "dos",
  "amiga",
  "c64",
  "pc88",
  "x1",
  "thomson",
  "mac",
  "palmos",
  "ti83",
  "bk",
  "galaksija",
  "p2000",
  "scummvm",
  "flash",
  "love",
  "chailove",
  "craft",
  "doom",
  "quake",
  "quake2",
  "ecwolf"
]);
class Je {
  constructor(t, e = 4) {
    c(this, "_players", []);
    c(this, "_hotkeys", /* @__PURE__ */ new Map());
    c(this, "_hotkeyHandlers", /* @__PURE__ */ new Map());
    c(this, "_pollRaf", null);
    c(this, "_onKeyDownRef");
    c(this, "_onKeyUpRef");
    c(this, "_onGamepadConnectedRef");
    this._getAdapter = t, this._maxPlayers = e;
    for (let a = 0; a < this._maxPlayers; a++)
      this._players.push(new Ye(a, this._getAdapter));
    this._onKeyDownRef = this._handleKeyDown.bind(this), this._onKeyUpRef = this._handleKeyUp.bind(this), this._onGamepadConnectedRef = () => this.autoAssignGamepads(), typeof window < "u" && (window.addEventListener("keydown", this._onKeyDownRef, !0), window.addEventListener("keyup", this._onKeyUpRef, !0), window.addEventListener("gamepadconnected", this._onGamepadConnectedRef), window.addEventListener(
      "gamepaddisconnected",
      this._onGamepadConnectedRef
    ), this.autoAssignGamepads());
  }
  player(t) {
    if (t < 0 || t >= this._players.length)
      throw new Error(
        `[InputManager] Invalid player index: ${t} (max: ${this._players.length})`
      );
    return this._players[t];
  }
  sendButton(t, e, a) {
    this.player(t).sendButton(e, a);
  }
  sendAxis(t, e, a) {
    this.player(t).sendAxis(e, a);
  }
  sendAnalogStick(t, e, a, l) {
    this.player(t).sendAnalogStick(e, a, l);
  }
  getMaxPlayers() {
    const t = this._getAdapter();
    return (t == null ? void 0 : t.capabilities.maxPlayers) || this._maxPlayers;
  }
  autoAssignGamepads() {
    if (typeof navigator > "u" || !navigator.getGamepads) return;
    const t = Array.from(navigator.getGamepads()).filter(
      (e) => e !== null
    );
    for (let e = 0; e < this._players.length; e++)
      this._players[e].assignGamepad(
        e < t.length ? t[e].index : null
      );
    t.length > 0 ? this._startGamepadLoop() : this._pollRaf !== null && (cancelAnimationFrame(this._pollRaf), this._pollRaf = null);
  }
  setHotkeyBinding(t, e) {
    this._hotkeys.set(String(e), t);
  }
  registerHotkeyHandler(t, e) {
    this._hotkeyHandlers.set(t, e);
  }
  getConnectedControllers() {
    return typeof navigator > "u" || !navigator.getGamepads ? [] : Array.from(navigator.getGamepads()).filter((t) => t !== null).map((t) => {
      const e = this._players.find(
        (a) => a.assignedGamepadIndex === t.index
      );
      return {
        index: t.index,
        id: t.id,
        connected: t.connected,
        mapping: t.mapping,
        assignedPlayer: e ? e.playerIndex : null
      };
    });
  }
  destroy() {
    this._pollRaf && (cancelAnimationFrame(this._pollRaf), this._pollRaf = null);
    for (const t of this._players)
      t.destroy();
    typeof window < "u" && (window.removeEventListener("keydown", this._onKeyDownRef, !0), window.removeEventListener("keyup", this._onKeyUpRef, !0), window.removeEventListener(
      "gamepadconnected",
      this._onGamepadConnectedRef
    ), window.removeEventListener(
      "gamepaddisconnected",
      this._onGamepadConnectedRef
    ));
  }
  _shouldIgnoreKeyEvent(t) {
    if (t._isRetroKitSynthetic) return !0;
    const e = t.target;
    return !!(e && (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.tagName === "SELECT" || e.isContentEditable) || typeof window < "u" && window.__JE_INPUT_MODAL_OPEN__);
  }
  _handleKeyDown(t) {
    if (this._shouldIgnoreKeyEvent(t)) return;
    const e = this._hotkeys.get(t.code) || this._hotkeys.get(t.key);
    if (e) {
      const a = this._hotkeyHandlers.get(e);
      if (a) {
        t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation(), a();
        return;
      }
    }
    if (!this._isKeyboardPassthroughSystem() && this._players[0].handleKeyEvent(t.code, !0)) {
      t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation();
      return;
    }
    this._shouldBlockUnmappedKey(t) && (t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation());
  }
  _handleKeyUp(t) {
    if (!this._shouldIgnoreKeyEvent(t)) {
      if (!this._isKeyboardPassthroughSystem() && this._players[0].handleKeyEvent(t.code, !1)) {
        t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation();
        return;
      }
      this._shouldBlockUnmappedKey(t) && (t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation());
    }
  }
  _isKeyboardPassthroughSystem() {
    var e;
    const t = this._getAdapter();
    return !!t && Xe.has((e = t.system) == null ? void 0 : e.toLowerCase());
  }
  _shouldBlockUnmappedKey(t) {
    return !(this._isKeyboardPassthroughSystem() || t.ctrlKey || t.metaKey || t.altKey || /^F([5-9]|1[0-2])$/.test(t.code) || t.code === "Escape");
  }
  _startGamepadLoop() {
    if (this._pollRaf !== null) return;
    const t = () => {
      let e = !1;
      if (typeof navigator < "u" && navigator.getGamepads) {
        const a = navigator.getGamepads();
        for (const l of this._players)
          if (l.assignedGamepadIndex !== null) {
            e = !0;
            const s = a[l.assignedGamepadIndex];
            s && s.connected && l.handleGamepadState(s);
          }
      }
      e ? this._pollRaf = requestAnimationFrame(t) : this._pollRaf = null;
    };
    this._pollRaf = requestAnimationFrame(t);
  }
}
class Qe {
  constructor() {
    c(this, "_connected", !1);
    c(this, "_isHost", !1);
    c(this, "_playerIndex", 0);
    c(this, "_peers", []);
    c(this, "_socket", null);
  }
  isConnected() {
    return this._connected;
  }
  isHost() {
    return this._isHost;
  }
  getPlayerIndex() {
    return this._playerIndex;
  }
  getConnectedPeers() {
    return [...this._peers];
  }
  async connect(t, e, a = "Player") {
    return this.disconnect(), new Promise((l, s) => {
      try {
        const i = `${t.replace(/^http/, "ws")}?room=${encodeURIComponent(e)}&nick=${encodeURIComponent(a)}`;
        this._socket = new WebSocket(i), this._socket.onopen = () => {
          this._connected = !0, l();
        }, this._socket.onclose = () => {
          this._connected = !1;
        }, this._socket.onerror = (r) => {
          s(r);
        };
      } catch (i) {
        s(i);
      }
    });
  }
  disconnect() {
    this._socket && (this._socket.close(), this._socket = null), this._connected = !1, this._peers = [];
  }
}
class Ze {
  constructor(t) {
    c(this, "_isDirty", !1);
    c(this, "_lastData", null);
    c(this, "_modifiedListeners", /* @__PURE__ */ new Set());
    c(this, "_pollTimer", null);
    this._getAdapter = t, this._startDirtyWatchdog();
  }
  async getSram() {
    const t = this._getAdapter();
    return !t || !t.capabilities.sram ? null : t.rawGetSram();
  }
  async setSram(t, e) {
    const a = this._getAdapter();
    if (!a || !a.capabilities.sram) return !1;
    const l = await a.rawSetSram(t);
    return l && (e != null && e.restart) && await a.restart(), this._isDirty = !1, this._lastData = this._cloneSramSnapshot(t), l;
  }
  async flushSram() {
    const t = this._getAdapter();
    !t || !t.capabilities.sram || (await t.rawFlushSram(), this._isDirty = !1);
  }
  isDirty() {
    return this._isDirty;
  }
  onSramModified(t) {
    return this._modifiedListeners.add(t), () => this._modifiedListeners.delete(t);
  }
  getSaveFilePath() {
    const t = this._getAdapter();
    return (t == null ? void 0 : t.getSramPath()) || "";
  }
  destroy() {
    this._pollTimer && (clearInterval(this._pollTimer), this._pollTimer = null), this._modifiedListeners.clear();
  }
  _startDirtyWatchdog() {
    let t = !1;
    const e = setInterval(async () => {
      if (t) return;
      const a = this._getAdapter();
      if (!(!a || !a.capabilities.sram)) {
        t = !0;
        try {
          const l = await a.rawGetSram();
          if (l && this._hasChanged(this._lastData, l)) {
            this._isDirty = !0, this._lastData = this._cloneSramSnapshot(l);
            for (const s of this._modifiedListeners)
              try {
                s(l);
              } catch (i) {
                console.error(
                  "[SramManager] Error in onSramModified listener:",
                  i
                );
              }
          }
        } finally {
          t = !1;
        }
      }
    }, 2500);
    typeof e == "object" && e !== null && "unref" in e && e.unref(), this._pollTimer = e;
  }
  _cloneSramSnapshot(t) {
    if (t instanceof Uint8Array)
      return t.slice();
    const e = {};
    for (const [a, l] of Object.entries(t))
      e[a] = l.slice();
    return e;
  }
  _bytesEqual(t, e) {
    if (t === e) return !0;
    if (t.byteLength !== e.byteLength) return !1;
    const a = t.byteLength, l = a - a % 4;
    if (t.byteOffset % 4 === 0 && e.byteOffset % 4 === 0 && l > 0) {
      const s = new Uint32Array(t.buffer, t.byteOffset, l >>> 2), i = new Uint32Array(e.buffer, e.byteOffset, l >>> 2);
      for (let r = 0; r < s.length; r++)
        if (s[r] !== i[r]) return !1;
      for (let r = l; r < a; r++)
        if (t[r] !== e[r]) return !1;
      return !0;
    }
    for (let s = 0; s < a; s++)
      if (t[s] !== e[s]) return !1;
    return !0;
  }
  _hasChanged(t, e) {
    if (!t && !e) return !1;
    if (!t || !e) return !0;
    if (t instanceof Uint8Array && e instanceof Uint8Array)
      return !this._bytesEqual(t, e);
    if (!(t instanceof Uint8Array) && !(e instanceof Uint8Array)) {
      const a = Object.keys(t), l = Object.keys(e);
      if (a.length !== l.length) return !0;
      for (const s of a) {
        const i = e[s];
        if (!i || !this._bytesEqual(t[s], i)) return !0;
      }
      return !1;
    }
    return !0;
  }
}
class ea {
  constructor(t, e) {
    c(this, "_stateCache", /* @__PURE__ */ new Map());
    c(this, "_activeGameId", "default");
    this._getAdapter = t, this._getScreenshot = e;
  }
  setGameId(t) {
    this._activeGameId = t, this._stateCache.clear();
  }
  async saveState(t = 0) {
    const e = this._getAdapter();
    if (!e || !e.capabilities.saveStates) return null;
    const a = await e.rawSaveState(t);
    if (!a) return null;
    let l;
    try {
      const i = await this._getScreenshot();
      i && (l = i);
    } catch {
    }
    const s = {
      data: a,
      metadata: {
        slot: t,
        timestamp: Date.now(),
        gameId: this._activeGameId,
        coreId: e.id,
        screenshot: l,
        sizeBytes: a.byteLength
      }
    };
    return this._stateCache.set(t, s), s;
  }
  async loadState(t) {
    const e = this._getAdapter();
    if (!e || !e.capabilities.saveStates) return !1;
    let a = null;
    const l = typeof t == "number" ? t : void 0;
    if (typeof t == "number") {
      const s = this._stateCache.get(t);
      a = s ? s.data : null;
    } else
      a = t;
    return a ? e.rawLoadState(a, l) : !1;
  }
  async getStateBuffer() {
    const t = this._getAdapter();
    return !t || !t.capabilities.saveStates ? null : t.rawSaveState();
  }
  async listStates() {
    return Array.from(this._stateCache.values()).map((t) => t.metadata);
  }
  async hasState(t) {
    return this._stateCache.has(t);
  }
  async deleteState(t) {
    this._stateCache.delete(t);
  }
  async autoSave() {
    return this.saveState(-1);
  }
  async autoLoad() {
    return this.loadState(-1);
  }
}
class aa {
  constructor(t) {
    c(this, "_speedRatio", 1);
    c(this, "_isFastForward", !1);
    c(this, "_isSlowMotion", !1);
    this._getAdapter = t;
  }
  get isFastForward() {
    return this._isFastForward;
  }
  get isSlowMotion() {
    return this._isSlowMotion;
  }
  get speedRatio() {
    return this._speedRatio;
  }
  setFastForward(t, e = 2.5) {
    this._isFastForward = t, t ? (this._isSlowMotion = !1, this.setSpeed(e)) : this.setSpeed(1);
  }
  setSlowMotion(t, e = 0.5) {
    this._isSlowMotion = t, t ? (this._isFastForward = !1, this.setSpeed(e)) : this.setSpeed(1);
  }
  setSpeed(t) {
    this._speedRatio = Math.max(0.1, Math.min(10, t));
    const e = this._getAdapter();
    e && e.capabilities.variableSpeed && e.rawSetSpeed(this._speedRatio);
  }
  stepFrame() {
    const t = this._getAdapter();
    t && (t.resume(), requestAnimationFrame(() => {
      t.pause();
    }));
  }
  isRewindSupported() {
    const t = this._getAdapter();
    return !!(t != null && t.capabilities.rewind);
  }
  startRewind() {
    if (!this.isRewindSupported()) return;
    const t = this._getAdapter();
    t && t.rawSetSpeed(-1);
  }
  stopRewind() {
    this.isRewindSupported() && this.setSpeed(1);
  }
}
class la {
  constructor(t, e) {
    c(this, "_aspectRatio", "auto");
    c(this, "_rotation", 0);
    c(this, "_currentShader", "disabled");
    c(this, "_resizeObserver", null);
    c(this, "_observedParent", null);
    c(this, "_shaderOverlay", null);
    c(this, "_onWindowResizeRef", null);
    this._getAdapter = t, this._getCanvas = e, typeof window < "u" && (this._onWindowResizeRef = () => this.updateLayout(), window.addEventListener("resize", this._onWindowResizeRef));
  }
  get aspectRatio() {
    return this._aspectRatio;
  }
  get rotation() {
    return this._rotation;
  }
  get currentShader() {
    return this._currentShader;
  }
  async setShader(t) {
    this._currentShader = t;
    const e = this._getCanvas();
    if (!e) return;
    const a = (t || "disabled").toLowerCase().replace(/\.glslp$/, ""), l = e.parentElement, s = () => {
      this._shaderOverlay && this._shaderOverlay.parentNode && this._shaderOverlay.parentNode.removeChild(this._shaderOverlay), this._shaderOverlay = null;
    }, i = (r, n = "none") => {
      if (!(!l || typeof document > "u")) {
        if (getComputedStyle(l).position === "static" && (l.style.position = "relative"), !this._shaderOverlay) {
          const o = document.createElement("div");
          o.setAttribute("data-retrokit-shader", "true"), o.style.position = "absolute", o.style.inset = "0", o.style.pointerEvents = "none", o.style.zIndex = "5", l.appendChild(o), this._shaderOverlay = o;
        }
        this._shaderOverlay.style.background = r, this._shaderOverlay.style.boxShadow = n;
      }
    };
    a === "disabled" || a === "none" || a === "" ? (s(), e.style.filter = "none", e.style.imageRendering = "auto") : a === "scanlines" || a.startsWith("crt-") ? (e.style.filter = a === "crt-geom" ? "contrast(1.14) saturate(1.16) brightness(1.02)" : "contrast(1.1) saturate(1.1) brightness(1.0)", e.style.imageRendering = "pixelated", a === "crt-aperture" ? i(
      "repeating-linear-gradient(0deg, rgba(0,0,0,0.34) 0px, rgba(0,0,0,0.34) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, rgba(255,0,0,0.04) 0px, rgba(0,255,0,0.04) 1px, rgba(0,0,255,0.04) 2px, transparent 3px)",
      "inset 0 0 48px rgba(0,0,0,0.45)"
    ) : a === "crt-geom" || a === "crt-mattias" ? i(
      "repeating-linear-gradient(0deg, rgba(0,0,0,0.38) 0px, rgba(0,0,0,0.38) 1px, transparent 1px, transparent 3px)",
      "inset 0 0 70px rgba(0,0,0,0.6)"
    ) : i(
      "repeating-linear-gradient(0deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.28) 1px, transparent 1px, transparent 3px)"
    )) : a.includes("scalehq") || a === "sabr" ? (s(), e.style.filter = "contrast(1.08) saturate(1.1)", e.style.imageRendering = "pixelated") : a === "bicubic" ? (s(), e.style.filter = "contrast(1.02) saturate(1.04)", e.style.imageRendering = "auto") : a === "mix-frames" ? (s(), e.style.filter = "contrast(1.03) brightness(0.98)", e.style.imageRendering = "auto") : (s(), e.style.filter = "none");
  }
  _getDisplayTarget() {
    const t = this._getCanvas();
    if (!t) return null;
    if (t.style.display === "none" && t.parentElement) {
      const e = t.parentElement.querySelector(
        "ruffle-player"
      );
      if (e) return e;
    }
    return t;
  }
  setAspectRatio(t) {
    this._aspectRatio = t, this.updateLayout();
  }
  updateLayout() {
    const t = this._getCanvas();
    if (!t || !t.style) return;
    if (typeof ResizeObserver < "u" && t.parentElement && this._observedParent !== t.parentElement) {
      if (this._resizeObserver) {
        try {
          this._resizeObserver.disconnect();
        } catch {
        }
        this._resizeObserver = null;
      }
      try {
        this._resizeObserver = new ResizeObserver(() => this.updateLayout()), this._resizeObserver.observe(t.parentElement), this._observedParent = t.parentElement;
      } catch {
      }
    }
    const e = this._getDisplayTarget();
    if (!e) return;
    if (e.tagName.toLowerCase() === "ruffle-player") {
      e.style.display = "block", e.style.margin = "auto", e.style.maxWidth = "100%", e.style.maxHeight = "100%", this._aspectRatio === "stretch" ? (e.style.aspectRatio = "unset", e.style.width = "100%", e.style.height = "100%", e.config = {
        ...e.config || {},
        scale: "exactFit"
      }) : (e.style.aspectRatio = this._aspectRatio === "4:3" ? "4 / 3" : this._aspectRatio === "16:9" ? "16 / 9" : "unset", e.style.width = "100%", e.style.height = "100%", e.config = {
        ...e.config || {},
        scale: "showAll",
        letterbox: "on"
      });
      return;
    }
    if (this._aspectRatio === "stretch") {
      t.style.aspectRatio = "unset", t.style.width = "100%", t.style.height = "100%", t.style.maxWidth = "100%", t.style.maxHeight = "100%", t.style.objectFit = "fill";
      return;
    }
    const a = t.parentElement, l = a ? a.clientWidth : typeof window < "u" ? window.innerWidth : 800, s = a ? a.clientHeight : typeof window < "u" ? window.innerHeight : 600, i = t.width || 240, r = t.height || 160;
    if (this._aspectRatio === "pixel-perfect") {
      const u = Math.max(1, Math.floor(Math.min(l / i, s / r)));
      t.style.aspectRatio = "unset", t.style.width = `${i * u}px`, t.style.height = `${r * u}px`, t.style.maxWidth = "100%", t.style.maxHeight = "100%", t.style.objectFit = "contain";
      return;
    }
    let n = i / r;
    this._aspectRatio === "4:3" ? n = 4 / 3 : this._aspectRatio === "16:9" && (n = 16 / 9), t.style.aspectRatio = `${n}`, t.style.maxWidth = "100%", t.style.maxHeight = "100%", t.style.objectFit = "contain", (l && s ? l / s : n) > n ? (t.style.height = "100%", t.style.width = "auto") : (t.style.width = "100%", t.style.height = "auto");
  }
  setRotation(t) {
    this._rotation = t;
    const e = this._getDisplayTarget();
    e && (e.style.transform = t === 0 ? "none" : `rotate(${t}deg)`);
  }
  setVsync(t) {
  }
  async takeScreenshot(t = "image/png", e = 0.92) {
    const a = this._getAdapter();
    if (a && typeof a.rawTakeScreenshot == "function")
      try {
        const o = await a.rawTakeScreenshot();
        if (o && o.byteLength > 0) {
          const u = new Uint8Array(o.byteLength);
          return u.set(o), new Blob([u.buffer], { type: "image/png" });
        }
      } catch {
      }
    const l = this._getCanvas();
    if (!l)
      throw new Error("[VideoManager] Canvas is not available.");
    typeof requestAnimationFrame == "function" && await new Promise(
      (o) => requestAnimationFrame(() => o())
    );
    let s = l;
    const i = typeof window < "u" && window.devicePixelRatio || 1, r = Math.round((l.clientWidth || l.width) * i), n = Math.round((l.clientHeight || l.height) * i);
    if (l.width > 0 && l.height > 0 && (r > l.width || n > l.height)) {
      const o = document.createElement("canvas");
      o.width = r, o.height = n;
      const u = o.getContext("2d");
      u && (u.imageSmoothingEnabled = !1, u.drawImage(l, 0, 0, r, n), s = o);
    }
    return new Promise((o, u) => {
      s.toBlob(
        (d) => {
          d ? o(d) : u(
            new Error("[VideoManager] Failed to create screenshot blob.")
          );
        },
        t,
        e
      );
    });
  }
  getMetrics() {
    const t = this._getAdapter(), e = this._getCanvas();
    return {
      internalWidth: (e == null ? void 0 : e.width) || 0,
      internalHeight: (e == null ? void 0 : e.height) || 0,
      fps: (t == null ? void 0 : t.rawGetFps()) || 60
    };
  }
  clear() {
    const t = this._getCanvas();
    if (t) {
      try {
        const e = t.getContext("webgl2") || t.getContext("webgl") || t.getContext("experimental-webgl");
        if (e) {
          const a = e;
          a.clearColor(0, 0, 0, 1), a.clear(
            a.COLOR_BUFFER_BIT | a.DEPTH_BUFFER_BIT | a.STENCIL_BUFFER_BIT
          );
          return;
        }
      } catch {
      }
      try {
        const e = t.width, a = t.height;
        t.width = e, t.height = a;
      } catch {
      }
    }
  }
  destroy() {
    if (this._onWindowResizeRef && typeof window < "u" && (window.removeEventListener("resize", this._onWindowResizeRef), this._onWindowResizeRef = null), this._resizeObserver) {
      try {
        this._resizeObserver.disconnect();
      } catch {
      }
      this._resizeObserver = null;
    }
    this._observedParent = null, this._shaderOverlay && this._shaderOverlay.parentNode && this._shaderOverlay.parentNode.removeChild(this._shaderOverlay), this._shaderOverlay = null, this.clear();
  }
}
class ta {
  constructor() {
    c(this, "_listeners", {});
  }
  on(t, e) {
    return this._listeners[t] || (this._listeners[t] = /* @__PURE__ */ new Set()), this._listeners[t].add(e), () => this.off(t, e);
  }
  once(t, e) {
    const a = (l) => {
      this.off(t, a), e(l);
    };
    return this.on(t, a);
  }
  off(t, e) {
    const a = this._listeners[t];
    a && (a.delete(e), a.size === 0 && delete this._listeners[t]);
  }
  emit(t, ...e) {
    const a = this._listeners[t];
    if (a) {
      const l = e[0];
      for (const s of Array.from(a))
        try {
          s(l);
        } catch (i) {
          console.error(
            `[EventEmitter] Error in listener for event "${String(t)}":`,
            i
          );
        }
    }
  }
  removeAllListeners() {
    this._listeners = {};
  }
}
const Be = new Uint32Array(256);
for (let p = 0; p < 256; p++) {
  let t = p;
  for (let e = 0; e < 8; e++)
    t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
  Be[p] = t;
}
function ye(p) {
  let t = 4294967295;
  for (let e = 0; e < p.length; e++)
    t = t >>> 8 ^ Be[(t ^ p[e]) & 255];
  return (t ^ 4294967295) >>> 0;
}
class sa {
  /**
   * Identifies patch format based on binary magic headers.
   */
  static identifyFormat(t) {
    if (t.length >= 5 && t[0] === 80 && t[1] === 65 && t[2] === 84 && t[3] === 67 && t[4] === 72)
      return "IPS";
    if (t.length >= 4 && t[0] === 66 && t[1] === 80 && t[2] === 83 && t[3] === 49)
      return "BPS";
    if (t.length >= 4 && t[0] === 85 && t[1] === 80 && t[2] === 83 && t[3] === 49)
      return "UPS";
    throw new Error(
      "[RomPatcher] Unknown or unsupported patch format. Expected IPS, BPS, or UPS header."
    );
  }
  /**
   * Applies an IPS, BPS, or UPS patch to source ROM in-memory.
   */
  static applyPatch(t, e, a = !0) {
    const l = this.identifyFormat(e), s = ye(t);
    let i;
    switch (l) {
      case "IPS":
        i = this.applyIps(t, e);
        break;
      case "BPS":
        i = this.applyBps(t, e, a);
        break;
      case "UPS":
        i = this.applyUps(t, e, a);
        break;
    }
    return {
      patchedRom: i,
      format: l,
      originalCrc32: s,
      patchedCrc32: ye(i)
    };
  }
  // --- IPS (International Patching System) ---
  static applyIps(t, e) {
    let a = 5, l = new Uint8Array(t);
    const s = (i) => {
      if (i > l.length) {
        const r = new Uint8Array(Math.max(i, l.length * 2));
        r.set(l), l = r;
      }
    };
    for (; a < e.length; ) {
      if (a + 3 <= e.length && e[a] === 69 && e[a + 1] === 79 && e[a + 2] === 70) {
        if (a += 3, a + 3 <= e.length) {
          const n = e[a] << 16 | e[a + 1] << 8 | e[a + 2];
          n < l.length && (l = l.subarray(0, n));
        }
        break;
      }
      if (a + 5 > e.length) break;
      const i = e[a] << 16 | e[a + 1] << 8 | e[a + 2], r = e[a + 3] << 8 | e[a + 4];
      if (a += 5, r === 0) {
        if (a + 3 > e.length) break;
        const n = e[a] << 8 | e[a + 1], o = e[a + 2];
        a += 3, s(i + n), l.fill(o, i, i + n);
      } else {
        if (a + r > e.length) break;
        s(i + r), l.set(e.subarray(a, a + r), i), a += r;
      }
    }
    return l;
  }
  // --- BPS (beat patch system) ---
  static applyBps(t, e, a = !0) {
    let l = 4;
    const s = () => {
      let S = 0, y = 1;
      for (; ; ) {
        if (l >= e.length)
          throw new Error("[RomPatcher] Unexpected EOF in BPS patch");
        const m = e[l++];
        if (S += (m & 127) * y, m & 128) break;
        y <<= 7, S += y;
      }
      return S;
    }, i = s(), r = s(), n = s();
    l += n, a && i !== t.length && console.warn(
      `[RomPatcher] BPS Source size mismatch. Expected ${i}, got ${t.length}.`
    );
    const o = new Uint8Array(r);
    let u = 0, d = 0, b = 0;
    const _ = e.length - 12;
    for (; l < _; ) {
      const S = s(), y = S & 3, m = (S >> 2) + 1;
      switch (y) {
        case 0: {
          o.set(
            t.subarray(u, u + m),
            u
          ), u += m;
          break;
        }
        case 1: {
          o.set(e.subarray(l, l + m), u), l += m, u += m;
          break;
        }
        case 2: {
          const h = s();
          d += (h & 1 ? -1 : 1) * (h >> 1), o.set(
            t.subarray(d, d + m),
            u
          ), d += m, u += m;
          break;
        }
        case 3: {
          const h = s();
          b += (h & 1 ? -1 : 1) * (h >> 1);
          const g = (S >> 2) + 1;
          for (let x = 0; x < g; x++)
            o[u++] = o[b++];
          break;
        }
      }
    }
    return o;
  }
  // --- UPS (Universal Patching System) ---
  static applyUps(t, e, a = !0) {
    let l = 4;
    const s = () => {
      let u = 0, d = 1;
      for (; ; ) {
        if (l >= e.length)
          throw new Error("[RomPatcher] Unexpected EOF in UPS patch");
        const b = e[l++];
        if (u += (b & 127) * d, b & 128) break;
        d <<= 7, u += d;
      }
      return u;
    };
    s();
    const i = s(), r = new Uint8Array(i);
    r.set(t.subarray(0, Math.min(t.length, i)));
    let n = 0;
    const o = e.length - 12;
    for (; l < o; ) {
      const u = s();
      for (n += u; l < o; ) {
        const d = e[l++];
        if (d === 0) break;
        n < r.length && (r[n] ^= d), n++;
      }
      n++;
    }
    return r;
  }
}
const ge = {
  saveStates: !1,
  sram: !1,
  cheats: !1,
  coreOptions: !1,
  multiDisc: !1,
  shaders: !1,
  rewind: !1,
  variableSpeed: !1,
  maxPlayers: 1,
  pointer: !1
};
class ia extends ta {
  constructor(e) {
    var a, l;
    super();
    c(this, "state");
    c(this, "sram");
    c(this, "cheats");
    c(this, "options");
    c(this, "discs");
    c(this, "input");
    c(this, "audio");
    c(this, "video");
    c(this, "timing");
    c(this, "netplay");
    c(this, "bios");
    c(this, "achievements");
    c(this, "_adapter", null);
    c(this, "_config");
    c(this, "_audioCtx");
    c(this, "_activeRom", null);
    c(this, "_lastLoadOptions");
    c(this, "_isRunning", !1);
    c(this, "_isPaused", !1);
    c(this, "_fpsTimer", null);
    this._config = e, e.audioContext ? this._audioCtx = e.audioContext : typeof AudioContext < "u" ? this._audioCtx = new AudioContext({ latencyHint: "interactive" }) : this._audioCtx = {}, this.video = new la(
      () => this._adapter,
      () => this._config.canvas || null
    ), this.state = new ea(
      () => this._adapter,
      async () => {
        try {
          return await this.video.takeScreenshot("image/jpeg", 0.8);
        } catch {
          return null;
        }
      }
    ), this.sram = new Ze(() => this._adapter), this.cheats = new Ke(() => this._adapter), this.options = new je(() => this._adapter), this.discs = new $e(() => this._adapter), this.input = new Je(() => this._adapter), this.audio = new Ue(this._audioCtx, () => this._adapter), this.timing = new aa(() => this._adapter), this.netplay = new Qe(), this.bios = new ze(), this.achievements = new Ie(
      () => this._adapter,
      (s, i) => this.emit(s, i)
    ), (a = e.retroAchievements) != null && a.username && ((l = e.retroAchievements) != null && l.token) && (this.achievements.login(
      e.retroAchievements.username,
      e.retroAchievements.token,
      e.retroAchievements.apiEndpoint
    ).catch(() => {
    }), typeof e.retroAchievements.hardcore == "boolean" && this.achievements.setHardcore(e.retroAchievements.hardcore)), this.sram.onSramModified((s) => {
      this.emit("sramModified", { data: s });
    }), this.options.onOptionChanged((s, i) => {
      this.emit("optionChanged", { id: s, value: i });
    }), this.discs.onDiscChanged((s) => {
      this.emit("discChanged", { disc: s });
    });
  }
  get capabilities() {
    return this._adapter ? this._adapter.capabilities : ge;
  }
  async load(e, a) {
    var f, _, S;
    if (this._activeRom = e, this._lastLoadOptions = a, a != null && a.canvas && (this._config.canvas = a.canvas), (a == null ? void 0 : a.preserveCanvas) !== void 0 ? this._config.preserveCanvas = a.preserveCanvas : (a == null ? void 0 : a.useExistingCanvas) !== void 0 && (this._config.preserveCanvas = a.useExistingCanvas), !this._config.canvas)
      throw new Error(
        "[RetroKit] No canvas provided. Pass a canvas in constructor, load options, or via setCanvas()."
      );
    const l = (a == null ? void 0 : a.gameId) || (typeof e == "string" ? e : (a == null ? void 0 : a.fileName) || "game");
    this.state.setGameId(l);
    const s = this._resolveCore(a);
    if (!s)
      throw new Error(
        `[RetroKit] Could not determine emulator core for: ${(a == null ? void 0 : a.fileName) || "ROM"}`
      );
    if (a != null && a.bios)
      if (Array.isArray(a.bios))
        for (const y of a.bios)
          this.bios.register(y.name, y.data);
      else
        for (const [y, m] of Object.entries(a.bios))
          this.bios.register(y, m);
    const r = e instanceof Blob && e.size > 150 * 1024 * 1024;
    let n = e, o = null;
    if (r) {
      if (this.achievements.isLoggedIn)
        try {
          const y = await e.slice(0, 65536).arrayBuffer(), m = this.achievements.computeGameHash(
            new Uint8Array(y)
          );
          this.achievements.loadAchievements(m, a == null ? void 0 : a.fileName).catch(() => {
          });
        } catch {
        }
    } else {
      if (typeof e == "string") {
        const m = await (await fetch(e, { headers: this._config.fetchHeaders })).arrayBuffer();
        o = new Uint8Array(m);
      } else if (e instanceof Blob) {
        const y = await e.arrayBuffer();
        o = new Uint8Array(y);
      } else e instanceof Uint8Array ? o = e : o = new Uint8Array(e);
      if (n = o, a != null && a.patch) {
        let y;
        if (a.patch instanceof Blob) {
          const g = await a.patch.arrayBuffer();
          y = new Uint8Array(g);
        } else a.patch instanceof ArrayBuffer ? y = new Uint8Array(a.patch) : y = a.patch;
        const m = o.length, h = sa.applyPatch(
          o,
          y,
          a.verifyPatchChecksum
        );
        o = h.patchedRom, n = o, this.emit("romPatched", {
          format: h.format,
          originalSize: m,
          patchedSize: h.patchedRom.length
        });
      }
      if (this.achievements.isLoggedIn) {
        const y = o.length > 157286400 ? o.subarray(0, 65536) : o, m = this.achievements.computeGameHash(y);
        this.achievements.loadAchievements(m, a == null ? void 0 : a.fileName).catch((h) => {
          console.warn("[RetroKit] RetroAchievements lookup failed:", h);
        });
      }
    }
    this._adapter && (await this._adapter.destroy(), this._adapter = null), this._resetCanvas(), this._adapter = this._createAdapter(s);
    const u = (a == null ? void 0 : a.coresDirectory) || (a == null ? void 0 : a.assetBaseUrl) || ((f = this._config.assetPaths) == null ? void 0 : f[s.family]) || this._config.assetBaseUrl || "/cores", d = () => ({
      canvas: this._config.canvas,
      assetBaseUrl: u,
      assetPaths: this._config.assetPaths,
      audioContext: this._audioCtx,
      fetchHeaders: this._config.fetchHeaders,
      debug: this._config.debug,
      onFpsUpdate: (y) => this.emit("fps", { fps: y }),
      onSramDirty: (y) => this.emit("sramModified", { data: y }),
      onLog: (y, m = "info") => this.emit("log", { message: y, level: m }),
      retroAchievements: this.achievements.isLoggedIn && this.achievements.user ? {
        username: this.achievements.user.username,
        token: this.achievements.user.token,
        hardcore: this.achievements.hardcore
      } : void 0
    }), b = (y) => {
      if (y.capabilities.coreOptions)
        for (const [m, h] of this.options.getOverrides())
          y.rawSetOption(m, h);
    };
    try {
      await this._adapter.init(d()), await this.bios.injectIntoAdapter(this._adapter), b(this._adapter), await this._adapter.loadGame(n, a);
    } catch (y) {
      if (this._adapter instanceof X) {
        console.warn(
          "[RetroKit] WorkerLibretroAdapter failed; falling back to main-thread LibretroAdapter:",
          y
        );
        try {
          await this._adapter.destroy();
        } catch {
        }
        this._resetCanvas(), this._adapter = new me(
          s.id,
          s.name,
          s.system,
          s.capabilities
        ), await this._adapter.init(d()), await this.bios.injectIntoAdapter(this._adapter), b(this._adapter), await this._adapter.loadGame(n, a);
      } else
        throw y;
    }
    this._isRunning = !0, this._isPaused = !1, this._startFpsMonitoring(), (S = (_ = this.video).updateLayout) == null || S.call(_), this.emit("ready", { core: s.id, gameId: l });
  }
  async play() {
    if (!this._isRunning && this._activeRom) {
      await this.load(this._activeRom, this._lastLoadOptions);
      return;
    }
    this._adapter && (this.audio.unlockAudio().catch(() => {
    }), this._adapter.resume(), this._isRunning = !0, this._isPaused = !1, this._startFpsMonitoring(), this.emit("resume"));
  }
  pause() {
    this._adapter && (this._adapter.pause(), this._isPaused = !0, this._fpsTimer && (clearInterval(this._fpsTimer), this._fpsTimer = null), this.emit("pause"));
  }
  async stop() {
    this._adapter && (this._fpsTimer && (clearInterval(this._fpsTimer), this._fpsTimer = null), await this._adapter.stop(), this._isRunning = !1, this._isPaused = !1, this.video.clear(), this.emit("stop"));
  }
  /**
   * Sets the base directory or URL where emulator core binaries and runtime assets are located.
   * Updates internal configuration and the active adapter context.
   *
   * @param directory Base URL or directory path (e.g. '/cores', 'https://cdn.example.com/cores')
   */
  setCoresDirectory(e) {
    var a, l;
    this._config.assetBaseUrl = e, (l = (a = this._adapter) == null ? void 0 : a.setCoresDirectory) == null || l.call(a, e);
  }
  /**
   * Alias for setCoresDirectory.
   *
   * @param url Base URL or directory path
   */
  setAssetBaseUrl(e) {
    this.setCoresDirectory(e);
  }
  /**
   * Returns the currently configured cores directory or asset base URL.
   */
  getCoresDirectory() {
    return this._config.assetBaseUrl || "/cores";
  }
  /**
   * Returns the currently configured cores directory or asset base URL.
   */
  get coresDirectory() {
    return this.getCoresDirectory();
  }
  /**
   * Alias for getCoresDirectory.
   */
  getAssetBaseUrl() {
    return this.getCoresDirectory();
  }
  /**
   * Alias for coresDirectory.
   */
  get assetBaseUrl() {
    return this.getCoresDirectory();
  }
  /**
   * Binds or updates the rendering canvas element.
   *
   * @param canvas The target HTML5 Canvas element (can be an existing WebGL canvas).
   * @param options.preserveCanvas When true, reuses this canvas without replacing its DOM node.
   * @param options.useExistingCanvas Alias for preserveCanvas.
   */
  setCanvas(e, a) {
    var l, s, i, r;
    this._config.canvas = e, (a == null ? void 0 : a.preserveCanvas) !== void 0 ? this._config.preserveCanvas = a.preserveCanvas : (a == null ? void 0 : a.useExistingCanvas) !== void 0 && (this._config.preserveCanvas = a.useExistingCanvas), (s = (l = this._adapter) == null ? void 0 : l.setCanvas) == null || s.call(l, e), (r = (i = this.video).updateLayout) == null || r.call(i);
  }
  /**
   * Returns the currently bound canvas element, if any.
   */
  get canvas() {
    return this._config.canvas;
  }
  /**
   * Updates the active target platform hint for subsequent game launches.
   */
  setSystem(e) {
    this._lastLoadOptions || (this._lastLoadOptions = {}), this._lastLoadOptions.system = e;
  }
  /**
   * Returns the configuration options supplied during the most recent load.
   */
  get lastLoadOptions() {
    return this._lastLoadOptions;
  }
  /**
   * Returns the active ROM payload held in memory.
   */
  get activeRom() {
    return this._activeRom;
  }
  async restart() {
    this._adapter && (await this._adapter.restart(), this._isRunning = !0, this._isPaused = !1, this._startFpsMonitoring(), this.emit("resume"));
  }
  async destroy() {
    this._fpsTimer && (clearInterval(this._fpsTimer), this._fpsTimer = null), await this.stop(), this._adapter && (await this._adapter.destroy(), this._adapter = null), this.video.destroy(), this.input.destroy(), this.sram.destroy(), this.audio.destroy(), this.netplay.disconnect(), this.removeAllListeners(), this._activeRom = null;
  }
  _startFpsMonitoring() {
    this._fpsTimer && clearInterval(this._fpsTimer);
    const e = setInterval(() => {
      if (this._isRunning && !this._isPaused && this._adapter) {
        const a = this._adapter.rawGetFps() || 60;
        this.emit("fps", { fps: a });
      }
    }, 1e3);
    typeof e == "object" && e !== null && "unref" in e && e.unref(), this._fpsTimer = e;
  }
  async dispose() {
    await this.destroy();
  }
  async switchCore(e) {
    if (!N.getCore(e))
      throw new Error(`[RetroKit] Core "${e}" is not registered.`);
    if (!this._activeRom)
      throw new Error("[RetroKit] No ROM currently loaded to swap core for.");
    const l = {
      ...this._lastLoadOptions,
      core: e
    };
    await this.load(this._activeRom, l);
  }
  getCoreMetadata() {
    return this._adapter ? N.getCore(this._adapter.id) || {
      id: this._adapter.id,
      name: this._adapter.name,
      system: this._adapter.system,
      family: "libretro",
      extensions: [],
      capabilities: this._adapter.capabilities
    } : {
      id: "none",
      name: "None",
      system: "unknown",
      family: "libretro",
      extensions: [],
      capabilities: ge
    };
  }
  isRunning() {
    return this._isRunning;
  }
  isPaused() {
    return this._isPaused;
  }
  _resolveCore(e) {
    if (e != null && e.core) {
      const l = N.getCore(e.core);
      if (l) return l;
    }
    if (this._config.core && this._config.core !== "auto") {
      const l = N.getCore(this._config.core);
      if (l) return l;
    }
    const a = (e == null ? void 0 : e.system) || (e == null ? void 0 : e.platformTag) || (this._config.system && this._config.system !== "auto" ? this._config.system : void 0);
    if (e != null && e.fileName) {
      const l = N.resolveCoreFromFileName(
        e.fileName,
        a
      );
      if (l) return l;
    }
    if (typeof this._activeRom == "string") {
      const l = this._activeRom.split("?")[0].split("/").pop() || "", s = N.resolveCoreFromFileName(
        l,
        a
      );
      if (s) return s;
    }
    if (a) {
      const l = N.getCoresForSystem(a);
      if (l.length > 0) return l[0];
    }
  }
  /**
   * Replaces the canvas DOM element with a clean canvas surface to prevent
   * WebGL, WebGL2, or 2D context collisions when switching emulator cores.
   * If preserveCanvas or useExistingCanvas is enabled, preserves the existing
   * canvas element and clears its frame buffer instead of replacing the DOM node.
   */
  _resetCanvas() {
    const e = this._config.canvas, a = this._config.preserveCanvas || this._config.useExistingCanvas;
    if (!e || typeof document > "u" || !e.parentNode || a)
      return e && this.video.clear(), e || null;
    const l = document.createElement("canvas");
    return e.id && (l.id = e.id), e.className && (l.className = e.className), l.width = e.width || 640, l.height = e.height || 480, l.tabIndex = e.tabIndex >= 0 ? e.tabIndex : 1, e.style.cssText && (l.style.cssText = e.style.cssText), l.style.display = "block", e.parentNode.replaceChild(l, e), this._config.canvas = l, l;
  }
  _createAdapter(e) {
    const a = N.getAdapterFactory(e.id);
    if (a)
      return a();
    switch (e.family) {
      case "play":
        return new Me();
      case "ruffle":
        return new Fe();
      case "pico8":
        return new ne();
      case "love":
        return new re();
      case "emulatorjs":
        return new We(
          e.id,
          e.name,
          e.system,
          e.capabilities
        );
      default:
        return this._config.useWorker && X.isSupported(this._config.canvas) ? new X(
          e.id,
          e.name,
          e.system,
          e.capabilities
        ) : new me(
          e.id,
          e.name,
          e.system,
          e.capabilities
        );
    }
  }
}
const na = ia;
export {
  Ie as AchievementManager,
  Y as ArchiveExtractor,
  Ue as AudioManager,
  $ as BaseCoreBridge,
  ze as BiosManager,
  Ke as CheatManager,
  je as CoreOptionsManager,
  N as CoreRegistry,
  ge as DEFAULT_CAPABILITIES,
  $e as DiscManager,
  na as EmuHeadless,
  We as EmulatorJSAdapter,
  ta as EventEmitter,
  Je as InputManager,
  ie as LIBRETRO_PLAYER_KEYMAPS,
  me as LibretroAdapter,
  re as LoveAdapter,
  Qe as NetplayManager,
  ne as Pico8Adapter,
  Me as PlayAdapter,
  Ye as PlayerInputChannel,
  ke as RETROARCH_DISABLED_HOTKEYS,
  ia as RetroKit,
  sa as RomPatcher,
  Fe as RuffleAdapter,
  Ze as SramManager,
  ea as StateManager,
  aa as TimingManager,
  la as VideoManager,
  X as WorkerLibretroAdapter,
  Ge as buildRetroArchInputConfigLines,
  ye as crc32,
  Q as md5
};
//# sourceMappingURL=retrokit.js.map
