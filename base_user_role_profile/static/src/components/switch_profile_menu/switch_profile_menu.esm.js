/** @odoo-module **/

// Copyright 2023 ACSONE SA/NV
// License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

import {Component} from "@odoo/owl";
import {Dropdown} from "@web/core/dropdown/dropdown";
import {DropdownItem} from "@web/core/dropdown/dropdown_item";
import {registry} from "@web/core/registry";
import {useService} from "@web/core/utils/hooks";
import {session} from "@web/session";

export class SwitchProfileMenu extends Component {
    setup() {
        this.user = useService("user");
        this.orm = useService("orm");
        this.action = useService("action");
    }

    async changeProfile(profileId) {
        const action = await this.orm.call("res.users", "action_profile_change", [
            [this.user.userId],
            {
                profile_id: profileId,
            },
        ]);
        if (action) {
            this.action.doAction(action);
        }
    }

    get profiles() {
        return session.user_profiles?.allowed_profiles || [];
    }

    get currentProfile() {
        return session.user_profiles?.current_profile;
    }
}

SwitchProfileMenu.template = "base_user_role_profile.SwitchProfileMenu";
SwitchProfileMenu.components = {Dropdown, DropdownItem};

const systrayItem = {
    Component: SwitchProfileMenu,
    isDisplayed: (env) => {
        return (
            session.user_profiles &&
            session.user_profiles.allowed_profiles &&
            session.user_profiles.allowed_profiles.length > 1
        );
    },
};

registry.category("systray").add("switch_profile_menu", systrayItem, {sequence: 1});
