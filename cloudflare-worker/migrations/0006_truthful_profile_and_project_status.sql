-- Safe additive content correction. Does not drop tables or delete records.
-- Correct legacy seed content that incorrectly described training as employment.
UPDATE cms_entries
SET title='CTTC Rayagada — Core Java Training',
    summary='Core Java technical training completed at CTTC Rayagada.',
    data_json=json_set(data_json, '$.role', 'Trainee', '$.status', 'Training', '$.type', 'Technical Training'),
    updated_at=CURRENT_TIMESTAMP
WHERE module_key='experience' AND slug='cttc-java-internship';
UPDATE cms_entries SET module_key='training', slug='cttc-core-java-training', updated_at=CURRENT_TIMESTAMP
WHERE module_key='experience' AND slug='cttc-java-internship';

UPDATE cms_entries
SET title='Guardian One Emergency Assistance System',
    summary='An emergency assistance concept combining an Android app, voice or button activation and a low-cost BLE wearable. Currently in development.',
    data_json=json_set(data_json, '$.category', 'Android / Emergency Assistance', '$.technologies', json('["Java","Android","Bluetooth Low Energy (BLE)"]'), '$.status', 'In Progress'),
    updated_at=CURRENT_TIMESTAMP
WHERE module_key='projects' AND slug='guardian-ai';

UPDATE cms_entries
SET summary='Completed digital college portal project for KIST, designed around college workflows and role-based access.',
    data_json=json_set(data_json, '$.status', 'Completed'),
    updated_at=CURRENT_TIMESTAMP
WHERE module_key='projects' AND slug='kist-digital-college';

UPDATE cms_entries
SET summary='Completed offline-first AI smart security system with live camera monitoring, local recognition workflows and event management.',
    data_json=json_set(data_json, '$.status', 'Completed'),
    updated_at=CURRENT_TIMESTAMP
WHERE module_key='projects' AND slug='intelligate-ai';

UPDATE cms_entries
SET summary='B.Tech Computer Science & Engineering student at KIST, expected to graduate in 2027. Building practical projects while strengthening Java and software fundamentals.',
    data_json=json_set(data_json, '$.headline', 'B.Tech CSE Student | Aspiring Java Full Stack Developer | Exploring Data Analytics', '$.availability', 'Open to fresher roles and paid internships'),
    updated_at=CURRENT_TIMESTAMP
WHERE module_key='profile' AND slug='hemanta-malik';

-- Keep only verified current skills in the core skills section.
UPDATE cms_entries SET title='Core Java', summary='Java fundamentals and programming practice.', data_json=json_set(data_json, '$.level', 'Beginner / Practicing', '$.category', 'Programming', '$.icon', '☕'), updated_at=CURRENT_TIMESTAMP WHERE module_key='skills' AND slug='java';
UPDATE cms_entries SET title='Python (Exploring)', summary='Listed as an exploration area, not an established professional skill.', data_json=json_set(data_json, '$.level', 'Exploring', '$.category', 'Programming'), updated_at=CURRENT_TIMESTAMP WHERE module_key='skills' AND slug='python';
UPDATE cms_entries SET title='SQL (Exploring)', summary='Listed as an exploration area, not an established professional skill.', data_json=json_set(data_json, '$.level', 'Exploring', '$.category', 'Database'), updated_at=CURRENT_TIMESTAMP WHERE module_key='skills' AND slug='sql';

INSERT INTO cms_entries(module_key,slug,title,summary,data_json,published,featured,sort_order) VALUES
('skills','oop-concepts','OOP Concepts','Object-oriented programming fundamentals.', '{"level":"Learning / Practicing","category":"Programming","icon":"◇"}',1,1,2),
('skills','basic-dsa','Basic Data Structures & Algorithms','Foundational data structures and algorithm concepts.', '{"level":"Fundamentals","category":"Computer Science","icon":"⌘"}',1,0,3),
('skills','operating-systems','Operating Systems','Core operating systems concepts.', '{"level":"Fundamentals","category":"Computer Science","icon":"▤"}',1,0,4),
('skills','ms-word','MS Word','Document creation and formatting.', '{"level":"Working knowledge","category":"Productivity","icon":"W"}',1,0,5),
('skills','ms-powerpoint','MS PowerPoint','Presentation creation and formatting.', '{"level":"Working knowledge","category":"Productivity","icon":"P"}',1,0,6)
ON CONFLICT(module_key,slug) DO NOTHING;
