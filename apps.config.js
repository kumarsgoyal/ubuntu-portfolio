import displaySpotify from "./components/apps/spotify";
import displayVsCode from "./components/apps/vscode";
import { displayTerminal } from "./components/apps/terminal";
import { displaySettings } from "./components/apps/settings";
import { displayChrome } from "./components/apps/chrome";
import { displayTrash } from "./components/apps/trash";
import { displayGedit } from "./components/apps/gedit";
import { displayAboutKumarsgoyal } from "./components/apps/kumarsgoyal";
import { displayTerminalCalc } from "./components/apps/calc";
import { displayGithub } from "./components/apps/github";

const apps = [
  {
    id: "chrome",
    title: "Google Chrome",
    icon: "./themes/kumarsgoyal/apps/chrome.png",
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayChrome,
  },
  {
    id: "calc",
    title: "Calc",
    icon: "./themes/kumarsgoyal/apps/calc.png",
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayTerminalCalc,
  },
  {
    id: "about-kumarsgoyal",
    title: "About Me",
    icon: "./themes/kumarsgoyal/system/user-home.png",
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayAboutKumarsgoyal,
  },
  {
    id: "vscode",
    title: "Visual Studio Code",
    icon: "./themes/kumarsgoyal/apps/vscode.png",
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    screen: displayVsCode,
  },
  {
    id: "github",
    title: "Github",
    icon: "./themes/kumarsgoyal/apps/github.webp",
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    screen: displayGithub,
  },
  {
    id: "terminal",
    title: "Terminal",
    icon: "./themes/kumarsgoyal/apps/bash.png",
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    screen: displayTerminal,
  },
  {
    id: "spotify",
    title: "Spotify",
    icon: "./themes/kumarsgoyal/apps/spotify.png",
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    screen: displaySpotify,
  },
  {
    id: "settings",
    title: "Settings",
    icon: "./themes/kumarsgoyal/apps/gnome-control-center.png",
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    screen: displaySettings,
  },
  {
    id: "trash",
    title: "Trash",
    icon: "./themes/kumarsgoyal/system/user-trash-full.png",
    disabled: false,
    favourite: false,
    desktop_shortcut: true,
    screen: displayTrash,
  },
  {
    id: "gedit",
    title: "Contact Me",
    icon: "./themes/kumarsgoyal/apps/gedit.png",
    disabled: false,
    favourite: false,
    desktop_shortcut: true,
    screen: displayGedit,
  },
];

export default apps;
