package com.s25ultra.emfhunter

import android.os.Bundle
import com.getcapacitor.BridgeActivity
import android.view.WindowManager

class MainActivity : BridgeActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Keep screen awake for continuous scanning on Samsung Galaxy S25 Ultra
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
    }
}
