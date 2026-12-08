import { db } from "../../../database.js";

// amount can be a positive or negative number to add or subtract
export function updatePlayerGoldCount(userId, serverId, amount){
    const row = db.prepare(`
            UPDATE player_tavern_profile
            SET gold_count = gold_count + ?
            WHERE user_id = ? and server_id = ?
        `).run(amount, userId, serverId);
    
    return row.changes;
}

export function updatePlayerGamesWonCount(userId, serverId, amount){
    const row = db.prepare(`
            UPDATE player_tavern_profile
            SET games_won_count = games_won_count + ?
            WHERE user_id = ? and server_id = ?
        `).run(amount, userId, serverId);
    
    return row.changes;
}

export function updatePlayerGamesLostCount(userId, serverId, amount){
    const row = db.prepare(`
            UPDATE player_tavern_profile
            SET total_games_lost_count = total_games_lost_count + ?
            WHERE user_id = ? and server_id = ?
        `).run(amount, userId, serverId);
    
    return row.changes;
}

export function updatePlayerBlackJackGamesWonCount(userId, serverId, amount){
    const row = db.prepare(`
            UPDATE player_tavern_profile
            SET blackjack_games_won_count = blackjack_games_won_count + ?
            WHERE user_id = ? and server_id = ?
        `).run(amount, userId, serverId);
    
    return row.changes;
}