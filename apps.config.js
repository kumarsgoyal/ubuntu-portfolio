import dynamic from "next/dynamic";

// Lazy load app components for better performance
const displaySpotify = dynamic(() => import("./components/apps/spotify"), {
  ssr: false,
});
const displayVsCode = dynamic(() => import("./components/apps/vscode"), {
  ssr: false,
});
const displayTerminal = dynamic(
  () =>
    import("./components/apps/terminal").then((mod) => ({
      default: mod.displayTerminal,
    })),
  { ssr: false }
);
const displaySettings = dynamic(
  () =>
    import("./components/apps/settings").then((mod) => ({
      default: mod.displaySettings,
    })),
  { ssr: false }
);
const displayChrome = dynamic(
  () =>
    import("./components/apps/chrome").then((mod) => ({
      default: mod.displayChrome,
    })),
  { ssr: false }
);
const displayTrash = dynamic(
  () =>
    import("./components/apps/trash").then((mod) => ({
      default: mod.displayTrash,
    })),
  { ssr: false }
);
const displayGedit = dynamic(
  () =>
    import("./components/apps/gedit").then((mod) => ({
      default: mod.displayGedit,
    })),
  { ssr: false }
);
const displayAboutKumarsgoyal = dynamic(
  () =>
    import("./components/apps/kumarsgoyal").then((mod) => ({
      default: mod.displayAboutKumarsgoyal,
    })),
  { ssr: false }
);
const displayTerminalCalc = dynamic(
  () =>
    import("./components/apps/calc").then((mod) => ({
      default: mod.displayTerminalCalc,
    })),
  { ssr: false }
);
const displayGithub = dynamic(
  () =>
    import("./components/apps/github").then((mod) => ({
      default: mod.displayGithub,
    })),
  { ssr: false }
);
const displayDocker = dynamic(
  () =>
    import("./components/apps/docker").then((mod) => ({
      default: mod.displayDocker,
    })),
  { ssr: false }
);
const displayRamen = dynamic(
  () =>
    import("./components/apps/ramen").then((mod) => ({
      default: mod.displayRamen,
    })),
  { ssr: false }
);
const displayKubectl = dynamic(
  () =>
    import("./components/apps/kubectl").then((mod) => ({
      default: mod.displayKubectl,
    })),
  { ssr: false }
);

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
    id: "docker",
    title: "Docker Desktop",
    icon: "./themes/kumarsgoyal/apps/docker.png",
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayDocker,
  },
  {
    id: "ramen",
    title: "Ramen DR Dashboard",
    icon: "./themes/kumarsgoyal/apps/ramen.png",
    disabled: false,
    favourite: true,
    desktop_shortcut: true,
    screen: displayRamen,
  },
  {
    id: "kubectl",
    title: "Kubectl Terminal",
    icon: "./themes/kumarsgoyal/apps/kubernetes.png",
    disabled: false,
    favourite: true,
    desktop_shortcut: false,
    screen: displayKubectl,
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
