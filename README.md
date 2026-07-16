# mac-rice

A Catppuccin Mocha **macOS "rice"** — a cohesive, animated terminal + desktop setup, inspired by the Arch Linux [Hyprland + EWW rice by Monasm](https://github.com/Mon4sm/monasm-dots).

> **Note:** Hyprland and EWW are Linux-only and can't run on macOS. This repo is a *reinterpretation* of that aesthetic using macOS-native equivalents — Ghostty instead of a Wayland terminal, and Übersicht instead of EWW for desktop widgets. You get the look and the animated widgets; the one thing macOS can't reproduce is Hyprland's window-tiling animations.

![screenshot](screenshots/preview.png)
<!-- Add your own screenshot at screenshots/preview.png -->

## What's inside

| Piece | Tool | What it does |
|-------|------|--------------|
| Terminal | [Ghostty](https://ghostty.org) | GPU-accelerated terminal, Catppuccin Mocha |
| Prompt | [Starship](https://starship.rs) | Fast, git-aware, two-line prompt |
| Fetch | [fastfetch](https://github.com/fastfetch-cli/fastfetch) | System info + logo on launch |
| Monitor | [btop](https://github.com/aristocratos/btop) | Animated system monitor |
| Audio bars | [cava](https://github.com/karlstav/cava) | Music visualizer |
| Toys | cmatrix, cbonsai, pipes.sh, tty-clock | Terminal eye-candy |
| Image/GIF art | [chafa](https://hpjansson.org/chafa/) | Render images/GIFs as braille dots in the terminal |
| Desktop widgets | [Übersicht](https://tracesof.net/uebersicht/) | Muted clock + CPU/RAM/disk gauges, weather, desktop "pet" |

## Requirements

- macOS (built/tested on Apple Silicon)
- [Homebrew](https://brew.sh)
- A Nerd Font (the installer adds **JetBrainsMono Nerd Font**)

## Quick install

```bash
git clone https://github.com/YOUR_USERNAME/mac-rice.git
cd mac-rice
./install.sh
```

The script installs everything from the `Brewfile`, symlinks the terminal configs into `~/.config`, copies the Übersicht widgets into place, and wires up your `~/.zshrc`. Then:

1. Restart your terminal (or `source ~/.zshrc`)
2. Set Ghostty's font to **JetBrainsMono Nerd Font**
3. Launch **Übersicht** and grant its on-screen permission

## Manual install

Prefer to do it by hand? Symlink each config:

```bash
ln -sf "$PWD/ghostty/config"         ~/.config/ghostty/config
ln -sf "$PWD/starship/starship.toml" ~/.config/starship.toml
ln -sf "$PWD/fastfetch/config.jsonc" ~/.config/fastfetch/config.jsonc
ln -sf "$PWD/btop/btop.conf"         ~/.config/btop/btop.conf
ln -sf "$PWD/cava/config"            ~/.config/cava/config
cp -R  ubersicht/. "$HOME/Library/Application Support/Übersicht/widgets/"
```

Then add to your `~/.zshrc`:

```bash
eval "$(starship init zsh)"
fastfetch
source /path/to/mac-rice/zsh/aliases.zsh
```

## Usage

Handy aliases (see `zsh/aliases.zsh`):

| Command | Shows |
|---------|-------|
| `mon` | btop system monitor |
| `clock` | big terminal clock |
| `matrix` | matrix rain |
| `bonsai` | growing ASCII tree |
| `pipes` | pipes screensaver |
| `bars` | cava audio visualizer |
| `waifu` | your animated GIF as braille dots |

Split Ghostty into panes with **Cmd+D** / **Cmd+Shift+D** and run a different toy in each for the classic multi-pane look. Stop any of them with **Ctrl+C**.

## Add your own "waifu" / character

The animated character is **not included** (use whatever art you like — respect the artist's license). To add one:

```bash
mkdir -p ~/.config/waifu
# put any GIF here:
cp /path/to/your.gif ~/.config/waifu/girl.gif
# also drop a copy in the desktop widget folder to show it on the wallpaper:
cp /path/to/your.gif "$HOME/Library/Application Support/Übersicht/widgets/waifu-pet/girl.gif"
```

Turn a video into a smooth boomerang GIF first (optional):

```bash
ffmpeg -i input.mp4 -filter_complex \
  "fps=15,scale=360:-1:flags=lanczos,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1" \
  ~/.config/waifu/girl.gif
```

Then `waifu` plays it in the terminal as dots, and it appears on your desktop.

## Customization

- **Colors:** everything uses the Catppuccin Mocha palette. The Übersicht widgets use two accent variables (`MUTED`, `DIM`) at the top of `ubersicht/waifu-dash/dash.jsx` — change those to re-tint the dashboard.
- **Widget position:** each widget's `top` / `right` / `bottom` / `left` live in its `className`.
- **Weather location:** `ubersicht/weather.jsx` auto-detects by IP via `wttr.in`; hard-code a city by changing the URL to `wttr.in/YourCity?format=...`.

## Credits

- Aesthetic inspired by [Monasm's Arch rice](https://github.com/Mon4sm/monasm-dots)
- [Catppuccin](https://github.com/catppuccin) color palette
- All the wonderful CLI tools listed above

## License

[MIT](LICENSE) — for the configs and code in this repo. Any images/GIFs you add are your own responsibility.
