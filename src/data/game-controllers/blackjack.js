import { ActionRowBuilder, MessageFlags } from "discord.js";
import { blackJackGamePhasesComponent } from "../../events/components/game-components/blackjack_component.js";
import { checkForExistingBlackJackGame, endBlackJackGame, updateBlackJackDeckAfterDealingCards, updateDealerBlackJackCards } from "../db-commands/games-db/blackjack_commands.js";
import { updatePlayerBlackJackGamesWonCount, updatePlayerGamesLostCount, updatePlayerGamesWonCount, updatePlayerGoldCount } from "../db-commands/games-db/player_inv_stats_commands.js";
import { createPlayBJAgainButton } from "../../helpers/games-helpers/blackjack/blackjack_buttons.js";

const SUITS = ["♠", "♥", "♦", "♣"]
const RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"]

function shuffle(deck){
    let currentIndex = deck.length;

    while(currentIndex != 0){

        let randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        [deck[currentIndex], deck[randomIndex]] = 
            [deck[randomIndex], deck[currentIndex]];
    }
}

export function createAndShuffleDeck(){
    let deck = [];
    for (const suit of SUITS){
        for (const rank of RANKS){

            deck.push({ rank, suit });
        }
    }
    shuffle(deck);
    return deck;
}

export function calculateHandScore(hand){
    if (typeof hand === 'string'){
        hand = JSON.parse(hand);
    }
    
    let total = 0;
    let aces = 0;

    for (const card of hand){
        const value = card.rank;
        const suit = card.suit;

        if (value === 'A'){
            total += 11;
            aces += 1;
        } else if (value === 'J' || value === 'Q' || value === 'K'){
            total += 10;
        } else {
            total += parseInt(value);
        }
    }

    // change aces from being worth 11 points to worth 1 point if player is over 21
    while (total > 21 && aces >= 1){
        total -= 10;
        aces -= 1;
    }
    
    return total;
}

export function formatAndDisplayHand(hand, hideSecondCard = false){
    if (typeof hand === 'string'){
        hand = JSON.parse(hand);
    }

    let fixedHands = [];
    if (hideSecondCard && hand.length >= 2){
        fixedHands = [hand[0], { rank: '?', suit: '?' }];
    } else {
        for (const card of hand){
            fixedHands.push(card);
        }
    }

    const cards = fixedHands.map(card => {
        const value = card.rank;
        const suit = card.suit;

        return [
                "┌───────┐",
                `│${value.padEnd(7)}│`,
                `│   ${suit}   │`,
                `│${value.padStart(7)}│`,
                "└───────┘"
            ];
    });

    const rows = [];

    for (let i = 0; i < 5; i++) {
        rows.push(cards.map(card => card[i]).join(" "));
    }

    return rows.join("\n");
}

export function dealCards(deck, numCardsToDeal){
    let hand = [];
    for (let i=0; i < numCardsToDeal; i++){
        const card = deck.pop();
        hand.push(card);
    }

    return hand;
}

export function checkBlackJackWinConditions(playerScore, dealerScore){
    // conditions: 
    // 1 = player wins
    // 2 = dealer wins
    // 3 = tie
    let winCon = 0;

    switch (true) {
        case playerScore > 21 && dealerScore > 21:
            winCon = 3;
            break;
        case playerScore > 21 && dealerScore === 21:
            winCon = 2;
            break;
        case playerScore === 21 && dealerScore > 21:
            winCon = 1;
            break;
        case playerScore === 21 && dealerScore === 21:
            winCon = 3;
            break;
    }

    return winCon;

}

export async function deterimineDealerOutcome(interaction, userId, serverId, dealerScore, playerScore, playerProfile ){

    const currentGame = checkForExistingBlackJackGame(userId, playerProfile.id);
    const playerCards = JSON.parse(currentGame.player_cards);
    const dealerCards = JSON.parse(currentGame.dealer_cards);
    const deck = JSON.parse(currentGame.shuffled_deck);

    let component;
    const playAgainRow = new ActionRowBuilder()
        .addComponents(createPlayBJAgainButton());

    if (playerScore > 21 && dealerScore > 21){
        const formattedDealerHand = formatAndDisplayHand(dealerCards);
        const formattedPlayerCards = formatAndDisplayHand(playerCards);

        component = blackJackGamePhasesComponent(playerProfile.id, 3, formattedPlayerCards, formattedDealerHand, currentGame.current_bet_amount);

        blackJackGameOverResetFunctions(currentGame, userId, serverId, playerProfile, 3, 0);

        component.addActionRowComponents(playAgainRow);

        return await interaction.update({
                components: [component],
                flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
        });  
    }

    if (playerScore > 21 && dealerScore <= 21){
        const formattedDealerHand = formatAndDisplayHand(dealerCards);
        const formattedPlayerCards = formatAndDisplayHand(playerCards);

        component = blackJackGamePhasesComponent(playerProfile.id, 2, formattedPlayerCards, formattedDealerHand, currentGame.current_bet_amount);

        blackJackGameOverResetFunctions(currentGame, userId, serverId, playerProfile, 2, 0);

        component.addActionRowComponents(playAgainRow);

        return await interaction.update({
            components: [component],
            flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
        }); 
    }

    if (playerScore <= 21){

        while (dealerScore <= 17)  {
            const newCard = dealCards(deck, 1);
            updateBlackJackDeckAfterDealingCards(currentGame.id, userId, playerProfile.id, deck);

            dealerCards.push(newCard[0]);
            updateDealerBlackJackCards(currentGame.id, userId, playerProfile.id, dealerCards);

            dealerScore = calculateHandScore(de0.ActionRowBuilderalerCards);
        }

        if (dealerScore === 21 && playerScore < 21){
            const formattedDealerHand = formatAndDisplayHand(dealerCards);
            const formattedPlayerCards = formatAndDisplayHand(playerCards);

            component = blackJackGamePhasesComponent(playerProfile.id, 2, formattedPlayerCards, formattedDealerHand, currentGame.current_bet_amount);

            blackJackGameOverResetFunctions(currentGame, userId, serverId, playerProfile, 2, 0);

            component.addActionRowComponents(playAgainRow);

            return await interaction.update({
                components: [component],
                flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
            }); 
        }

        if (dealerScore === 21 && playerScore === 21){
            const formattedDealerHand = formatAndDisplayHand(dealerCards);
            const formattedPlayerCards = formatAndDisplayHand(playerCards);

            component = blackJackGamePhasesComponent(playerProfile.id, 3, formattedPlayerCards, formattedDealerHand, currentGame.current_bet_amount);

            blackJackGameOverResetFunctions(currentGame, userId, serverId, playerProfile, 3, 0);

            component.addActionRowComponents(playAgainRow);

            return await interaction.update({
                components: [component],
                flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
            }); 
        }

        if (dealerScore > 21 && playerScore < 21){
            const formattedDealerHand = formatAndDisplayHand(dealerCards);
            const formattedPlayerCards = formatAndDisplayHand(playerCards);

            component = blackJackGamePhasesComponent(playerProfile.id, 1, formattedPlayerCards, formattedDealerHand, currentGame.current_bet_amount);

            blackJackGameOverResetFunctions(currentGame, userId, serverId, playerProfile, 1, 0);

            component.addActionRowComponents(playAgainRow);

            return await interaction.update({
                components: [component],
                flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
            }); 
        }

        if (dealerScore > 21 && playerScore === 21){
            const formattedDealerHand = formatAndDisplayHand(dealerCards);
            const formattedPlayerCards = formatAndDisplayHand(playerCards);

            component = blackJackGamePhasesComponent(playerProfile.id, 1, formattedPlayerCards, formattedDealerHand, currentGame.current_bet_amount);

            blackJackGameOverResetFunctions(currentGame, userId, serverId, playerProfile, 1, 0);

            component.addActionRowComponents(playAgainRow);

            return await interaction.update({
                components: [component],
                flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
            }); 
        }

        // if dealer score and player score both less than 21
        const formattedDealerHand = formatAndDisplayHand(dealerCards);
        const formattedPlayerCards = formatAndDisplayHand(playerCards);

        const playerDifference = Math.max(0, 21 - playerScore);
        const dealerDifference = Math.max(0, 21 - dealerScore);

        if (playerDifference > dealerDifference){
            component = blackJackGamePhasesComponent(playerProfile.id, 2, formattedPlayerCards, formattedDealerHand, currentGame.current_bet_amount);

            blackJackGameOverResetFunctions(currentGame, userId, serverId, playerProfile, 2, 0);

            component.addActionRowComponents(playAgainRow);

            return await interaction.update({
                components: [component],
                flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
            }); 
        }

        if (playerDifference === dealerDifference){
            component = blackJackGamePhasesComponent(playerProfile.id, 3, formattedPlayerCards, formattedDealerHand, currentGame.current_bet_amount);

            blackJackGameOverResetFunctions(currentGame, userId, serverId, playerProfile, 3, 0);

            component.addActionRowComponents(playAgainRow);

            return await interaction.update({
                components: [component],
                flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
            }); 
        }

        component = blackJackGamePhasesComponent(playerProfile.id, 1, formattedPlayerCards, formattedDealerHand, currentGame.current_bet_amount);

        blackJackGameOverResetFunctions(currentGame, userId, serverId, playerProfile, 1, 0);

        component.addActionRowComponents(playAgainRow);

        return await interaction.update({
            components: [component],
            flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
        }); 
    }
}


export function blackJackGameOverResetFunctions(currentGame, userId, serverId, playerProfile, gameOutcomeINT, gameIsActiveINT){

    // update game status in DB
    endBlackJackGame(currentGame.id, userId, playerProfile.id, gameOutcomeINT, gameIsActiveINT);


    // game outcomes
    if (gameOutcomeINT === 1){
        // player win = double bet amount
        const bet = currentGame.current_bet_amount * 2;
        updatePlayerGoldCount(userId, serverId, bet);
        updatePlayerGamesWonCount(userId, serverId, 1);
        updatePlayerBlackJackGamesWonCount(userId, serverId, 1);
    }

    if (gameOutcomeINT === 2){
        // dealer win = lose bet amount
        const bet = currentGame.current_bet_amount * -1;
        updatePlayerGoldCount(userId, serverId, bet);
        updatePlayerGamesLostCount(userId, serverId, 1);
    }

    if (gameOutcomeINT === 3){
        // tie = keep bet amount
        updatePlayerGoldCount(userId, serverId, 0);
    }
}