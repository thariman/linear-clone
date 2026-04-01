CREATE TABLE IF NOT EXISTS issues (
  id SERIAL PRIMARY KEY,
  identifier VARCHAR(20) NOT NULL UNIQUE,
  title VARCHAR(500) NOT NULL,
  description TEXT DEFAULT '',
  status VARCHAR(50) NOT NULL DEFAULT 'Todo',
  priority VARCHAR(50) DEFAULT 'No priority',
  assignee VARCHAR(200) DEFAULT '',
  labels TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create a sequence for issue numbering
CREATE SEQUENCE IF NOT EXISTS issue_number_seq START WITH 1;

-- Insert seed data matching the Linear screenshots
INSERT INTO issues (identifier, title, status, priority, created_at) VALUES
  ('MCP-1', 'Get familiar with Linear', 'Todo', 'No priority', '2026-03-31T12:00:00Z'),
  ('MCP-2', 'Set up your teams', 'Todo', 'No priority', '2026-03-31T12:00:00Z'),
  ('MCP-3', 'Connect your tools', 'Todo', 'No priority', '2026-03-31T12:00:00Z'),
  ('MCP-4', 'Import your data', 'Todo', 'No priority', '2026-03-31T12:00:00Z');

-- Set the sequence to continue after seed data
SELECT setval('issue_number_seq', 4);
