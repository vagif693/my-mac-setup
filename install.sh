#!/usr/bin/env bash
# mac-rice installer
set -e
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "==> Checking Homebrew..."
if ! command -v brew >/dev/null 2>&1; then
  echo "Homebrew not found. Install it from https://brew.sh first, then re-run."
  exit 1
fi

echo "==> Installing packages (Brewfile)..."
brew bundle --file="$DIR/Brewfile"

echo "==> Linking terminal configs into ~/.config..."
mkdir -p ~/.config/ghostty ~/.config/fastfetch ~/.config/btop ~/.config/cava ~/.config/waifu
ln -sf "$DIR/ghostty/config"          ~/.config/ghostty/config
ln -sf "$DIR/starship/starship.toml"  ~/.config/starship.toml
ln -sf "$DIR/fastfetch/config.jsonc"  ~/.config/fastfetch/config.jsonc
ln -sf "$DIR/btop/btop.conf"          ~/.config/btop/btop.conf
ln -sf "$DIR/cava/config"             ~/.config/cava/config

echo "==> Installing Übersicht widgets..."
UB="$HOME/Library/Application Support/Übersicht/widgets"
mkdir -p "$UB"
cp -R "$DIR/ubersicht/." "$UB/"

echo "==> Configuring zsh..."
ZRC="$HOME/.zshrc"
touch "$ZRC"
grep -q 'starship init zsh' "$ZRC" || echo 'eval "$(starship init zsh)"' >> "$ZRC"
grep -q '^fastfetch'        "$ZRC" || echo 'fastfetch' >> "$ZRC"
grep -q 'mac-rice aliases'  "$ZRC" || cat "$DIR/zsh/aliases.zsh" >> "$ZRC"

echo ""
echo "==> Done!"
echo "   1. Restart your terminal (or: source ~/.zshrc)"
echo "   2. Set Ghostty as your terminal and pick the JetBrainsMono Nerd Font"
echo "   3. Launch Übersicht (grant the on-screen permission)"
echo "   4. Optional: drop an animated GIF at ~/.config/waifu/girl.gif and run 'waifu'"
