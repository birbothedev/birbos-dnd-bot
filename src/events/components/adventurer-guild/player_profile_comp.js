import { ButtonBuilder, ButtonStyle, ContainerBuilder, SeparatorBuilder, SeparatorSpacingSize, TextDisplayBuilder, SectionBuilder } from "discord.js";

export function createPlayerProfileComponent(profileId, playerName, playerLevel, playerBio, goldCount, xpCount, itemList, gamesWinsCount, questCount, duelWinsCount){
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
                    `### ${playerName} • Level ${playerLevel}\n` +
                    `${playerBio}`
                )
            )
            .setButtonAccessory(
                new ButtonBuilder()
                    .setCustomId(`player_information_edit:${profileId}`)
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
            `**Gold Pieces** · ${goldCount}gp\n` +
            `**Experience Points** · ${xpCount}xp\n` +
            `**Items** · ${itemList}\n` 
        )
    )

    playerProfileComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );

    playerProfileComponent.addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
            "### Player Statistics\n\n" +
            `**Tavern Games Won** · ${gamesWinsCount}\n` +
            `**Quests Completed** · ${questCount}\n` +
            `**Dueling Arena Victories** · ${duelWinsCount}\n` 
        )
    )

    playerProfileComponent.addSeparatorComponents(
        new SeparatorBuilder()
    );


    return playerProfileComponent;
}