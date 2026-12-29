// RELA / Verba — Native iOS SwiftUI + WKWebView Wrapper (Xcode Ready)
// Also works instantaneously on iPhone/iPad via Safari -> "Add to Home Screen" from GitHub Pages!

import SwiftUI
import WebKit

@main
struct RelaVerbaApp: App {
    var body: some Scene {
        WindowGroup {
            RelaWebView()
                .ignoresSafeArea(.container, edges: .bottom)
                .preferredColorScheme(.light)
        }
    }
}

struct RelaWebView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        let webView = WKWebView(frame: .zero, configuration: config)
        webView.scrollView.contentInsetAdjustmentBehavior = .automatic
        if let localUrl = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "www") {
            webView.loadFileURL(localUrl, allowingReadAccessTo: localUrl.deletingLastPathComponent())
        } else if let remoteUrl = URL(string: "https://abubakrmahmood1980-lgtm.github.io/rela-verba/") {
            webView.load(URLRequest(url: remoteUrl))
        }
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}
