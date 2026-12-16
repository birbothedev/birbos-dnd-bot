import { ButtonBuilder, ButtonStyle } from 'discord.js';

export function createInitialBetButton() {
    const button = new ButtonBuilder()
        .setCustomId(`place_initial_bet_button`)
        .setLabel('💰 Place Initial Bet to Start Game')
        .setStyle(ButtonStyle.Success);

    
    return button;
}

export function createBetAmountButtons(amount){
    const button = new ButtonBuilder()
        .setCustomId(`set_bet_amount_button:${amount}`)
        .setLabel(`💰 Bet ${amount}gp`)
        .setStyle(ButtonStyle.Success);

    return button;
}

export function createHitButton(){
    const button = new ButtonBuilder()
        .setCustomId(`bj_hit_button`)
        .setLabel(`🃏 Hit`)
        .setStyle(ButtonStyle.Secondary);

    return button;
}
export function createStandButton(){
    const button = new ButtonBuilder()
        .setCustomId(`bj_stand_button`)
        .setLabel(`🛑 Stand`)
        .setStyle(ButtonStyle.Success);

    return button;
}
export function createDoubleDownButton(){
    const button = new ButtonBuilder()
        .setCustomId(`bj_double_down_button`)
        .setLabel(`💰 Double Down`)
        .setStyle(ButtonStyle.Danger);

    return button;
}

export function createPlayBJAgainButton(){
    const button = new ButtonBuilder()
        .setCustomId(`bj_play_again_button`)
        .setLabel(`Play Again`)
        .setStyle(ButtonStyle.Success);

    return button;
}