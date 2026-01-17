package com.awesomeproject

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.ReactApplicationContext

import com.arthenica.ffmpegkit.FFmpegKit
import com.arthenica.ffmpegkit.ReturnCode

class FFmpegModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "FFmpegModule"

    @ReactMethod
    fun execute(command: String, promise: Promise) {
        try {
            FFmpegKit.executeAsync(command) { session ->
                val returnCode = session.returnCode
                if (returnCode.isValueSuccess) {
                    promise.resolve("FFmpeg ran successfully!")
                } else {
                    promise.reject("FFMPEG_FAILED", "FFmpeg failed.")
                }
            }
        } catch (e: Exception) {
            promise.reject("FFMPEG_EXCEPTION", e.message)
        }
    }
}
