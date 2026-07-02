import { test as setup } from '@playwright/test'
import user from '../../.auth/user.json'
import fs from 'node:fs';

const authFile = '.auth/user.json'


setup('authentication', async({page, request})=>{

    // console.log('Hi I am here -------------------------------------->')

    // await page.goto("https://conduit.bondaracademy.com");
    // await page.getByText('Sign in').click()
    // await page.getByRole('textbox', {name:"Email"}).fill('abhirambalajinithya@gmail.com')
    // await page.getByRole('textbox', {name: 'Password'}).fill('welcome123')
    // await page.getByRole('button').click()
    // await page.waitForResponse('*/**/api/tags')

    //await page.context().storageState({path:authFile})

    const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login',{
    data:{
      "user":{"email":"abhirambalajinithya@gmail.com", "password":"welcome123"}
    }
    })

    const responseBody = await response.json()
    const accessToken = responseBody.user.token
    console.log('access token ' +accessToken)
    user.origins[0].localStorage[0].value = accessToken
    fs.writeFileSync(authFile, JSON.stringify(user))

    process.env['ACCESS_TOKEN'] = accessToken
})