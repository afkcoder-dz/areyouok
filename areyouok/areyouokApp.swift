//
//  areyouokApp.swift
//  areyouok
//
//  Created by Jamie Yuan on 22.04.26.
//

import SwiftUI
import UserNotifications

    
@main
struct areyouokApp: App {

    init() {
        
        // 请求通知权限
        NotificationManager.shared.requestPermission()
               
        // 注册通知代理
        UNUserNotificationCenter.current().delegate = NotificationDelegate.shared
        
        // 创建每天提醒
        NotificationManager.shared.scheduleDailyNotifications()
        }
    
    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}
