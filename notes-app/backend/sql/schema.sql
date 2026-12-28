CREATE TABLE notes (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    content TEXT
);

CREATE TABLE tags (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL 
   
);

CREATE TABLE tags_notes (
    note_id INT,
    tag_id INT,
    PRIMARY KEY (note_id, tag_id)
);

-- everythin is text
-- for tag, col name is unique