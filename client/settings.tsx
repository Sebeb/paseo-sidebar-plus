import { useSettings, type PluginSurfaceProps } from "@getpaseo/plugin/client";
import {
  Icon,
  Loading,
  SettingsAction,
  SettingsCard,
  SettingsRow,
  SettingsSection,
  SettingsSelect,
  SettingsSwitch,
} from "@getpaseo/plugin/client/ui";
import { Text, View } from "react-native";
import {
  displayPreferences,
  type DisplayMode,
  type MaxPerProject,
  type Preferences,
  type SortOrder,
} from "../shared/preferences";
import { getProviderVisual, getTerminalIcon, PREVIEW_PROVIDERS } from "./icons";

const SORT_ORDER_OPTIONS: readonly { label: string; value: SortOrder }[] = [
  { label: "按最近活跃排序（项目与工作区均最新置顶）", value: "activity" },
  { label: "项目按名称排序（工作区按最近活跃）", value: "name" },
];

const DISPLAY_MODE_OPTIONS: readonly { label: string; value: DisplayMode }[] = [
  { label: "按类型聚合（如 Antigravity 2）", value: "grouped" },
  { label: "每个对话和终端单独一个图标", value: "individual" },
];

const MAX_PER_PROJECT_OPTIONS: readonly { label: string; value: MaxPerProject }[] = [
  { label: "默认展示最近 5 个（超出折叠）", value: "5" },
  { label: "默认展示最近 10 个（超出折叠）", value: "10" },
  { label: "展示全部工作区", value: "all" },
];

export function DisplaySettingsScreen({ theme }: PluginSurfaceProps) {
  const settings = useSettings(displayPreferences);

  if (settings.status === "loading") {
    return <Loading />;
  }

  if (settings.status === "invalid" || settings.status === "error") {
    return (
      <SettingsSection title="显示设置">
        <SettingsCard>
          <SettingsAction
            label="无法加载设置"
            hint={settings.error}
            actionLabel={settings.status === "invalid" ? "恢复默认" : "重试"}
            onPress={() => {
              if (settings.status === "invalid") {
                void settings.reset();
              } else {
                void settings.reload();
              }
            }}
          />
        </SettingsCard>
      </SettingsSection>
    );
  }

  const update = (patch: Partial<Preferences>) => {
    void settings.save({ ...settings.values, ...patch }, settings.revision);
  };

  return (
    <>
      <SettingsSection title="侧边栏视图">
        <SettingsCard>
          <SettingsSelect
            label="排序方式"
            hint="默认将最近活跃的项目与正在运行/刚发言的工作区自动排在最前面。"
            value={settings.values.sortOrder}
            options={SORT_ORDER_OPTIONS}
            disabled={settings.saving}
            onValueChange={(sortOrder) => update({ sortOrder })}
          />
          <SettingsSwitch
            label="顶部显示「正在运行」区"
            hint="在项目列表最上方置顶展示正在运行和等待审批的对话，方便一键直达。"
            value={settings.values.showRunningSection}
            disabled={settings.saving}
            onValueChange={(showRunningSection) => update({ showRunningSection })}
          />
          <SettingsSelect
            label="每个项目默认展示数量"
            hint="工作区较多时自动折叠较早的工作区，搜索时自动展开全部匹配项。"
            value={settings.values.maxWorkspacesPerProject}
            options={MAX_PER_PROJECT_OPTIONS}
            disabled={settings.saving}
            onValueChange={(maxWorkspacesPerProject) =>
              update({ maxWorkspacesPerProject })
            }
          />
          <SettingsSwitch
            label="自动隐藏空项目"
            hint="没有工作区的项目默认收起到底部提示栏，需要时可一键展开。"
            value={settings.values.hideEmptyProjects}
            disabled={settings.saving}
            onValueChange={(hideEmptyProjects) => update({ hideEmptyProjects })}
          />
          <SettingsSwitch
            label="显示最近活跃时间"
            hint="在主机名和分支右侧显示相对时间（如 刚刚、5m、2h、3d）。"
            value={settings.values.showRelativeTime}
            disabled={settings.saving}
            onValueChange={(showRelativeTime) => update({ showRelativeTime })}
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title="图标显示">
        <SettingsCard>
          <SettingsSwitch
            label="彩色品牌图标"
            hint="使用各 Provider 与终端的彩色品牌图标；关闭后改为跟随状态的单色图标。"
            value={settings.values.colorIcons}
            disabled={settings.saving}
            onValueChange={(colorIcons) => update({ colorIcons })}
          />
          <SettingsSelect
            label="图标排列方式"
            hint="选择按 Provider 合并计数，或每个对话/终端各占一个独立图标。"
            value={settings.values.displayMode}
            options={DISPLAY_MODE_OPTIONS}
            disabled={settings.saving}
            onValueChange={(displayMode) => update({ displayMode })}
          />
          <SettingsSwitch
            label="数量为 1 时也显示数字"
            hint="聚合模式下，只有 1 个对话或终端时也在图标旁显示数字 1。"
            value={settings.values.showSingleCount}
            disabled={settings.saving || settings.values.displayMode !== "grouped"}
            onValueChange={(showSingleCount) => update({ showSingleCount })}
          />
          <SettingsSwitch
            label="按状态着色指示"
            hint="用颜色区分运行中、待审批、刚完成和出错的对话状态。"
            value={settings.values.colorByStatus}
            disabled={settings.saving}
            onValueChange={(colorByStatus) => update({ colorByStatus })}
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title="显示内容">
        <SettingsCard>
          <SettingsSwitch
            label="显示对话图标"
            hint="在每个工作区下方展示该工作区内的对话 Provider 图标。"
            value={settings.values.showConversations}
            disabled={settings.saving}
            onValueChange={(showConversations) => update({ showConversations })}
          />
          <SettingsSwitch
            label="显示终端图标"
            hint="在每个工作区下方展示该工作区内打开的终端图标与数量。"
            value={settings.values.showTerminals}
            disabled={settings.saving}
            onValueChange={(showTerminals) => update({ showTerminals })}
          />
          <SettingsSwitch
            label="包含已休眠对话"
            hint="展示当前进程已关闭（休眠）但未归档的工作区对话。"
            value={settings.values.includeClosed}
            disabled={settings.saving || !settings.values.showConversations}
            onValueChange={(includeClosed) => update({ includeClosed })}
          />
          <SettingsSwitch
            label="包含工作区脚本终端"
            hint="同时展示由 paseo.json 托管启动的服务脚本终端。"
            value={settings.values.includeScriptTerminals}
            disabled={settings.saving || !settings.values.showTerminals}
            onValueChange={(includeScriptTerminals) =>
              update({ includeScriptTerminals })
            }
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title="内置图标预览">
        <SettingsCard>
          <SettingsRow
            label="Provider 与终端图标映射"
            hint="预览会随上方「彩色品牌图标」开关实时变化。"
          >
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 6,
              }}
            >
              {PREVIEW_PROVIDERS.map((providerId) => {
                const visual = getProviderVisual(providerId, settings.values.colorIcons);
                return (
                  <View
                    key={providerId}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 6,
                      backgroundColor: theme.colors.surface2,
                    }}
                  >
                    <Icon icon={visual.icon} size={15} color={theme.colors.foreground} />
                    <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12 }}>
                      {visual.label}
                    </Text>
                  </View>
                );
              })}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 5,
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 6,
                  backgroundColor: theme.colors.surface2,
                }}
              >
                <Icon
                  icon={getTerminalIcon(settings.values.colorIcons, false)}
                  size={15}
                  color={theme.colors.foreground}
                />
                <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12 }}>
                  Terminal
                </Text>
              </View>
            </View>
          </SettingsRow>
        </SettingsCard>
      </SettingsSection>

      {settings.saveError ? (
        <SettingsSection title="错误">
          <SettingsCard>
            <SettingsRow label="保存设置失败" error={settings.saveError} />
          </SettingsCard>
        </SettingsSection>
      ) : null}
    </>
  );
}
