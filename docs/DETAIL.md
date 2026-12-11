# Sidebar icon rail

On Windows with the native title bar enabled, DeepSeek Harness collapses the left
sidebar completely: the whole column becomes 0 px wide and its buttons are hidden.
This plugin adds an option to **Settings → General** so you can choose:

- **全部收起** (default) — the native behaviour: the sidebar disappears entirely.
- **图标轨道** — collapsing the sidebar keeps a 56 px column of clickable icons.

The collapse toggle stays pinned in the Windows title bar (left 12 px) in both
the expanded and collapsed states. The new-session button belongs to the sidebar:
it shows normally in the expanded sidebar, and collapses to a 36 px icon inside
the rail when the sidebar is collapsed. The rail holds the new-session icon plus
the panel/navigation icons. The brand/logo row stays hidden so the rail starts
flush below the title bar with no empty gap.

## How it works

The setting is stored in the plugin's own configuration (`mode: hidden | rail`),
so it persists across restarts and follows the profile. When `rail` is selected,
the plugin restores the collapsed sidebar new-session and panel/navigation icons
and widens the collapsed layout column from 0 px back to 56 px; when `hidden` is
selected, everything is restored to the native behaviour.

The option applies only when the Windows native title bar is active. Other
platforms already keep an icon rail when the sidebar is collapsed.

## Notes

The layout column is an inline style owned by the application, so keeping it at
56 px requires observing and adjusting that inline value while rail mode is on.
If a future DeepSeek Harness release changes the collapsed layout internally,
this plugin may need an update.
