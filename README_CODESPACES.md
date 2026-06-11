# RozKhata - GitHub Codespaces Terminal Setup Guide

Aapne successfully saari files ko GitHub Codespaces me daal diya hai. Ab terminal open karen aur in commands ko **step by step** run karen. (Saari commands ek-ek karke copy aur paste karni hai).

Admob Ads, Firebase Notifications, Code aur Old mobile (minSdkVersion 24) support pehle se integrated hain!

### Step 1: Naya Terminal Open Karen
Purane terminal me error ho sakta hai, isliye **Terminal** window ko band kare (Trash bin icon dabaye) aur **Terminal > New Terminal** (Top menu se) open karen.

### Step 2: Sabhi Packages Install Karna
Root folder (RozKhata) me ye command chalayen:
```bash
npm install
```

### Step 3: APK Build Karna (Ek Single Command Se)
Aapko bar-bar `cd android` ya `chmod` karne ki zaroorat nahi hai. Humne ek single short command bana di hai jo UI sync, permissions, aur APK sab automatically bana degi.

Bas Terminal me (Root folder me rehte hue) ye command type kare aur Enter dabaye:
```bash
npm run build:apk
```

*Ye command thoda time (2 se 5 minute) le sakti hai. "BUILD SUCCESSFUL" likha aane ka wait karen.*
*Jab ban jayega toh APK is raste pe milega:*
`android/app/build/outputs/apk/debug/app-debug.apk` 
(Left sidebar me is path par jayen, uspe right click kare aur download pe click karen)

### Step 4: Play Store ke liye App Bundle (.aab) Banana
Jab aapko app **Google Play Store** par daalna ho, to ye aasan command dalen:
```bash
npm run build:aab
```
Ye Complete hone ke baad aapko AAB file yaha milegi:
`android/app/build/outputs/bundle/release/app-release.aab`


---

### Aapke Liye Pura Setup Already Kar Diya Gaya Hai:

1. **Admob Ads:**
   - App ID (`~8750158529`) setup ho gayi hai.
   - Banner Ads (`/6699921703`) Top aur navigation bar format me perfect tarike se lagaye hain.
   - Interstitial Ads (`/4107067867`) pages ke beech navigation/saving ke waqt set kiya gaya hai.
2. **Push Notifications (Free):** Firebase ki Push notifications pehle se set hain. Mobile login par OTP ki notification App Icon ke saath automatically trigger hogi (Backend Firebase function ke madhyam se).
3. **App Signing / Play Store:** Play Store me jab aap apni AAB file upload karenge, toh Play Console App Signing apne aap automatically aapki security key handle kar lega. Debug keys filhal safe format me chalengi.
4. **Old Mobile Support:** Application ko Android 7.0 (`minSdkVersion = 24`) format pe design kiya gaya hai, isliye lagbhag un sabhi purane mobiles me easily chalega.
5. **Support Email:** `shuvidhaseva@gmail.com` ko Terms and Conditions aur Privacy Policy page me safely update kar diya gaya hai.
6. **Design (UI):** Top Navigation Bar aur Bottom Tabs ka user interface ek proper Android utility app ki tarah set hai, aur Splash Screen par "MAKE IN INDIA" color profile ke sath hai.
