import UIKit
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider
import React
import Firebase
import PushKit


@main
class AppDelegate: UIResponder, UIApplicationDelegate, PKPushRegistryDelegate {
   
  
  var window: UIWindow?
  var bridge: RCTBridge?
  
  var reactNativeDelegate: ReactNativeDelegate?
  var reactNativeFactory: RCTReactNativeFactory?
  var voipRegistry: PKPushRegistry?
  
  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    FirebaseApp.configure()
    
    //    RNVoipPushNotificationManager.voipRegistration()
    let registry = PKPushRegistry(queue: .main)
    registry.delegate = self
    registry.desiredPushTypes = [.voIP]
    self.voipRegistry = registry
    
     
    
    let delegate = ReactNativeDelegate()
    let factory = RCTReactNativeFactory(delegate: delegate)
    delegate.dependencyProvider = RCTAppDependencyProvider()
    
    reactNativeDelegate = delegate
    reactNativeFactory = factory
    
    window = UIWindow(frame: UIScreen.main.bounds)
    
    factory.startReactNative(
      withModuleName: "Zenify",
      in: window,
      launchOptions: launchOptions
    )
    
    return true
  }
  // MARK: - App Foreground
  func applicationWillEnterForeground(_ application: UIApplication) {
    NSLog("[Foreground]")
    
    
  }
  
  // MARK: - App Active
  func applicationDidBecomeActive(_ application: UIApplication) {
    NSLog("[Active]")
    
    
  }
  
  // MARK: - App Terminate
  func applicationWillTerminate(_ application: UIApplication) {
    NSLog("[terminate]")
    
    
    
    
    
  }
  public func pushRegistry(
    _ registry: PKPushRegistry,
    didUpdate credentials: PKPushCredentials,
    for type: PKPushType
  ) {
    NSLog("[pushRegistry] credentials")
    
  }

  public func pushRegistry(
    _ registry: PKPushRegistry,
    didInvalidatePushTokenFor type: PKPushType
  ) {
    // Optional: notify your server that this token is invalid
  }

  // iOS 11+/13+: with completion handler
  public func pushRegistry(
    _ registry: PKPushRegistry,
    didReceiveIncomingPushWith payload: PKPushPayload,
    for type: PKPushType,
    completion: @escaping () -> Void
  ) {
    NSLog("[pushRegistry] didReceiveIncomingPushWith")
 
  }

  // Older iOS: without completion handler (kept for compatibility)
  public func pushRegistry(
    _ registry: PKPushRegistry,
    didReceiveIncomingPushWith payload: PKPushPayload,
    for type: PKPushType
  ) {
    NSLog("[pushRegistry] didReceiveIncomingPushWith")
    
  }
  
}

class ReactNativeDelegate: RCTDefaultReactNativeFactoryDelegate {
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    self.bundleURL()
  }
  
  override func bundleURL() -> URL? {
#if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}
