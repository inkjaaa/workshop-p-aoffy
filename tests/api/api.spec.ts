import { test, expect } from '@playwright/test';

test('case 9: GET /posts/1 → verify status 200 + fields', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  expect(response.status()).toBe(200);

  const data = await response.json();
  expect(data).toHaveProperty('id');
  expect(data).toHaveProperty('title');
  expect(data).toHaveProperty('body');

  expect(data.id).toBe(1);
});


test('case 10: POST /posts → verify status 201 + response has id', async ({ request }) => {
    const payload = {
      title: 'Update',
      body: 'Update ja eieiza 555+',
      userId: 1
    };

  const response = await request.post('https://jsonplaceholder.typicode.com/posts', { data: payload });
  expect(response.status()).toBe(201);

  const responseBody = await response.json();
  expect(responseBody).toHaveProperty('id');
});


test('case 11: GET /posts/9999 → verify status 404', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/9999');
  expect(response.status()).toBe(404);
});


test('case 12: GET /posts → verify response is array and length > 0', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts');
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(Array.isArray(responseBody)).toBeTruthy();
  expect(responseBody.length).toBeGreaterThan(0);
});


test('case 13.1: PUT /posts/1 → verify status 200 + updated data', async ({ request }) => {
  const payload = {
    id: 1,
      userId: 1,
      title: "Update",
      body: "Update ja eieiza 555+"
  }
    
  const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', { data: payload });
  expect(response.status()).toBe(200);
    
  const responseBody = await response.json();
    // expect(responseBody).toHaveProperty('id');
    // expect(responseBody).toHaveProperty('title');
    // expect(responseBody).toHaveProperty('body');
    // expect(responseBody).toHaveProperty('userId');
  expect(responseBody.id).toBe(payload.id);
  expect(responseBody.userId).toBe(payload.userId);    
  expect(responseBody.title).toBe(payload.title);
  expect(responseBody.body).toBe(payload.body);
});



test('case 13.2: DELETE /posts/1 → verify status 200', async ({ request }) => {
  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
  expect(response.status()).toBe(200);
});


