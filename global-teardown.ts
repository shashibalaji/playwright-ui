import { request, expect} from "@playwright/test"

async function globalTearDown(){
    const context = await request.newContext()
    const deleteArticleRequest = await context.delete(`https://conduit-api.bondaracademy.com/api/articles/${process.env.SLUGID}`, 
    {
    headers:{
      Authorization:`Token ${process.env.ACCESS_TOKEN}`
    }
  })
}

export default globalTearDown