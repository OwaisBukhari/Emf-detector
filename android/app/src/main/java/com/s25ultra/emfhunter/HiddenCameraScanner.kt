package com.s25ultra.emfhunter

import android.content.Context
import android.hardware.camera2.CameraCharacteristics
import android.hardware.camera2.CameraManager

class HiddenCameraScanner(private val context: Context) {
    private val cameraManager = context.getSystemService(Context.CAMERA_SERVICE) as CameraManager

    fun getCameraDetails(): List<String> {
        val cameraList = mutableListOf<String>()
        try {
            for (cameraId in cameraManager.cameraIdList) {
                val characteristics = cameraManager.getCameraCharacteristics(cameraId)
                val facing = characteristics.get(CameraCharacteristics.LENS_FACING)
                val facingStr = when (facing) {
                    CameraCharacteristics.LENS_FACING_FRONT -> "Front Camera"
                    CameraCharacteristics.LENS_FACING_BACK -> "Rear 200MP Ultra/Wide/Telephoto"
                    else -> "External Camera"
                }
                cameraList.add("ID: $cameraId ($facingStr)")
            }
        } catch (e: Exception) {
            cameraList.add("Error scanning cameras: ${e.localizedMessage}")
        }
        return cameraList
    }
}
