const request = require('supertest');
const createApp = require('./app');

describe('API de tareas', () => {
  let app;
  beforeEach(() => {
    app = createApp();
  });

  test('GET /health responde ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('GET /api/tasks parte vacío', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.body).toEqual([]);
  });

  test('POST crea una tarea', async () => {
    const res = await request(app).post('/api/tasks').send({ title: ' Estudiar ' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 1, title: 'Estudiar', done: false });
  });

  test('POST sin título devuelve 400', async () => {
    const res = await request(app).post('/api/tasks').send({});
    expect(res.status).toBe(400);
  });

  test('PATCH alterna el estado de la tarea', async () => {
    await request(app).post('/api/tasks').send({ title: 'A' });
    const res = await request(app).patch('/api/tasks/1/toggle');
    expect(res.body.done).toBe(true);
  });

  test('PATCH de tarea inexistente devuelve 404', async () => {
    const res = await request(app).patch('/api/tasks/99/toggle');
    expect(res.status).toBe(404);
  });

  test('DELETE elimina la tarea', async () => {
    await request(app).post('/api/tasks').send({ title: 'A' });
    const del = await request(app).delete('/api/tasks/1');
    expect(del.status).toBe(204);
    const list = await request(app).get('/api/tasks');
    expect(list.body).toEqual([]);
  });

  test('DELETE de tarea inexistente devuelve 404', async () => {
    const res = await request(app).delete('/api/tasks/99');
    expect(res.status).toBe(404);
  });
});
