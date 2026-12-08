import { ButtonBuilder, ButtonStyle, ContainerBuilder, SeparatorBuilder, SeparatorSpacingSize, TextDisplayBuilder, SectionBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder, ActionRowBuilder } from "discord.js";
import { getActivePlayerQuests, getServerQuestByQuestId } from "../../../data/db-commands/games-db/quests_commands.js";

export function createPlayerProfileComponent(profile, serverId){
    const playerProfileComponent = new ContainerBuilder()
        .addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(`## ◆ TAVERN PROFILE ◆\n\n`)
        )
        .addSeparatorComponents(
            new SeparatorBuilder()
                .setSpacing(SeparatorSpacingSize.Small)
            .setDivider(true)
        )

    playerProfileComponent.addSectionComponents(
        new SectionBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder().setContent(
                    `### ${profile.player_display_name} • Level ${profile.player_level}\n` +
                    `${profile.player_bio_description}`
                )
            )
            .setButtonAccessory(
                new ButtonBuilder()
                    .setCustomId(`player_information_edit:${profile.id}`)
                    .setLabel('Edit')
                    .setStyle(ButtonStyle.Secondary)
            )
    );

    playerProfileComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );

    playerProfileComponent.addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
            "### Player Inventory\n\n" +
            `Gold Pieces · **${profile.gold_count}gp**\n` +
            `Experience Points · **${profile.xp_count}xp**\n` +
            `Items · "****"\n` 
        )
    )

    playerProfileComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );

    playerProfileComponent.addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
            "### Player Statistics\n\n" +
            `Tavern Games Won: **${profile.games_won_count} games** / Tavern Games Lost: **${profile.games_won_count} games**\n` +
            `Quests Completed: **${profile.total_games_lost_count} quests** / Dueling Arena Victories: **${profile.duels_won_count} duels**\n` 
        )
    )

    playerProfileComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );

    const questList = getActivePlayerQuests(profile.id);

    if (questList.length >= 1){
        const options = []
        for (const quest of questList){
            const q = getServerQuestByQuestId(serverId, quest.quest_id);
            console.log(q);
            console.log(q.quest_name);
            console.log(q.id);
            const op = new StringSelectMenuOptionBuilder()
                .setLabel(`${q.quest_name}`)
                .setValue(`${q.id}`)
            
            options.push(op)
        }
        const dropdown = new StringSelectMenuBuilder()
            .setCustomId('quest_list_dropdown')
            .setPlaceholder('Select a quest...')
            .addOptions(options)
        
        playerProfileComponent.addTextDisplayComponents(
            new TextDisplayBuilder().setContent(
                '### 📜 Active Quests\nView a quest to remove from your list or mark as complete.\n**Note:** Discord will only display 25 quests at a time. Complete or Delete finished or unwanted quests to see more.'
            )
        );

        playerProfileComponent.addActionRowComponents(
            new ActionRowBuilder()
                .addComponents(dropdown)
        );
    } else {
        playerProfileComponent.addTextDisplayComponents(
            new TextDisplayBuilder().setContent(
                `### 📜 Active Quests\nPlease accept a quest from the Quest Board in the Adventurer's Guild before viewing here.`
            )
        );
    }


    return playerProfileComponent;
}