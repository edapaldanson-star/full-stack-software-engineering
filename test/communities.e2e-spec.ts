import { before, after, it } from 'node:test';
import assert from 'node:assert/strict';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

let app: INestApplication;
let createdCommunity: any;

before(async () => {
  app = await NestFactory.create(AppModule);
  await app.init();

  const response = await request(app.getHttpServer())
    .post('/api/communities')
    .send({
      name: 'Automated Testing Community',
      description: 'A community created for automated tests',
      type: 'technology',
    })
    .expect(201);

  createdCommunity = response.body;
});

after(async () => {
  await app.close();
});

it('should create a valid community', async () => {
  const response = await request(app.getHttpServer())
    .post('/api/communities')
    .send({
      name: 'Test Developers',
      description: 'A community for developers',
      type: 'technology',
    })
    .expect(201);

  assert.ok(response.body.id);
  assert.equal(response.body.name, 'Test Developers');
  assert.ok(response.body.createdAt);
});

it('should reject invalid community data', async () => {
  await request(app.getHttpServer())
    .post('/api/communities')
    .send({
      name: '',
      description: 'Test description',
      type: 'technology',
    })
    .expect(400);
});

it('should search communities by name', async () => {
  const response = await request(app.getHttpServer())
    .get('/api/communities')
    .query({ search: 'Automated Testing' })
    .expect(200);

  assert.ok(
    response.body.some(
      (community: any) =>
        community.name === 'Automated Testing Community',
    ),
  );
});

it('should retrieve a community by ID', async () => {
  const response = await request(app.getHttpServer())
    .get(`/api/communities/${createdCommunity.id}`)
    .expect(200);

  assert.equal(response.body.id, createdCommunity.id);
  assert.equal(
    response.body.name,
    'Automated Testing Community',
  );
});

it('should return 404 when a community does not exist', async () => {
  await request(app.getHttpServer())
    .get('/api/communities/non-existent-id')
    .expect(404);
});