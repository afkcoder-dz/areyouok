//
//  NotificationManager.swift
//  areyouok
//
//  Created by Jamie Yuan on 22.04.26.
//

import Foundation
import UserNotifications


class NotificationManager {
    
    static let shared = NotificationManager()
    
    private init() {}
    
    // 请求通知权限
    func requestPermission() {
        
        UNUserNotificationCenter.current()
            .requestAuthorization(
                options: [.alert, .sound, .badge]
            ) { granted, error in
                
                print("通知权限:", granted)
                
                if let error = error {
                    print(error.localizedDescription)
                }
            }
    }
    
    // 创建每天固定提醒
    func scheduleDailyNotifications() {
        
        // 防止重复创建
        UNUserNotificationCenter.current()
            .removeAllPendingNotificationRequests()
        
        // 上午9点
        schedule(hour: 9, minute: 0, id: "morning-checkin")
        
        // 下午9点
        schedule(hour: 21, minute: 0, id: "night-checkin")
    }
    
    // 创建单个通知
    private func schedule(
        hour: Int,
        minute: Int,
        id: String
    ) {
        
        let content = UNMutableNotificationContent()
        
        content.title = "安全签到提醒"
        content.body = "请确认你当前安全 👍"
        content.sound = .default
        
        content.userInfo = [
            "target": "checkin"
        ]
        
        var date = DateComponents()
        
        date.hour = hour
        date.minute = minute
        
        let trigger = UNCalendarNotificationTrigger(
            dateMatching: date,
            repeats: true
        )
        
        let request = UNNotificationRequest(
            identifier: id,
            content: content,
            trigger: trigger
        )
        
        UNUserNotificationCenter.current()
            .add(request) { error in
                
                if let error = error {
                    print(error.localizedDescription)
                } else {
                    print("✅ 已创建通知:", id)
                }
            }
    }
}
