package com.finversewrapper

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.Promise
import android.os.Build
import java.io.File
import java.util.Scanner

class RootDetectionModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "RootDetection"
    }

    @ReactMethod
    fun isDeviceRooted(promise: Promise) {
        try {
            val suspiciousPaths = arrayOf(
                "/system/app/Superuser.apk",
                "/sbin/su",
                "/system/bin/su",
                "/system/xbin/su",
                "/data/local/xbin/su",
                "/data/local/bin/su",
                "/system/sd/xbin/su",
                "/system/bin/failsafe/su",
                "/data/local/su",
                "/system/xbin/busybox",
                "/data/data/de.robv.android.xposed.installer",
                "/sbin/.magisk",
                "/data/adb/magisk",
                "/system/bin/.ext",
                "/system/xbin/daemonsu",
                "/su/bin"
            )

            for (path in suspiciousPaths) {
                if (File(path).exists()) {
                    promise.resolve(true)
                    return
                }
            }

            val tags = Build.TAGS
            if (tags != null && tags.contains("test-keys")) {
                promise.resolve(true)
                return
            }

            // Check for frida via memory maps
            if (detectFrida()) {
                promise.resolve(true)
                return
            }

            // Optional: also try shell-based frida check
            try {
                val process = Runtime.getRuntime().exec("which frida-server")
                val exitCode = process.waitFor()
                if (exitCode == 0) {
                    promise.resolve(true)
                    return
                }
            } catch (_: Exception) {
                // Do nothing, fallback on maps check is better
            }

            promise.resolve(false)
        } catch (e: Exception) {
            promise.reject("ROOT_CHECK_FAILED", e)
        }
    }

    private fun detectFrida(): Boolean {
        return try {
            val file = File("/proc/self/maps")
            if (file.exists()) {
                val scanner = Scanner(file)
                while (scanner.hasNextLine()) {
                    val line = scanner.nextLine()
                    if (line.contains("frida") || line.contains("gum-js-loop")) {
                        scanner.close()
                        return true
                    }
                }
                scanner.close()
            }
            false
        } catch (e: Exception) {
            false
        }
    }
}
