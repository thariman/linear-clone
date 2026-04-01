import { Router, Request, Response } from 'express';
import pool from '../db';

const router = Router();

// GET /api/issues - List all issues
router.get('/', async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM issues ORDER BY id ASC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching issues:', err);
    res.status(500).json({ error: 'Failed to fetch issues' });
  }
});

// GET /api/issues/:id - Get single issue
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM issues WHERE id = $1',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Issue not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching issue:', err);
    res.status(500).json({ error: 'Failed to fetch issue' });
  }
});

// POST /api/issues - Create new issue
router.post('/', async (req: Request, res: Response) => {
  try {
    const { title, description, status, priority, assignee, labels } = req.body;
    const numResult = await pool.query("SELECT nextval('issue_number_seq')");
    const num = numResult.rows[0].nextval;
    const identifier = `MCP-${num}`;

    const result = await pool.query(
      `INSERT INTO issues (identifier, title, description, status, priority, assignee, labels)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        identifier,
        title,
        description || '',
        status || 'Backlog',
        priority || 'No priority',
        assignee || '',
        labels || [],
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating issue:', err);
    res.status(500).json({ error: 'Failed to create issue' });
  }
});

// PUT /api/issues/:id - Update issue
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { title, description, status, priority, assignee, labels } = req.body;
    const result = await pool.query(
      `UPDATE issues SET
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        status = COALESCE($3, status),
        priority = COALESCE($4, priority),
        assignee = COALESCE($5, assignee),
        labels = COALESCE($6, labels),
        updated_at = NOW()
       WHERE id = $7
       RETURNING *`,
      [title, description, status, priority, assignee, labels, req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Issue not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error updating issue:', err);
    res.status(500).json({ error: 'Failed to update issue' });
  }
});

// DELETE /api/issues/:id - Delete issue
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'DELETE FROM issues WHERE id = $1 RETURNING *',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Issue not found' });
      return;
    }
    res.json({ message: 'Issue deleted', issue: result.rows[0] });
  } catch (err) {
    console.error('Error deleting issue:', err);
    res.status(500).json({ error: 'Failed to delete issue' });
  }
});

export default router;
