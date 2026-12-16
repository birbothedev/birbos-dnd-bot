import { ButtonBuilder, ButtonStyle } from 'discord.js';

export function createChangeActivityStatusButton(id) {
    const button = new ButtonBuilder()
        .setCustomId(`change_activity_status:${id}`)
        .setLabel('⇄ Manage Status')
        .setStyle(ButtonStyle.Secondary);

    return button;
}