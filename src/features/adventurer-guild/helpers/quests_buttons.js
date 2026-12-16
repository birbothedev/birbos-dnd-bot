import { ButtonBuilder, ButtonStyle } from 'discord.js';

export function createAddQuestButton() {
    const button = new ButtonBuilder()
        .setCustomId(`add_quest`)
        .setLabel('✏️ Add Quest')
        .setStyle(ButtonStyle.Primary);

    return button;
}

export function createCompleteQuestButton(questId){
    const button = new ButtonBuilder()
        .setCustomId(`complete_quest:${questId}`)
        .setLabel('✅ Complete Quest')
        .setStyle(ButtonStyle.Primary);

    return button;
}

export function createUnacceptQuestButton(questId){
    const button = new ButtonBuilder()
        .setCustomId(`delete_quest_from_profile:${questId}`)
        .setLabel('❌ Unaccept Quest')
        .setStyle(ButtonStyle.Secondary);

    return button;
}