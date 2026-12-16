import { TextDisplayBuilder } from "discord.js";
import { addPlayerTavernProfileToDB } from "../../../../../data/db-commands/adventurer-guild/player_profile_db_commands.js";

export default {
    customId: 'create_player_tav_profile', 
    type: 'modal',
    async execute(interaction) {
        const userId = interaction.user.id;
        const nameInput = interaction.fields.getTextInputValue('display_name_input');
        const bioInput = interaction.fields.getTextInputValue('profile_bio_input');
        const serverId = interaction.guild.id;

            try {      

                const added = addPlayerTavernProfileToDB(userId,serverId,nameInput,bioInput);

                if (added <= 0){
                    return await interaction.update({
                        components: [
                            new TextDisplayBuilder()
                                .setContent('❌ Something went wrong. Please wait a moment and try again!')
                        ]
                    });
                }

                await interaction.update({
                    components: [
                        new TextDisplayBuilder()
                            .setContent(`✅ Successfully added **${nameInput}** to the database!`)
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