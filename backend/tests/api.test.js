const request = require('supertest');
const fs = require('fs').promises;
const path = require('path');
const app = require('../server');

const TASKS_FILE = path.join(__dirname, '../tasks.json');

describe('Task API', () => {
  beforeEach(async () => {
    await fs.writeFile(TASKS_FILE, '[]');
    app.locals.tasks = [];
  });

  afterAll(async () => {
    await fs.unlink(TASKS_FILE).catch(() => {});
  });

  test('GET /tasks returns empty array initially', async () => {
    const res = await request(app).get('/tasks');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('POST /tasks creates a task', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'Test Task' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe('Test Task');
    expect(res.body.completed).toBe(false);
  });

  test('PATCH /tasks/:id toggles completed', async () => {
    const postRes = await request(app)
      .post('/tasks')
      .send({ title: 'Toggle Task' });
    const id = postRes.body.id;

    const toggleRes = await request(app).patch(`/tasks/${id}`);
    expect(toggleRes.status).toBe(200);
    expect(toggleRes.body.completed).toBe(true);
  });

  test('PATCH /tasks/:id edits title', async () => {
    const postRes = await request(app)
      .post('/tasks')
      .send({ title: 'Old Title' });
    const id = postRes.body.id;

    const editRes = await request(app)
      .patch(`/tasks/${id}`)
      .send({ title: 'New Title' });
    expect(editRes.status).toBe(200);
    expect(editRes.body.title).toBe('New Title');
  });

  test('DELETE /tasks/:id deletes task', async () => {
    const postRes = await request(app)
      .post('/tasks')
      .send({ title: 'Delete Task' });
    const id = postRes.body.id;

    const deleteRes = await request(app).delete(`/tasks/${id}`);
    expect(deleteRes.status).toBe(204);

    const getRes = await request(app).get('/tasks');
    expect(getRes.body).not.toContainEqual(expect.objectContaining({ id }));
  });

  test('persistence after restart', async () => {
    // Create task
    const postRes = await request(app)
      .post('/tasks')
      .send({ title: 'Persistent Task' });
    expect(postRes.status).toBe(201);

    // Check persisted
    const data = await fs.readFile(TASKS_FILE, 'utf8');
    expect(JSON.parse(data)).toHaveLength(1);
  });
});
