import type { PluginClientContext } from "@getpaseo/plugin/client";
import { DisplaySettingsScreen } from "./client/settings";
import { SessionsSidebarView } from "./client/sidebar-view";

export default function contribute(client: PluginClientContext) {
  const cleanups: Array<() => void | Promise<void>> = [];

  if (client.addSidebarView) {
    cleanups.push(
      client.addSidebarView({
        id: "sessions",
        title: "Sidebar Plus",
        description:
          "Enhanced sidebar with a live running list, search, and clickable colorful conversation and terminal icons.",
        Component: SessionsSidebarView,
      }),
    );
  }

  if (client.addSettingsScreen) {
    cleanups.push(
      client.addSettingsScreen({
        id: "display",
        title: "Display",
        icon: "SlidersHorizontal",
        Component: DisplaySettingsScreen,
      }),
    );
  }

  return async () => {
    for (const cleanup of cleanups) {
      await cleanup();
    }
  };
}
