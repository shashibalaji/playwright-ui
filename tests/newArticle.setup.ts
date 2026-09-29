import {test as setup, expect} from '@playwright/test'

setup('create new article', async({request}) => {

 const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login',{
    data:{
      "user":{"email":process.env.CONDUIT_EMAIL, "password":process.env.CONDUIT_PASSWORD}
    }
  })

  const responseBody = await response.json()
  const accessToken = responseBody.user.token

    const articleResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles', {
        data:{
            "article":{
                "tagList":[],
                "title":"Likes test article",
                "description":"This is a test desc",
                "body":"This is a test body"
            }
        },
      headers:{
      Authorization:`Token ${accessToken}`
    }

    })

    expect(articleResponse.status()).toEqual(201)
    const response1 = await articleResponse.json()
    const slugId = response1.article.slug
    process.env['SLUGID'] = slugId
})