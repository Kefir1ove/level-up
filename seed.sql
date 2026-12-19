-- Starting data for the LevelUp database.
-- Run after schema.sql: psql -U postgres -d levelup -f seed.sql
-- Image paths are relative to the public/ folder.

INSERT INTO news (title, category, published_at, text, image, alt) VALUES
('Battlefield 6 Joins Xbox Game Pass', 'Shooter', '2026-10-13',
 'Battlefield 6 arrives on Xbox Game Pass alongside its fifth season, bringing new multiplayer content, locations and vehicles.',
 'images/news-1.jpg', 'Battlefield 6'),

('Resident Evil Requiem Hits a Major Milestone', 'Horror', '2026-10-11',
 'Resident Evil Requiem has reached 8 million copies sold, showing the continued strength of Capcom''s iconic horror franchise.',
 'images/news-2.jpg', 'Resident Evil Requiem'),

('Phantom Blade Zero Shows New Gameplay', 'Action RPG', '2026-10-11',
 'New gameplay highlights fast martial-arts combat and atmospheric environments in the upcoming action RPG.',
 'images/news-3.jpg', 'Phantom Blade Zero'),

('Forza Horizon 6 Heads to PS5', 'Racing', '2026-10-09',
 'Forza Horizon 6 is expanding to PlayStation 5, continuing Xbox''s push to bring major franchises to more platforms.',
 'images/news-4.jpg', 'Forza Horizon 6'),

('Gears of War: E-Day Arrives', 'Shooter', '2026-10-06',
 'Gears of War: E-Day returns to the early days of the conflict with modern visuals and large-scale action.',
 'images/news-5.jpg', 'Gears of War E-Day'),

('Final Fantasy Resonance Gets a Release Trailer', 'RPG', '2026-10-05',
 'The new trailer shows the story, the party system and the release window of the upcoming role-playing game.',
 'images/news-6.jpg', 'Final Fantasy Resonance'),

('Castlevania: Belmont''s Curse Goes Gold', 'Action', '2026-10-04',
 'The development is finished and the gothic action game is ready for its launch on all major platforms.',
 'images/news-8.jpg', 'Castlevania: Belmont''s Curse'),

('Tenebris Somnia Demo Is Live', 'Horror', '2026-10-02',
 'Players can try the first chapter of the PC horror game for free before the full release.',
 'images/news-7.jpg', 'Tenebris Somnia'),

('Cyberpunk 2077 Still Draws New Players', 'RPG', '2026-10-01',
 'Years after its launch, Night City remains a popular destination for players who want a story-driven open-world shooter.',
 'images/cyberbug2077.jpg', 'Cyberpunk 2077'),

('The Witcher 3 Remains a Benchmark for Open-World RPGs', 'RPG', '2026-09-28',
 'Fans and developers still point to its side quests and characters as an example of how to build a living fantasy world.',
 'images/witcher.webp', 'The Witcher 3'),

('Elden Ring Keeps Its Community Busy', 'Action RPG', '2026-09-25',
 'Challenge runs, build guides and new discoveries keep the Lands Between active long after the first playthrough.',
 'images/eldenringnewbig.jpeg', 'Elden Ring'),

('Hogwarts Legacy Fans Return to the Castle', 'Adventure', '2026-09-22',
 'Exploring the castle, learning spells and finishing collections still gives players plenty to do in the wizarding world.',
 'images/hogwarts.jpg', 'Hogwarts Legacy');
