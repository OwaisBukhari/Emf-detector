# EMF Hunter Hidden Camera Detector Pro - GitHub & Android APK Build Guide

## Overview
This repository contains the complete frontend and Android Capacitor configuration for **EMF Hunter Hidden Camera Detector Pro**, custom-tailored for the **Samsung Galaxy S25 Ultra**.

## How to Build and Download the APK via GitHub Actions

1. **Push to GitHub**:
   - Create a new public or private repository on GitHub named `emfhunter-s25ultra`.
   - Push your code to the `main` branch:
     ```bash
     git init
     git add .
     git commit -m "Initial release: EMF Hunter S25 Ultra Pro"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/emfhunter-s25ultra.git
     git push -u origin main
     ```

2. **Automatic APK Compilation**:
   - Go to your repository on GitHub and click on the **Actions** tab.
   - You will see the workflow **Build Android APK** running automatically.
   - Once completed (approx. 2-3 minutes), click on the workflow run.
   - Scroll down to **Artifacts** and download **EMF-Hunter-S25Ultra-Debug-APK**.

3. **Install on Galaxy S25 Ultra**:
   - Extract/transfer the downloaded APK to your Samsung Galaxy S25 Ultra.
   - Tap to install (enable "Install from unknown sources" if prompted).
   - Enjoy full hardware sensor access: 200MP camera, magnetometer EMF, WiFi 7, Bluetooth 5.4, UWB, S-Pen checklist, and audio/voice alerts in English and Urdu!

## GitHub Pages Live Web App Link
- Enable GitHub Pages in your repository settings (`Settings > Pages > Build and deployment > Source: GitHub Actions` or `main / root`).
- Your web application will be live instantly for any browser!
