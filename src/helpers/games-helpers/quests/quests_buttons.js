import { ButtonBuilder, ButtonStyle } from 'discord.js';

export function createAddQuestButton() {
    const button = new ButtonBuilder()
        .setCustomId(`add_quest`)
        .setLabel('✏️ Add Quest')
        .setStyle(ButtonStyle.Primary);

    return button;
}