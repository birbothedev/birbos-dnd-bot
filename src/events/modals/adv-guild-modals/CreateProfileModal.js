import { ModalBuilder, TextInputBuilder, TextInputStyle, LabelBuilder } from "discord.js";

export function createPlayerProfileModal(){
    const playerProfileModal = new ModalBuilder()
        .setCustomId(`create_player_tav_profile`)
        .setTitle('Create Your Tavern Profile');
    
    // character name input field
    const playerDisplayerName = new TextInputBuilder()
        .setCustomId('display_name_input')
        .setStyle(TextInputStyle.Short)
        .setPlaceholder(`Enter text...`)
        .setMaxLength(60)
        .setMinLength(1)
        .setRequired(true);
    const playerDisplayerNameLabel = new LabelBuilder()
        .setLabel("Add your display name")
        .setDescription("The name that will be displayed on your tavern profile.")
        .setTextInputComponent(playerDisplayerName);

    // character background input field
    const bioInput = new TextInputBuilder()
        .setCustomId('profile_bio_input')
        .setStyle(TextInputStyle.Paragraph)
        .setPlaceholder(`Enter text. Max 500 characters.`)
        .setMaxLength(500)
        .setMinLength(1)
        .setRequired(false);
    const bioInputLabel = new LabelBuilder()
        .setLabel("Add a Bio")
        .setDescription(`Optionally add a short bio to be displayed on your tavern profile.`)
        .setTextInputComponent(bioInput);

    playerProfileModal.addLabelComponents(playerDisplayerNameLabel, bioInputLabel);

    return playerProfileModal;
}