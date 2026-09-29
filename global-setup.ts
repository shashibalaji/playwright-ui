import { request, expect } from "@playwright/test"
import fs from 'node:fs';

const authFile = '.auth/user.json'

const storageState = (accessToken: string) => ({
  cookies: [],
  origins: [{ origin: 'https://conduit.bondaracademy.com', localStorage: [{ name: 'jwtToken', value: accessToken }] }],
})

async function globalSetup() {
  
  const context = await request.newContext()
  const response = await context.post(
    "https://conduit-api.bondaracademy.com/api/users/login",
    {
      data: {
        user: {
          email: process.env.CONDUIT_EMAIL,
          password: process.env.CONDUIT_PASSWORD,
        },
      },
    },
  );

  const responseBody = await response.json();
  const accessToken = responseBody.user.token;
  fs.mkdirSync('.auth', { recursive: true })
  fs.writeFileSync(authFile, JSON.stringify(storageState(accessToken)))
  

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