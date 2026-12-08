import { db } from "../../../database.js";

export function addBlackJackGameToDB(userId, profileId, currentBet, deck){
    const row = db.prepare(`
            INSERT INTO running_blackjack_games
            (profile_id, user_id, current_bet_amount, shuffled_deck)
            VALUES (?, ?, ?, ?)
            `).run(
                profileId, userId, currentBet, JSON.stringify(deck)
            );
    return row.changes;
}

export function checkForExistingBlackJackGame(userId, profileId){
    const game = db.prepare(`
        SELECT *
        FROM running_blackjack_games
        WHERE CAST(user_id AS INTEGER) = ? and profile_id = ? and game_is_active = 1
        `).get(userId, profileId);

    return game;
}

export function updateBlackJackDeckAfterDealingCards(gameId, userId, profileId, deck){
    const row = db.prepare(`
            UPDATE running_blackjack_games
            SET shuffled_deck = ?
            WHERE id = ? and user_id = ? and profile_id = ?
        `).run(JSON.stringify(deck), gameId, userId, profileId);
    return row.changes;
}

export function updateBlackJackGamePhase(gameId, userId, profileId, gamePhaseINT){
    const row = db.prepare(`
            UPDATE running_blackjack_games
            SET game_phase = ?
            WHERE id = ? and user_id = ? and profile_id = ?
        `).run(gamePhaseINT, gameId, userId, profileId);
    return row.changes;
}

export function updatePlayerBlackJackCards(gameId, userId, profileId,  cards){
    const row = db.prepare(`
            UPDATE running_blackjack_games
            SET player_cards = ?
            WHERE id = ? and user_id = ? and profile_id = ?
        `).run(JSON.stringify(cards), gameId, userId, profileId);
    return row.changes;
}

export function updateDealerBlackJackCards(gameId, userId, profileId,  cards){
    const row = db.prepare(`
            UPDATE running_blackjack_games
            SET dealer_cards = ?
            WHERE id = ? and user_id = ? and profile_id = ?
        `).run(JSON.stringify(cards), gameId, userId, profileId);
    return row.changes;
}

// outcome: 1 = player win, 2 = dealer win, 3 = tie
export function endBlackJackGame(gameId, userId, profileId, gameOutcomeINT, isActiveINT){
    const row = db.prepare(`
            UPDATE running_blackjack_games
            SET game_is_active = ?, game_outcome = ?
            WHERE id = ? and user_id = ? and profile_id = ?
        `).run(isActiveINT, gameOutcomeINT, gameId, userId, profileId);
    return row.changes;
}

export function updatePlayerBetAmount(gameId, userId, profileId, amount){
    const row = db.prepare(`
            UPDATE running_blackjack_games
            SET current_bet_amount = ?
            WHERE id = ? and user_id = ? and profile_id = ?
        `).run(amount, gameId, userId, profileId);
    return row.changes;
}