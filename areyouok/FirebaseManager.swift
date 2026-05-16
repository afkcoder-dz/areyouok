//
//  FirebaseManager.swift
//  areyouok
//
//  Created by Jamie Yuan on 25.04.26.
//

import Firebase
import FirebaseFirestore

class FirebaseManager {
    static let shared = FirebaseManager()
    
    let db = Firestore.firestore()
    
    func updateCheckIn(userId: String) {
        let now =  Int64(Date.now.timeIntervalSince1970 * 1000)

        let deadline = now + 12 * 60 * 60 * 1000

        db.collection("users").document(userId).setData([
            "last_checkin": now,
            "deadline": deadline,
            "status": "normal",
            "alerted": false
        ])
    }
}
