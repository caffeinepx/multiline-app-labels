import Pango from 'gi://Pango';

import {Extension, InjectionManager} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as AppDisplay from 'resource:///org/gnome/shell/ui/appDisplay.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

/**
 * Enable persistent multi-line wrapping on an AppViewItem's label.
 *
 * @param {AppDisplay.AppViewItem} item
 */
function applyMultiline(item) {
    if (!item?._expandTitleOnHover || !item.icon?.label)
        return;

    const {label} = item.icon;
    const {clutterText} = label;

    item.remove_transition('allocation');
    label.remove_transition('allocation');

    clutterText.set({
        line_wrap: true,
        line_wrap_mode: Pango.WrapMode.WORD_CHAR,
        ellipsize: Pango.EllipsizeMode.NONE,
    });
    item._expand = true;
}

/**
 * Restore stock single-line ellipsized label state on an AppViewItem.
 *
 * @param {AppDisplay.AppViewItem} item
 */
function resetMultiline(item) {
    if (!item?._expandTitleOnHover || !item.icon?.label)
        return;

    const {label} = item.icon;
    const {clutterText} = label;

    item.remove_transition('allocation');
    label.remove_transition('allocation');

    clutterText.set({
        line_wrap: false,
        line_wrap_mode: Pango.WrapMode.NONE,
        ellipsize: Pango.EllipsizeMode.END,
    });
    item.icon.clip_to_allocation = false;
    item._expand = false;
}

export default class MultiLineLabelsExtension extends Extension {
    enable() {
        this._injectionManager = new InjectionManager();

        this._injectionManager.overrideMethod(
            AppDisplay.AppViewItem.prototype,
            '_updateMultiline',
            () => function () {
                applyMultiline(this);
            }
        );

        this._injectionManager.overrideMethod(
            AppDisplay.AppIcon.prototype,
            '_init',
            originalMethod => function (...args) {
                originalMethod.call(this, ...args);
                applyMultiline(this);
            }
        );

        this._injectionManager.overrideMethod(
            AppDisplay.FolderIcon.prototype,
            '_init',
            originalMethod => function (...args) {
                originalMethod.call(this, ...args);
                applyMultiline(this);
            }
        );

        this._forEachAppViewItem(applyMultiline);
    }

    disable() {
        this._injectionManager?.clear();
        this._injectionManager = null;

        this._forEachAppViewItem(resetMultiline);
    }

    _forEachAppViewItem(callback) {
        const appDisplay = Main.overview._overview?.controls?.appDisplay;
        if (!appDisplay)
            return;

        for (const item of appDisplay.getAllItems()) {
            callback(item);

            if (item instanceof AppDisplay.FolderIcon && item.view) {
                for (const childItem of item.view.getAllItems())
                    callback(childItem);
            }
        }
    }
}
