import Database from "better-sqlite3";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const db = new Database(
    path.resolve(__dirname, "..", "databases", "campaigns-database.sqlite")
);

// write ahead logging, writes go into a separate file and are merged into the DB later (safer and prevents reads from blocking writes)
db.pragma("journal_mode = WAL");
db.pragma('foreign_keys = ON');

//table to store all campaigns
db.prepare(`
    CREATE TABLE IF NOT EXISTS campaigns (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    server_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    created_at INTEGER,
    is_active INTEGER DEFAULT 1
    )
`).run();

//table to store all player characters
db.prepare(`CREATE TABLE IF NOT EXISTS player_characters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    campaign_id INTEGER,
    user_id TEXT NOT NULL,
    username TEXT NOT NULL,
    character_name TEXT NOT NULL,
    character_level INTEGER NOT NULL,
    character_class TEXT NOT NULL,
    character_multiclass TEXT,
    character_race TEXT,
    character_backstory TEXT NOT NULL,
    strength INTEGER,
    dexterity INTEGER,
    constitution INTEGER,
    intelligence INTEGER,
    wisdom INTEGER,
    charisma INTEGER,
    health_points INTEGER,
    armor_class INTEGER,
    speed INTEGER,
    is_active INTEGER DEFAULT 1, 
    FOREIGN KEY (campaign_id) REFERENCES campaigns(id)
    )
`).run();

//table to store all npcs
db.prepare(`CREATE TABLE IF NOT EXISTS np_characters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    campaign_id INTEGER,
    user_id TEXT NOT NULL,
    username TEXT NOT NULL,
    character_name TEXT NOT NULL,
    character_level INTEGER NOT NULL,
    character_class TEXT NOT NULL,
    character_multiclass TEXT,
    character_race TEXT,
    character_backstory TEXT NOT NULL,
    strength INTEGER,
    dexterity INTEGER,
    constitution INTEGER,
    intelligence INTEGER,
    wisdom INTEGER,
    charisma INTEGER,
    health_points INTEGER,
    armor_class INTEGER,
    speed INTEGER,
    is_active INTEGER DEFAULT 1, 
    FOREIGN KEY (campaign_id) REFERENCES campaigns(id)
    )
`).run();

// table to store all session attendees
db.prepare(`CREATE TABLE IF NOT EXISTS session_attendees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id INTEGER NOT NULL,
    attending_character_id INTEGER,
    character_user_id INTEGER NOT NULL,
    unix_date_time INTEGER NOT NULL,
    FOREIGN KEY (session_id) REFERENCES session_scheduler(id)
    )
`).run();

// table to store all scheduled sessions
db.prepare(`CREATE TABLE IF NOT EXISTS session_scheduler (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    campaign_id INTEGER NOT NULL,
    dm_id TEXT NOT NULL,
    unix_date_time INTEGER NOT NULL,
    allowed_role_id INTEGER NOT NULL,
    session_description TEXT,
    scheduler_message_channel_id INTEGER,
    scheduler_message_id INTEGER,
    FOREIGN KEY (campaign_id) REFERENCES campaigns(id)
    )
`).run();

// profiles are per server, no need to store server ID in games tables
db.prepare(`CREATE TABLE IF NOT EXISTS player_tavern_profile (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    server_id TEXT NOT NULL,
    player_display_name TEXT NOT NULL,
    player_bio_description TEXT,
    gold_count INTEGER NOT NULL DEFAULT 0,
    xp_count INTEGER NOT NULL DEFAULT 0,
    player_level INTEGER NOT NULL DEFAULT 1, 
    quests_completed_count INTEGER NOT NULL DEFAULT 0,
    games_won_count INTEGER NOT NULL DEFAULT 0,
    total_games_lost_count INTEGER DEFAULT 0,
    duels_won_count INTEGER NOT NULL DEFAULT 0,
    total_duels_lost_count INTEGER DEFAULT 0,
    blackjack_games_won_count INTEGER DEFAULT 0
    )
`).run();

db.prepare(`CREATE TABLE IF NOT EXISTS player_inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    server_id TEXT NOT NULL,
    player_profile_id INTEGER NOT NULL,
    item_id INTEGER NOT NULL,
    FOREIGN KEY (player_profile_id) REFERENCES player_tavern_profile(id),
    FOREIGN KEY (item_id) REFERENCES all_items_table(id)
    )
`).run();

db.prepare(`CREATE TABLE IF NOT EXISTS player_quests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_profile_id INTEGER NOT NULL,
    quest_id INTEGER NOT NULL,
    is_completed INTEGER NOT NULL DEFAULT 0,
    is_active INTEGER NOT NULL DEFAULT 1,
    FOREIGN KEY (player_profile_id) REFERENCES player_tavern_profile(id),
    FOREIGN KEY (quest_id) REFERENCES quests_table(id)
    )
`).run();

db.prepare(`CREATE TABLE IF NOT EXISTS all_items_table (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    added_by_user_id TEXT NOT NULL,
    item_name TEXT NOT NULL,
    item_description TEXT NOT NULL,
    item_rarity TEXT NOT NULL,
    item_price INTEGER NOT NULL,
    is_consumable INTEGER NOT NULL,
    consumable_effects TEXT NOT NULL
    )
`).run();

// game outcome: 1 for player win, 2 for dealer win, 3 for tie
db.prepare(`CREATE TABLE IF NOT EXISTS quests_table (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    server_id TEXT NOT NULL,
    xp_reward INTEGER NOT NULL,
    gold_reward INTEGER NOT NULL,
    quest_name TEXT NOT NULL,
    quest_description TEXT NOT NULL,
    is_active INTEGER DEFAULT 1 
    )
`).run();

// game outcome: 1 for player win, 2 for dealer win, 3 for tie
db.prepare(`CREATE TABLE IF NOT EXISTS running_blackjack_games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    profile_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    current_bet_amount INTEGER NOT NULL,
    shuffled_deck TEXT,
    player_cards TEXT,
    dealer_cards TEXT,
    game_is_active INTEGER DEFAULT 1, 
    game_outcome INTEGER,
    FOREIGN KEY (profile_id) REFERENCES player_tavern_profile(id)
    )
`).run();

// db.prepare(`
//     ALTER TABLE running_blackjack_games
//     DROP COLUMN game_phase
// `).run();

// db.prepare(`
//     ALTER TABLE quests_table
//     ADD COLUMN gold_reward INTEGER NOT NULL
// `).run();

// db.prepare(`
//     ALTER TABLE quests_table
//     ADD COLUMN quest_description TEXT NOT NULL
// `).run();