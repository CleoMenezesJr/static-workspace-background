import Adw from 'gi://Adw';
import { ExtensionPreferences } from
    'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class Preferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        const page = new Adw.PreferencesPage();
        const group = new Adw.PreferencesGroup({
            title: 'Workspace Animation',
        });
        const bounceRow = new Adw.SwitchRow({
            title: 'Enable bounce animation',
            subtitle: 'Add a bounce effect when switching workspaces',
        });
        settings.bind(
            'enable-bounce',
            bounceRow,
            'active',
            0
        );
        group.add(bounceRow);
        page.add(group);
        window.add(page);
    }
}