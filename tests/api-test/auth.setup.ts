import { test as setup } from '@playwright/test'
import fs from 'node:fs';

const authFile = '.auth/user.json'

const storageState = (accessToken: string) => ({
  cookies: [],
  origins: [{ origin: 'https://conduit.bondaracademy.com', localStorage: [{ name: 'jwtToken', value: accessToken }] }],
})


setup('authentication', async({page, request})=>{

    // console.log('Hi I am here -------------------------------------->')

    // await page.goto("https://conduit.bondaracademy.com");
    // await page.getByText('Sign in').click()
    // await page.getByRole('textbox', {name:"Email"}).fill(process.env.CONDUIT_EMAIL!)
    // await page.getByRole('textbox', {name: 'Password'}).fill(process.env.CONDUIT_PASSWORD!)
    // await page.getByRole('button').click()
    // await page.waitForResponse('*/**/api/tags')

    //await page.context().storageState({path:authFile})

    const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login',{
    data:{
      "user":{"email":process.env.CONDUIT_EMAIL, "password":process.env.CONDUIT_PASSWORD}
    }
    })

    const responseBody = await response.json()
    const accessToken = responseBody.user.token
    fs.mkdirSync('.auth', { recursive: true })
    fs.writeFileSync(authFile, JSON.stringify(storageState(accessToken)))

    process.env['ACCESS_TOKEN'] = accessToken
})