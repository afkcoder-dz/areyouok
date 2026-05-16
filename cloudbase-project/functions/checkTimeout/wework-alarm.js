// wework-alarm.js
const axios = require('axios');

//// ---------- 配置信息 ----------
//const config = {
//    corpId: 'ww3ecab75264d613ac',      // 替换为实际值
//    corpSecret: 'KOVriQ0-OfwZ78QT20qRDZk16MGxgQcC4x9Sl1nwX0Y', // 替换为实际值
//    agentId: 1000002,          // 替换为实际的应用ID
//    alarmUserIds: ['Yxj'], // 报警接收人的UserID列表
//    // 可选：通过部门发送
//    // alarmPartyIds: ['PartyID1'],
//};
//
//// ---------- Token 缓存（关键！避免频繁请求）----------
//let tokenCache = {
//    value: null,
//    expiresAt: 0
//};
//
///**
// * 获取 access_token（带缓存，7200秒有效期）
// */
//async function getAccessToken() {
//    // 如果缓存有效，直接返回
//    const now = Date.now();
//    if (tokenCache.value && tokenCache.expiresAt > now) {
//        return tokenCache.value;
//    }
//
//    // 请求新 token
//    const url = `https://qyapi.weixin.qq.com/cgi-bin/gettoken?corpid=${config.corpId}&corpsecret=${config.corpSecret}`;
//
//    try {
//        const response = await axios.get(url);
//        const data = response.data;
//
//        if (data.errcode === 0) {
//            // 提前 200 秒刷新，避免临界问题
//            tokenCache = {
//                value: data.access_token,
//                expiresAt: now + (data.expires_in - 200) * 1000
//            };
//            console.log('Token获取成功，有效期:', data.expires_in, '秒');
//            return tokenCache.value;
//        } else {
//            throw new Error(`获取token失败: ${data.errmsg}`);
//        }
//    } catch (error) {
//        console.error('获取access_token失败:', error.message);
//        throw error;
//    }
//}
//
///**
// * 发送报警消息（核心接口）
// * @param {string|string[]} userIds - 接收人UserID，多个用|分隔或传数组
// * @param {string} content - 报警消息内容
// * @param {string} type - 消息类型，默认为'text'
// */
//async function sendAlarmMessage(userIds, content, type = 'text') {
//    // 处理userIds：数组转成|分隔的字符串
//    const touser = Array.isArray(userIds) ? userIds.join('|') : userIds;
//
//    if (!touser) {
//        throw new Error('请指定至少一个接收人');
//    }
//
//    // 获取有效的 access_token
//    const accessToken = await getAccessToken();
//
//    // 构建请求体（以文本消息为例）
//    let requestBody = {
//        touser: touser,
//        msgtype: type,
//        agentid: config.agentId,
//        text: {
//            content: content
//        },
//        // 安全设置：1表示保密消息，显示水印不可分享
//        safe: 1,
//        // 开启重复检查，避免短时间内重复推送相同内容
//        enable_duplicate_check: 1,
//        duplicate_check_interval: 1800
//    };
//
//    const url = `https://qyapi.weixin.qq.com/cgi-bin/message/send?access_token=${accessToken}`;
//
//    try {
//        const response = await axios.post(url, requestBody, {
//            headers: { 'Content-Type': 'application/json' }
//        });
//        const result = response.data;
//
//        if (result.errcode === 0) {
//            console.log(`消息发送成功，msgid: ${result.msgid}`);
//            // 如果有无效的接收人，记录下来
//            if (result.invaliduser) {
//                console.warn(`警告: 以下用户不存在或不在可见范围: ${result.invaliduser}`);
//            }
//            return { success: true, msgid: result.msgid, invaliduser: result.invaliduser };
//        } else {
//            console.error(`消息发送失败 [${result.errcode}]: ${result.errmsg}`);
//            return { success: false, errcode: result.errcode, errmsg: result.errmsg };
//        }
//    } catch (error) {
//        console.error('API调用异常:', error.message);
//        throw error;
//    }
//}
//
///**
// * 发送带链接的报警卡片（适合需要跳转处理的报警）
// */
//async function sendAlarmCard(userIds, title, description, url, btntxt = '查看详情') {
//    const accessToken = await getAccessToken();
//
//    const requestBody = {
//        touser: Array.isArray(userIds) ? userIds.join('|') : userIds,
//        msgtype: 'textcard',
//        agentid: config.agentId,
//        textcard: {
//            title: title,
//            description: description,
//            url: url,
//            btntxt: btntxt
//        }
//    };
//
//    const apiUrl = `https://qyapi.weixin.qq.com/cgi-bin/message/send?access_token=${accessToken}`;
//    const response = await axios.post(apiUrl, requestBody);
//    return response.data;
//}
//
//// ---------- 使用示例 ----------
//async function main() {
//    try {
//        // 示例1：发送普通文本报警
//        await sendAlarmMessage(
//            config.alarmUserIds,
//            `【紧急报警】服务器 CPU 使用率超过 90%\n时间：${new Date().toLocaleString()}\n请立即处理！`
//        );
//
//        // 示例2：发送卡片消息（适合需要点击处理的报警）
//        await sendAlarmCard(
//            config.alarmUserIds,
//            '⚠️ 系统告警',
//            `**告警级别**: 严重\n**告警内容**: 数据库连接池即将耗尽\n**当前连接数**: 95/100\n**发生时间**: ${new Date().toLocaleString()}`,
//            'https://your-monitor-system.com/alerts/12345',
//            '立即处理'
//        );
//    } catch (error) {
//        console.error('发送失败:', error);
//    }
//}
//
//// 执行
//main();
//
//module.exports = { getAccessToken, sendAlarmMessage, sendAlarmCard };


const webhookUrl = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=836fef65-59f8-4d5a-8a8c-85fcfddf401b';

async function sendAlarm(user) {

  const ackUrl = `https://securityapp-dev-d4fek0ha1db0d06c-1426452396.ap-shanghai.app.tcloudbase.com/ackAlert?userId=${user._id}`

  const content = `
# ⚠️ 安全告警

用户 <font color="warning">${user._id}</font>
超过12小时未签到。

[👉 点击解除警报](${ackUrl})
`

  await axios.post(webhookUrl, {
    msgtype: "markdown",
    markdown: {
      content
    }
  })

  console.log("企业微信告警发送成功")
}

module.exports = { sendAlarm };