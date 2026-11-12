USE poker_tracker;

SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE Sessions;
TRUNCATE TABLE Locations;
TRUNCATE TABLE Game_Types;

SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO Locations(name, is_online) VALUES
('ClubWPT Gold', TRUE),
('PokerNow', TRUE),
('VFW', FALSE),
('Home Game', FALSE);

INSERT INTO Game_Types(name, blinds) VALUES
('NLHE', '$0.25/$0.50'),
('NLHE', '$0.50/$1.00'),
('NLHE', '$1.00/$2.00'),
('PLO4', '$0.25/$0.50'),
('PLO4', '$0.50/$1.00'),
('PLO5', '$0.25/$0.50'),
('PLO5', '$0.50/$1.00'),
('DBBP', '$0.25/$0.50');

INSERT INTO Sessions(location_id, game_id, date, buy_in, cash_out) VALUES
(1, 1, '2026-11-01', 50.00, 125.50),  -- ClubWPT Gold, NLHE $0.25/$0.50
(4, 6, '2026-11-03', 100.00, 45.00),  -- Home Game, PLO5 $0.25/$0.50
(3, 3, '2026-11-05', 200.00, 540.00), -- VFW, NLHE $1.00/$2.00
(2, 4, '2026-11-08', 50.00, 0.00),    -- PokerNow, PLO4 $0.25/$0.50
(1, 2, '2026-11-09', 100.00, 100.00), -- ClubWPT Gold, NLHE $0.50/$1.00
(4, 8, '2026-11-11', 100.00, 310.25); -- Home Game, DBBP $0.25/$0.50