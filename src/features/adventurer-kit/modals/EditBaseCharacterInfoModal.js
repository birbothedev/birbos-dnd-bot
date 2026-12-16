import { ModalBuilder, TextInputBuilder, TextInputStyle, LabelBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder } from "discord.js";

export function createEditBaseCharacterInfoModal(characterId){
    const editBaseCharacterInfoModal = new ModalBuilder()
        .setCustomId(`edit_character_base_info_modal:${characterId}`)
        .setTitle('Edit Backstory');

    const characterNameInput = new TextInputBuilder()
        .setCustomId(`character_edit_name_input`)
        .setStyle(TextInputStyle.Short)
        .setPlaceholder(`Enter a name...`)
        .setMaxLength(50)
        .setMinLength(1)
        .setRequired(false);
    const characterNameInputLabel = new LabelBuilder()
        .setLabel("Edit your Character's Name")
        .setDescription('Leave blank if no change.')
        .setTextInputComponent(characterNameInput);

    const options = []
    for (let i = 0; i < 21; i++){
        const level = new StringSelectMenuOptionBuilder()
            .setLabel(`${i}`)
            .setValue(`${i}`);
        
        options.push(level);
    }

    const selectLevelMenu = new StringSelectMenuBuilder()
    .setCustomId('character_edit_level_input')
    .setPlaceholder('Select...')
    .setRequired(false)
    .addOptions(options);
    const selectLevelMenuLabel = new LabelBuilder()
    .setLabel(`Edit your Character's Total Level`)
    .setDescription('Leave blank if no change.')
    .setStringSelectMenuComponent(selectLevelMenu);

    const characterRaceInput = new TextInputBuilder()
        .setCustomId(`character_edit_race_input`)
        .setStyle(TextInputStyle.Short)
        .setPlaceholder(`Enter a race...`)
        .setMaxLength(50)
        .setMinLength(1)
        .setRequired(false);
    const characterRaceInputLabel = new LabelBuilder()
        .setLabel("Edit your Character's Race")
        .setDescription('Leave blank if no change.')
        .setTextInputComponent(characterRaceInput);

    const selectClassMenu = new StringSelectMenuBuilder()
    .setCustomId('character_edit_class_input')
    .setPlaceholder('Select...')
    .setRequired(false)
    .addOptions(
        new StringSelectMenuOptionBuilder().setLabel('Artificer').setValue('artificer').setEmoji('⚙️'),
        new StringSelectMenuOptionBuilder().setLabel('Barbarian').setValue('barbarian').setEmoji('⚔️'),
        new StringSelectMenuOptionBuilder().setLabel('Bard').setValue('bard').setEmoji('🎼'),
        new StringSelectMenuOptionBuilder().setLabel('Cleric').setValue('cleric').setEmoji('✨'),
        new StringSelectMenuOptionBuilder().setLabel('Druid').setValue('druid').setEmoji('🍃'),
        new StringSelectMenuOptionBuilder().setLabel('Fighter').setValue('fighter').setEmoji('🗡️'),
        new StringSelectMenuOptionBuilder().setLabel('Monk').setValue('monk').setEmoji('🥋'),
        new StringSelectMenuOptionBuilder().setLabel('Paladin').setValue('paladin').setEmoji('🛡️'),
        new StringSelectMenuOptionBuilder().setLabel('Ranger').setValue('ranger').setEmoji('🏹'),
        new StringSelectMenuOptionBuilder().setLabel('Rogue').setValue('rogue').setEmoji('🗝️'),
        new StringSelectMenuOptionBuilder().setLabel('Sorcerer').setValue('sorcerer').setEmoji('🔥'),
        new StringSelectMenuOptionBuilder().setLabel('Warlock').setValue('warlock').setEmoji('🌀'),
        new StringSelectMenuOptionBuilder().setLabel('Wizard').setValue('wizard').setEmoji('🔮')
    );
    const selectClassMenuLabel = new LabelBuilder()
        .setLabel(`Edit your Character's Main Class`)
        .setDescription('Leave blank if no change.')
        .setStringSelectMenuComponent(selectClassMenu);

    editBaseCharacterInfoModal.addLabelComponents(characterNameInputLabel, selectLevelMenuLabel, characterRaceInputLabel, selectClassMenuLabel);

    return editBaseCharacterInfoModal;
}