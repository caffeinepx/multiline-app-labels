<div align="center">

<img src="icon.png" width="120" alt="Multi-Line App Labels icon">

# Multi-Line App Labels

**Full app and folder names in the GNOME Apps Grid, without hovering.**

<a href="https://github.com/caffeinepx/multiline-app-labels/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/caffeinepx/multiline-app-labels?label=release"></a>
<img alt="GNOME" src="https://img.shields.io/badge/platform-GNOME-4A86CF?logo=gnome&logoColor=white">
<img alt="GNOME Shell 45–51" src="https://img.shields.io/badge/GNOME%20Shell-45%E2%80%9351-4A86CF">
<img alt="GJS" src="https://img.shields.io/badge/built%20with-GJS-F7DF1E?logo=javascript&logoColor=black">

</div>

A minimal GNOME Shell extension that makes app and folder labels in the Apps Grid always wrap onto multiple lines instead of getting cut off with `...` until you hover over them.

- Works on app icons, folder icons, and apps inside folders.
- Dash and Overview Search untouched.
- Supports GNOME Shell 45 to 51.

## Install from Releases

1. Download `multiline-app-labels@caffeinepx.shell-extension.zip` from the [Releases](https://github.com/caffeinepx/multiline-app-labels/releases) page.
2. Install it:
   ```bash
   gnome-extensions install --force multiline-app-labels@caffeinepx.shell-extension.zip
   ```
3. Log out and log back in (required on Wayland the first time a new extension is installed).
4. Enable it:
   ```bash
   gnome-extensions enable multiline-app-labels@caffeinepx
   ```

## Build Manually

Clone the repository, pack the extension, and install it:

```bash
git clone https://github.com/caffeinepx/multiline-app-labels.git
cd multiline-app-labels
gnome-extensions pack --force
gnome-extensions install --force multiline-app-labels@caffeinepx.shell-extension.zip
```

Then log out and log back in if needed, and enable it:

```bash
gnome-extensions enable multiline-app-labels@caffeinepx
```

## Uninstall

```bash
gnome-extensions uninstall multiline-app-labels@caffeinepx
```
