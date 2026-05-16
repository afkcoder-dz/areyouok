const cloudbase = require('@cloudbase/node-sdk')

const app = cloudbase.init({
  env: process.env.ENV_ID
})

const db = app.database()

exports.main = async (event) => {

  const userId = event.queryStringParameters.userId

  if (!userId) {

    return {
      statusCode: 400,
      body: "missing userId"
    }
  }

  await db.collection("users")
    .doc(userId)
    .update({
      acknowledged: true
    })

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8"
    },
    body: `
      <!DOCTYPE html>
      <html lang="zh-CN">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>解除成功</title>
        </head>

        <body style="
          font-size:40px;
          padding:60px;
          text-align:center;
        ">
          ✅ 告警已解除
        </body>
      </html>
    `
  }
}