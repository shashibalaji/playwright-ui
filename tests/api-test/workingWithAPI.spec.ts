import { test, expect, request } from "@playwright/test";
import tags from '../../test-data/tags.json'

test.beforeEach(async ({ page }) => {
  // await page.route(
  //   "*/**/api/tags",
  //   async (route) => {
  //     await route.fulfill({
  //       body: JSON.stringify(tags)
  //     })
  //   },
  // );

  // await page.route('*/**/api/articles*', async route =>{
  //   const response = await route.fetch()
  //   const responseBody = await response.json()
  //   responseBody.articles[0].title = "This is a test title"
  //   responseBody.articles[0].description ="This is a description"

  //   await route.fulfill({
  //     body: JSON.stringify(responseBody)
  //   })
  // })

  await page.goto("https://conduit.bondaracademy.com");
});

test.skip("has title", async ({ page }) => {
  // await page.waitForTimeout(10000)
  // await page.waitForResponse('**/api/tags');
   await expect(page.locator(".tag-list .tag-default.tag-pill")).toContainText(["Test", "Playwright", "AI"])
  // await expect(page.locator(".navbar-brand")).toHaveText("conduit");

  await expect(page.locator('app-article-list h1').first()).toContainText('This is a test title')
  await expect(page.locator('app-article-list p').first()).toContainText('This is a description')
});

test('create article', async({page, request})=>{

  // await page.getByText('Sign in').click()
  // await page.getByRole('textbox', {name:"Email"}).fill(process.env.CONDUIT_EMAIL!)
  // await page.getByRole('textbox', {name: 'Password'}).fill(process.env.CONDUIT_PASSWORD!)
  // await page.getByRole('button').click()

  await page.getByText('New Article').click()
  await page.getByRole('textbox', {name:'Article Title'}).fill('Playwright is awesome')
  await page.getByRole('textbox', {name: 'What\'s this article about?'}).fill('About the playwright')
  await page.getByRole('textbox', {name:'Write your article (in markdown)'}).fill('We like to sue playwright for automation')
  await page.getByRole('button', {name:'Publish Article'}).click()
  const articleResponse = await page.waitForResponse('*/**/api/articles/')
  const articleResponseBody = await articleResponse.json()
  const slugId = articleResponseBody.article.slug

  await expect(page.locator('.article-page h1')).toContainText('Playwright is awesome')
  await page.getByText('Home').click()
  await page.getByText('Global Feed').click()

  await expect(page.locator('app-article-list h1').first()).toContainText('Playwright is awesome')

  const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login',{
    data:{
      "user":{"email":process.env.CONDUIT_EMAIL, "password":process.env.CONDUIT_PASSWORD}
    }
  })

  const responseBody = await response.json()
  const accessToken = responseBody.user.token

  const deleteArticleRequest = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`, 
    {
    headers:{
      Authorization:`Token ${accessToken}`
    }
  }
  )

  expect(deleteArticleRequest.status()).toEqual(204)
})

test('create article 1', async({page, request})=>{

  // await page.getByText('Sign in').click()
  // await page.getByRole('textbox', {name:"Email"}).fill(process.env.CONDUIT_EMAIL!)
  // await page.getByRole('textbox', {name: 'Password'}).fill(process.env.CONDUIT_PASSWORD!)
  // await page.getByRole('button').click()

  await page.getByText('New Article').click()
  await page.getByRole('textbox', {name:'Article Title'}).fill('Playwright is awesome')
  await page.getByRole('textbox', {name: 'What\'s this article about?'}).fill('About the playwright')
  await page.getByRole('textbox', {name:'Write your article (in markdown)'}).fill('We like to sue playwright for automation')
  await page.getByRole('button', {name:'Publish Article'}).click()
  const articleResponse = await page.waitForResponse('*/**/api/articles/')
  const articleResponseBody = await articleResponse.json()
  const slugId = articleResponseBody.article.slug

  await expect(page.locator('.article-page h1')).toContainText('Playwright is awesome')
  await page.getByText('Home').click()
  await page.getByText('Global Feed').click()

  //await expect(page.locator('app-article-list h1').first()).toContainText('Playwright is awesome')

//   const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login',
//   //   {
//   //   data:{
//   //     "user":{"email":process.env.CONDUIT_EMAIL, "password":process.env.CONDUIT_PASSWORD}
//   //   }
//   // }
// )

  // const responseBody = await response.json()
  // const accessToken = responseBody.user.token

  const deleteArticleRequest = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`, 
  //   {
  //   headers:{
  //     Authorization:`Token ${accessToken}`
  //   }
  // }
)

  expect(deleteArticleRequest.status()).toEqual(204)
})
