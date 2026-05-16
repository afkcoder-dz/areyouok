//
//  ContentView.swift
//  areyouok
//
//  Created by Jamie Yuan on 22.04.26.
//

import SwiftUI

struct ContentView: View {
    
    @StateObject var vm = CheckInViewModel()
    
    var body: some View {
        
        VStack(spacing: 25) {
            
            Text("安全守护系统")
                .font(.largeTitle)
                .bold()
            
            Text("状态：\(vm.status)")
                .font(.title2)
            
            Button(action: {
                vm.checkIn()
            }) {
                Text("👍 我还好")
                    .frame(maxWidth: .infinity)
                    .padding()
                    .background(Color.green)
                    .foregroundColor(.white)
                    .cornerRadius(12)
            }
            
            Text("系统每12小时自动检测")
                .font(.footnote)
                .foregroundColor(.gray)
        }
        .padding()
    }
}

#Preview {
    ContentView()
}
