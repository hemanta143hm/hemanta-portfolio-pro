UPDATE cms_entries
SET data_json = json_set(
  data_json,
  '$.headline', 'B.Tech CSE Student | Aspiring Java Full Stack Developer',
  '$.location', 'Odisha, India',
  '$.email', 'malikhemanta297@gmail.com',
  '$.githubUrl', 'https://github.com/hemanta143hm',
  '$.linkedinUrl', 'https://www.linkedin.com/in/hemanta-malik-4bb512399/',
  '$.photoUrl', '/hemanta-portrait.webp',
  '$.availability', 'Open to internships & fresher opportunities'
), updated_at=CURRENT_TIMESTAMP
WHERE module_key='profile' AND slug='hemanta-malik';

INSERT INTO cms_entries(module_key,slug,title,summary,data_json,published,featured,sort_order)
VALUES
('skills','java','Core Java','Java fundamentals, OOP concepts and problem-solving practice.','{"level":"Learning / Practicing","category":"Programming"}',1,1,1),
('skills','python','Python','Python fundamentals for scripting and data analysis learning.','{"level":"Learning","category":"Programming"}',1,0,2),
('skills','sql','SQL & Databases','SQL basics and relational database concepts.','{"level":"Learning","category":"Database"}',1,0,3),
('education','btech-cse-kist','B.Tech Computer Science & Engineering','Konark Institute of Science and Technology (KIST), affiliated to BPUT.','{"institution":"Konark Institute of Science and Technology","university":"BPUT","status":"Pursuing"}',1,1,1),
('education','chse-science','Higher Secondary — Science','CHSE Odisha.','{"board":"CHSE Odisha","status":"Completed"}',1,0,2),
('certificates','add-your-certificate','Add Your Certificate','Demo entry — replace this with your actual certificate title, issuer, date and certificate URL.','{"issuer":"Add issuing organization","date":"YYYY-MM-DD","credentialUrl":"","imageUrl":"","demo":true}',0,0,1),
('achievements','google-cloud-skills','Google Cloud Skills Boost','Learning activities and hands-on cloud labs. Edit this entry to add verified achievements only.','{"organization":"Google Cloud Skills Boost","credentialUrl":"","demo":true}',0,0,1),
('blog','first-devlog','My Developer Journey','Demo article — edit or delete this entry and publish your own development updates.','{"date":"2026-11-23","readTime":"3 min","demo":true}',0,0,1)
ON CONFLICT(module_key,slug) DO NOTHING;
