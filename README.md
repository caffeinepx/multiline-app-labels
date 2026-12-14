# Multi-Line App Labels

A minimal GNOME Shell extension that makes app and folder labels in the Apps Grid always wrap onto multiple lines instead of getting cut off with `...` until you hover over them.

- Does one thing, with no settings or extra UI.
- Works on app icons, folder icons, and apps inside folders.
- Leaves the Dash and Overview Search untouched.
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
