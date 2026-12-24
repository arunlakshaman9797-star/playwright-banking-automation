
const { test, expect } = require('@playwright/test');
require('dotenv').config();

const { bankingData } = require('../data/bankingData');

test.describe('Mock API Tests @api', () => {

  let apiContext;

  test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
      baseURL: process.env.API_BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json'
      }
    });
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('GET - Verify post details @api', async () => {

    const response = await apiContext.get(
      `/posts/${bankingData.api.postId}`
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(bankingData.api.postId);
    expect(responseBody.userId).toBe(1);
    expect(responseBody.title).toBeTruthy();
  });

  test('POST - Create a mock test record @api', async () => {

    const response = await apiContext.post('/posts', {
      data: bankingData.api.newPost
    });

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.title).toBe(
      bankingData.api.newPost.title
    );

    expect(responseBody.body).toBe(
      bankingData.api.newPost.body
    );

    expect(responseBody.userId).toBe(1);
  });

  test('pUT - Update a mock test record @api', async()=>{
    const response =await apiContext.put(`/posts/${bankingData.api.postId}`, {
      data: bankingData.api.updatePost
    });
    expect(response.status()).toBe(200);

    const responseBody=await response.json();
    expect(responseBody.title).toBe(bankingData.api.updatePost.title);
    expect(responseBody.body).toBe(bankingData.api.updatePost.body);
    expect(responseBody.userId).toBe(1);
  })

  test('DELETE - Delete a mock test record @api',async()=>{
    const response = await apiContext.delete('/posts/${bankingData.api.postId}');
    expect(response.status()).toBe(200);
  })

});
