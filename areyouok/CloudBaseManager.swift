import Foundation

class CloudBaseManager {
    static let shared = CloudBaseManager()

    // 你的云函数访问地址  securityapp-dev-d4fek0ha1db0d06c-1426452396.ap-shanghai.app.tcloudbase.com
    let functionURL = "https://securityapp-dev-d4fek0ha1db0d06c-1426452396.ap-shanghai.app.tcloudbase.com/updateCheckIn"

    func updateCheckIn(userId: String) {
        let now =  Int64(Date.now.timeIntervalSince1970 * 1000)

        let deadline = now + 13 * 60 * 60 * 1000         //60 * 1000

        let body: [String: Any] = [
            "userId": userId,
            "last_checkin": now,
            "deadline": deadline,
            "alerting": false,
            "acknowledged": false,
            "lastAlertAt": 0
        ]

        guard let url = URL(string: functionURL) else { return }

        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.addValue("application/json", forHTTPHeaderField: "Content-Type")

        request.httpBody = try? JSONSerialization.data(withJSONObject: body)

        URLSession.shared.dataTask(with: request) { data, response, error in
            if let error = error {
                print("error:", error)
                return
            }
            print(request)
            print("签到成功！")
        }.resume()
    }
}
