import { test } from '@playwright/test';

test.beforeAll('testing beforeall', async ({  }) => {
  console.log("We are in before all");
});

test.afterAll('testing afterall', async ({  }) => {
  console.log("We are in after all");
});

test.beforeEach('testing beforeeach', async ({  }) => {
  console.log("We are in before each");
});

test.afterEach('testing afterEach', async ({  }) => {
  console.log("We are in after each");
});

test('test1', async ({  }) => {
  console.log("We are in test1");
});

test('test2', async ({ }) => {
  console.log("We are in test2");
});

test('test3', async ({ }) => {
  console.log("We are in test3");
});

test('test4', async ({ }) => {
  console.log("We are in test4");
});