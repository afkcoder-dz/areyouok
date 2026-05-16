const cloudbase = require('@cloudbase/node-sdk')
const { sendAlarm } = require("./wework-alarm.js")

const app = cloudbase.init({
  env: process.env.ENV_ID
})

const db = app.database()

exports.main = async () => {

  const now = Date.now()
  const _ = db.command

  console.log("开始检查超时用户")

  // 查询所有已超时用户
  const snapshot = await db.collection("users")
    .where({
      deadline: _.lt(now),
      acknowledged: false
    })
    .get()

  console.log("超时人数:", snapshot.data.length)

  for (const user of snapshot.data) {

    await handleAlert(user)
  }

  return {
    message: "done",
    count: snapshot.data.length
  }
}

async function handleAlert(user) {

  const now = Date.now()

  // 第一次进入告警状态
  if (!user.alerting) {

    console.log("首次告警:", user._id)

    await db.collection("users")
      .doc(user._id)
      .update({
        alerting: true,
        lastAlertAt: now
      })

    await sendAlarm(user)

    return
  }

  // 已经告警过
  // 判断是否超过1小时

  const oneHour = 3600 * 1000     //60*1000

  if (now - user.lastAlertAt >= oneHour) {

    console.log("重复告警:", user._id)

    await db.collection("users")
      .doc(user._id)
      .update({
        lastAlertAt: now
      })

    await sendAlarm(user)
  }
}