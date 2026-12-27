package com.s25ultra.emfhunter

data class SweepItem(
    val id: String,
    val title: String,
    val category: String,
    var isChecked: Boolean = false,
    var notes: String = ""
)

object RoomSweepTemplates {
    fun getDefaultChecklist(): List<SweepItem> {
        return listOf(
            SweepItem("1", "Smoke Detectors & Alarms", "Ceiling"),
            SweepItem("2", "Air Conditioners & Vents", "Walls"),
            SweepItem("3", "TV & Entertainment Center", "Living Area"),
            SweepItem("4", "Alarm Clocks & Radios", "Bedside"),
            SweepItem("5", "Mirrors (2-Way Mirror Check)", "Bathroom/Bedroom"),
            SweepItem("6", "Picture Frames & Wall Hangings", "Walls"),
            SweepItem("7", "Desk Lamps & Power Strips", "Desk"),
            SweepItem("8", "Curtain Rods & Window Corners", "Windows")
        )
    }
}
