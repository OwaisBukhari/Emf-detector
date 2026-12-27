package com.s25ultra.emfhunter

import android.content.Context
import android.net.wifi.WifiManager

class WifiBluetoothScanner(private val context: Context) {
    private val wifiManager = context.applicationContext.getSystemService(Context.WIFI_SERVICE) as WifiManager

    fun getWifiInfo(): String {
        val wifiInfo = wifiManager.connectionInfo
        val ssid = wifiInfo.ssid ?: "Unknown SSID"
        val rssi = wifiInfo.rssi
        val ip = wifiInfo.ipAddress
        val ipString = String.format(
            "%d.%d.%d.%d",
            (ip and 0xff),
            (ip shr 8 and 0xff),
            (ip shr 16 and 0xff),
            (ip shr 24 and 0xff)
        )
        return "SSID: $ssid, IP: $ipString, RSSI: $rssi dBm"
    }
}
