INSERT INTO cms_entries(module_key,slug,title,summary,data_json,published,featured,sort_order)
VALUES
('profile','hemanta-malik','Hemanta Malik','Computer Science student focused on Java full-stack development, data analytics and AI.','{"headline":"Java Full Stack Developer aspirant","location":"Odisha, India","availability":"Open to opportunities"}',1,1,1),
('experience','cttc-java-internship','CTTC Java Internship','Java training and practical programming experience.','{"organization":"CTTC","role":"Java Intern","status":"Training / Internship"}',1,0,1),
('projects','guardian-ai','Guardian AI','Automatic emergency help system using voice command and live location sharing.','{"category":"AI / Android","technologies":["Java","Android","Firebase","Google Maps"],"githubUrl":"","liveUrl":""}',1,1,1),
('projects','intelligate-ai','IntelliGate AI','Offline-first visual intelligence and management platform.','{"category":"AI / Desktop","technologies":["Python","PySide6","OpenCV","SQLite"]}',1,1,2),
('projects','kist-digital-college','KIST Digital College','Dynamic digital college platform concept.','{"category":"Full Stack","technologies":["React","Java","Spring Boot","PostgreSQL"]}',1,1,3)
ON CONFLICT(module_key,slug) DO NOTHING;
