import { syntaxTree } from '@codemirror/language';
import { Decoration, ViewPlugin, WidgetType } from '@codemirror/view';
import { editorLivePreviewField, MarkdownRenderChild, Menu, Notice, Platform, Plugin, PluginSettingTab, Setting } from 'obsidian';
import { createNotulaObsidianPluginClass } from 'notula/obsidian';
import { loadSampledPiano } from './piano-sprite.js';
import { mountExportControl, renderExportSettings } from './export.js';

export default createNotulaObsidianPluginClass(Plugin, {
  MarkdownRenderChild,
  PluginSettingTab,
  Setting,
  loadSampledPiano,
  livePreview: { Decoration, ViewPlugin, WidgetType, editorLivePreviewField, syntaxTree },
  onMountBlock: ctx => mountExportControl(ctx, {
    Menu,
    isMobile: Platform.isMobile,
    notice: message => { new Notice(message); },
  }),
  onRenderSettings: renderExportSettings,
});
