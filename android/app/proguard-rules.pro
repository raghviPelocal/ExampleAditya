############################################################
##  React-Native & Hermes
############################################################
-keep class com.facebook.** { *; }
-dontwarn com.facebook.**
-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.** { *; }
-dontwarn com.facebook.hermes.**

############################################################
##  React-Native bridge
############################################################
-keepclassmembers class * {
    @com.facebook.react.bridge.ReactMethod <methods>;
    @com.facebook.react.uimanager.ReactProp <methods>;
}
-keep class * extends com.facebook.react.bridge.ReactContextBaseJavaModule { *; }
-keep class * extends com.facebook.react.bridge.NativeModule { *; }
-keep interface com.facebook.react.bridge.** { *; }

############################################################
##  Custom native module
############################################################
-keep class com.finversewrapper.RootDetectionModule { *; }

############################################################
##  Networking / Env / Reflection
############################################################
-keep class okhttp3.** { *; }
-keep interface okhttp3.** { *; }
-dontwarn okhttp3.**
-keep class okio.** { *; }
-dontwarn okio.**
-keep class com.facebook.react.modules.network.** { *; }

-keep class com.reactnativeconfig.** { *; }
-dontwarn com.reactnativeconfig.**

# Retrofit/Gson (safe even if unused)
-keep class retrofit2.** { *; }
-dontwarn retrofit2.**
-keep class com.google.gson.** { *; }
-dontwarn com.google.gson.**

# Preserve all BuildConfig classes and their String constants  🔥  << NEW
-keep class **.BuildConfig { *; }
-keepnames class **.BuildConfig
-keepclassmembers class ** {
    public static final java.lang.String *;
}

############################################################
##  Log stripping
############################################################
-assumenosideeffects class android.util.Log {
    public static *** d(...);
    public static *** v(...);
    public static *** i(...);
    public static *** w(...);
    public static *** e(...);
}

############################################################
##  Attributes for reflection
############################################################
-keepattributes *Annotation*,Signature,Exceptions,InnerClasses,EnclosingMethod,SourceFile,LineNumberTable

############################################################
##  Silence misc warnings
############################################################
-dontwarn javax.annotation.**
-dontnote okhttp3.internal.platform.Platform
-dontwarn okio.**
