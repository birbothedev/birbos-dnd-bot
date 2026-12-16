import { TextDisplayBuilder } from "discord.js";
import { getCharacterByCharacterID, updateCharacterBaseInfo } from "../../../../../data/db-commands/adventurer-kit/character_db_commands.js"
export default {
    customId: 'edit_character_base_info_modal:', 
    type: 'modal',
    async execute(interaction) {
        const userId = interaction.user.id;
        const characterId = interaction.customId.split(':')[1];
        let nameInput = interaction.fields.getTextInputValue('character_edit_name_input');
        let raceInput = interaction.fields.getTextInputValue('character_edit_race_input');
        let levelInput = interaction.fields.getStringSelectValues('character_edit_level_input');
        const classInput = interaction.fields.getStringSelectValues('character_edit_class_input')

            try {      

                const character = getCharacterByCharacterID(characterId, userId);

                if (levelInput.length < 1){
                    levelInput = character.character_level;
                }
                if (classInput.length < 1){
                    classInput = character.character_class;
                }
                if (nameInput.trim() === ''){
                    nameInput = character.character_name;
                }
                if (raceInput.trim() === ''){
                    raceInput = character.character_race;
                }

                const uppercaseClass = classInput[0].toUpperCase();

                updateCharacterBaseInfo(userId, characterId, nameInput, raceInput, levelInput, uppercaseClass);

                const confirmationMessage = `✅ Successfully updated your character's information!`

                await interaction.update({
                    components: [
                        new TextDisplayBuilder()
                            .setContent(confirmationMessage)
                    ]
                });
                
            } catch (error) {
                console.error("Modal submit error: ", error);

                await interaction.update({
                    components: [
                        new TextDisplayBuilder()
                            .setContent('❌ Something went wrong. Please wait a moment and try again!')
                    ]
                });
            }
    }
};