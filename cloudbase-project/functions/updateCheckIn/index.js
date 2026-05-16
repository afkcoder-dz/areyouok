const cloudbase = require('@cloudbase/node-sdk')

const app = cloudbase.init({
  env: process.env.ENV_ID
})

const db = app.database()

exports.main = async (event, context) => {
  try {
    const body = event.body ? JSON.parse(event.body) : event

    const {
      userId,
      last_checkin,
      deadline,
      alerting,
      acknowledged,
      lastAlertAt
    } = body

    if (!userId) {
      throw new Error("userId is required")
    }

    const res = await db.collection("users").doc(userId).set({
      last_checkin,
      deadline,
      alerting,
      acknowledged,
      lastAlertAt
    }, { merge: true })

    return {
      success: true,
      res
    }

  } catch (err) {
    console.error(err)
    return {
      success: false,
      error: err.message
    }
  }
}