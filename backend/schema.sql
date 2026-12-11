CREATE DATABASE IF NOT EXISTS poker_tracker;
USE poker_tracker;

CREATE TABLE Locations (
	location_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    is_online BOOLEAN NOT NULL
);

CREATE TABLE Game_Types (
	game_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    blinds VARCHAR(255) NOT NULL
);

CREATE TABLE Sessions (
	session_id INT AUTO_INCREMENT PRIMARY KEY,
    location_id INT NOT NULL,
    game_id INT NOT NULL,
    date DATE NOT NULL,
    buy_in DECIMAL(10, 2) NOT NULL,
    cash_out DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (location_id) REFERENCES Locations(location_id),
    FOREIGN KEY (game_id) REFERENCES Game_Types(game_id)
);


CREATE INDEX idx_date ON Sessions(date);

CREATE INDEX idx_location_date ON Sessions(location_id, date);

CREATE INDEX idx_game_date ON Sessions(game_id, date);

CREATE INDEX idx_location_game_date ON Sessions(location_id, game_id, date);