//
//  NotificationDelegate.swift
//  areyouok
//
//  Created by Jamie Yuan on 11.05.26.
//

import Foundation
import UserNotifications

class NotificationDelegate: NSObject, UNUserNotificationCenterDelegate {
    
    static let shared = NotificationDelegate()
    
    // App前台时也显示通知
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification
    ) async -> UNNotificationPresentationOptions {
        
        return [.banner, .sound]
    }
    
    // 点击通知
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse
    ) async {
        
        let userInfo = response.notification.request.content.userInfo
        
        if let target = userInfo["target"] as? String {
            
            if target == "checkin" {
                
                print("用户点击了签到通知")
                
                // 这里以后可以扩展
            }
        }
    }
}
