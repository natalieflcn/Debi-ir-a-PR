import leavesRustling from "../../assets/audios/LeavesRustling.mp3";
import TreeBark from "../../assets/images/ui/TreeBark.webp";
import TreeInterior from "../../assets/images/ui/TreeInterior.webp";

export const ResourcesTheme = {
  headingColor: `var(--color-green-300)`,
  headingShadow: `var(--color-brown-400)`,

  panelBackground: `url(${TreeBark})`,
  panelBoxShadow: `var(--color-brown-100)`,
  panelBoxHoverColor: `var(--color-brown-100)`,
  panelBoxHoverShadow: `var(--color-light-100)`,

  panelHeadingColor: `var(--color-light-100)`,
  panelHeadingShadow: `var(--color-brown-300)`,
  panelHeadingHoverColor: `var(--color-green-200)`,
  panelHeadingHoverShadow: `var(--color-green-400)`,
  panelTextColor: `var(--color-dark-200)`,

  panelButtonVariation: "treeBark",
  panelActiveButtonVariation: "treeBarkInverted",
  sidebarBackground: `url(${TreeBark})`,
  sidebarShadow: `var(--color-brown-100)`,
  sidebarHeadingColor: `var(--color-green-200)`,
  sidebarHeadingShadow: `var(--color-brown-300)`,
  sidebarHeadingHoverColor: `var(--color-green-300)`,
  sidebarHeadingHoverShadow: `var(--color-brown-400)`,
  sidebarMenuItemBorder: `var(--color-light-100)`,
  sidebarMenuItemColor: `var(--color-light-200)`,
  sidebarMenuItemHoverColor: `var(--color-green-200)`,
  sidebarMenuItemHoverShadow: `var(--color-green-400)`,
  sidebarMenuItemBorderHover: `var(--color-green-200)`,
  sidebarMenuItemActiveColor: `var(--color-green-200)`,
  sidebarMenuItemBorderActive: `var(--color-green-200)`,

  cardBackground: `url(${TreeInterior})`,
  imageShadow: `var(--box-shadow-lg) var(--color-brown-400)`,

  buttonAudio: leavesRustling,
};

export const resourcesThemeImages = [TreeBark];
