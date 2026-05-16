//
//  CheckInViewModel.swift
//  areyouok
//
//  Created by Jamie Yuan on 25.04.26.
//
import Foundation
import Combine

class CheckInViewModel: ObservableObject {
    
    @Published var status = "正常"
    
    let userId = "Jamie"
    
    func checkIn() {
        
        // 上传签到时间
        CloudBaseManager.shared.updateCheckIn(userId: userId)
                
        status = "已确认 👍"
        
        print("用户已签到")
    }
}
