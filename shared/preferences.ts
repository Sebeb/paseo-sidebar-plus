import { defineSettings } from "@getpaseo/plugin";
import { z } from "zod";

export const DisplayModeSchema = z.enum(["grouped", "individual"]);
export type DisplayMode = z.infer<typeof DisplayModeSchema>;

export const MaxPerProjectSchema = z.enum(["5", "10", "all"]);
export type MaxPerProject = z.infer<typeof MaxPerProjectSchema>;

export const SortOrderSchema = z.enum(["activity", "name"]);
export type SortOrder = z.infer<typeof SortOrderSchema>;

export const PreferencesSchema = z.object({
  sortOrder: SortOrderSchema.default("activity"),
  displayMode: DisplayModeSchema.default("grouped"),
  colorIcons: z.boolean().default(true),
  showSingleCount: z.boolean().default(false),
  colorByStatus: z.boolean().default(true),
  showRunningSection: z.boolean().default(true),
  showConversations: z.boolean().default(true),
  showTerminals: z.boolean().default(true),
  includeClosed: z.boolean().default(true),
  includeScriptTerminals: z.boolean().default(false),
  hideEmptyProjects: z.boolean().default(true),
  maxWorkspacesPerProject: MaxPerProjectSchema.default("5"),
  showRelativeTime: z.boolean().default(true),
});

export type Preferences = z.infer<typeof PreferencesSchema>;

export const DEFAULT_PREFERENCES: Preferences = PreferencesSchema.parse({});

export const displayPreferences = defineSettings({
  id: "display",
  scope: "device",
  version: 7,
  schema: PreferencesSchema,
  migrate(values) {
    if (values && typeof values === "object") {
      const record = values as Record<string, unknown>;
      return {
        ...DEFAULT_PREFERENCES,
        sortOrder:
          record.sortOrder === "activity" || record.sortOrder === "name"
            ? record.sortOrder
            : DEFAULT_PREFERENCES.sortOrder,
        displayMode:
          record.displayMode === "individual" || record.displayMode === "grouped"
            ? record.displayMode
            : DEFAULT_PREFERENCES.displayMode,
        colorIcons:
          typeof record.colorIcons === "boolean"
            ? record.colorIcons
            : DEFAULT_PREFERENCES.colorIcons,
        showSingleCount:
          typeof record.showSingleCount === "boolean"
            ? record.showSingleCount
            : DEFAULT_PREFERENCES.showSingleCount,
        colorByStatus:
          typeof record.colorByStatus === "boolean"
            ? record.colorByStatus
            : DEFAULT_PREFERENCES.colorByStatus,
        showRunningSection:
          typeof record.showRunningSection === "boolean"
            ? record.showRunningSection
            : DEFAULT_PREFERENCES.showRunningSection,
        showConversations:
          typeof record.showConversations === "boolean"
            ? record.showConversations
            : DEFAULT_PREFERENCES.showConversations,
        showTerminals:
          typeof record.showTerminals === "boolean"
            ? record.showTerminals
            : DEFAULT_PREFERENCES.showTerminals,
        includeClosed:
          typeof record.includeClosed === "boolean"
            ? record.includeClosed
            : DEFAULT_PREFERENCES.includeClosed,
        includeScriptTerminals:
          typeof record.includeScriptTerminals === "boolean"
            ? record.includeScriptTerminals
            : DEFAULT_PREFERENCES.includeScriptTerminals,
        hideEmptyProjects:
          typeof record.hideEmptyProjects === "boolean"
            ? record.hideEmptyProjects
            : DEFAULT_PREFERENCES.hideEmptyProjects,
        maxWorkspacesPerProject:
          record.maxWorkspacesPerProject === "5" ||
          record.maxWorkspacesPerProject === "10" ||
          record.maxWorkspacesPerProject === "all"
            ? record.maxWorkspacesPerProject
            : DEFAULT_PREFERENCES.maxWorkspacesPerProject,
        showRelativeTime:
          typeof record.showRelativeTime === "boolean"
            ? record.showRelativeTime
            : DEFAULT_PREFERENCES.showRelativeTime,
      };
    }
    return DEFAULT_PREFERENCES;
  },
});

export const SidebarLayoutSchema = z.object({
  collapsedProjects: z.array(z.string()).default([]),
});

export type SidebarLayout = z.infer<typeof SidebarLayoutSchema>;

export const DEFAULT_SIDEBAR_LAYOUT: SidebarLayout = SidebarLayoutSchema.parse({});

export const sidebarLayoutSettings = defineSettings({
  id: "sidebar-layout",
  scope: "device",
  version: 3,
  schema: SidebarLayoutSchema,
  migrate(values) {
    if (values && typeof values === "object") {
      const record = values as Record<string, unknown>;
      return {
        collapsedProjects: Array.isArray(record.collapsedProjects)
          ? record.collapsedProjects.filter((v): v is string => typeof v === "string")
          : [],
      };
    }
    return DEFAULT_SIDEBAR_LAYOUT;
  },
});
