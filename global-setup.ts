import { request, expect } from "@playwright/test"
import user from '../pw-practice-app/.auth/user.json'
import fs from 'node:fs';

const authFile = '.auth/user.json'

async function globalSetup() {
  
  const context = await request.newContext()
  const response = await context.post(
    "https://conduit-api.bondaracademy.com/api/users/login",
    {
      data: {
        user: {
          email: "abhirambalajinithya@gmail.com",
          password: "welcome123",
        },
      },
    },
  );

  const responseBody = await response.json();
  const accessToken = responseBody.user.token;
  user.origins[0].localStorage[0].value = accessToken
  fs.writeFileSync(authFile, JSON.stringify(user))
  

  const articleResponse = await context.post(
    "https://conduit-api.bondaracademy.com/api/articles",
    {
      data: {
        article: {
          tagList: [],
          title: `Global title ${Date.now()}`,
          description: "This is a test desc",
          body: "This is a test body",
        },
      },
      headers: {
        Authorization: `Token ${accessToken}`,
      },
    },
  );

  //expect(articleResponse.status()).toEqual(201);
    // Debug step: Print out what the backend complains about if it's not 201
  if (articleResponse.status() !== 201) {
    console.error("Validation Error Payload:", await articleResponse.json());
  }

  expect(articleResponse.status()).toEqual(201);
  const response1 = await articleResponse.json();
  const slugId = response1.article.slug;
  process.env["SLUGID"] = slugId;
  process.env["ACCESS_TOKEN"] = accessToken
}

export default globalSetup;