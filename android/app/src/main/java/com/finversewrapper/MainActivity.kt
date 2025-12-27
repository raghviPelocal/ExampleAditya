package com.finversewrapper

import android.os.Bundle
import android.util.Log
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import com.google.android.gms.common.GooglePlayServicesNotAvailableException
import com.google.android.gms.common.GooglePlayServicesRepairableException
import com.google.android.gms.security.ProviderInstaller

class MainActivity : ReactActivity() {

  override fun getMainComponentName(): String = "finversewrapper"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)

    try {
      ProviderInstaller.installIfNeeded(this)
      Log.d("SecurityProvider", "Google Play Services security provider installed.")
    } catch (e: GooglePlayServicesRepairableException) {
      Log.e("SecurityProvider", "Google Play Services repairable exception: ${e.message}")
    } catch (e: GooglePlayServicesNotAvailableException) {
      Log.e("SecurityProvider", "Google Play Services not available: ${e.message}")
    } catch (e: Exception) {
      Log.e("SecurityProvider", "Unknown error installing security provider: ${e.message}")
    }
  }
}
