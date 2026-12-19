# AP Legal Space — Start Here (Hinglish)

Bhai, is ZIP mein app ka complete source hai. Pehle PC par local run karo; phir Google Drive OAuth set karo; uske baad same backend ko HTTPS par host karke Android APK banao.

## A. PC par local website chalao

1. ZIP extract karo. Folder ko `D:\aplegal` naam de sakte ho.
2. Node.js 26 LTS install karo: <https://nodejs.org/>. Install ke baad CMD band karke dobara kholo.
3. `D:\aplegal` folder ke andar `INSTALL.bat` par double-click karo. Ye `.env` file banayega aur packages install karega.
4. Installation complete ho to `START.bat` double-click karo.
5. Chrome mein `http://localhost:3000` open hoga. Pehla account create karo. Agar tumhe admin access chahiye, pehle `.env` mein `ADMIN_EMAIL=your-email@gmail.com` set karo; sirf usi exact email ko admin role milega.
6. Dashboard par client, case, task, calendar event aur test document add karke dekho.

Agar `npm install` fail hota hai, internet check karo aur error ka screenshot bhejo. Google Drive connect karne se pehle local storage fallback se UI aur records test kar sakte ho. Local mode ka matlab files isi PC ke server folder mein hongi, tumhare personal Google Drive mein nahi.

## B. Har lawyer ka apna Google Drive

1. Google Cloud Console kholo: <https://console.cloud.google.com/>.
2. Naya project banao, example `AP Legal Space`.
3. APIs & Services → Library → **Google Drive API** enable karo.
4. Google Auth Platform / OAuth consent setup mein app ka naam, support email aur audience configure karo. Gmail accounts ke liye usually External audience chahiye. Public users ke liye branding/privacy information aur Google verification ki zaroorat pad sakti hai.
5. OAuth Clients mein **Web application** client banao.
6. Local Authorized redirect URI ye add karo: `http://localhost:3000/api/drive/callback`.
7. Client ID aur Client Secret copy karo. Project ke `.env` mein ye 3 values set karo:
   - `GOOGLE_CLIENT_ID=...`
   - `GOOGLE_CLIENT_SECRET=...`
   - `GOOGLE_REDIRECT_URI=http://localhost:3000/api/drive/callback`
8. Server stop karke `START.bat` dobara chalao.
9. AP Legal Space → Settings → Connect Google Drive. Google ke official page par correct account choose karke permissions review karo.
10. Connect hone ke baad Documents mein test PDF upload karo. Us lawyer ke Drive mein `AP Legal Space` folder check karo.

**Google password app mein mat daalna.** Google consent page par hi authorization karna. Agar Unverified App warning aaye, public users ko bypass karne ko mat bolo; Google Cloud OAuth verification/testing setup resolve karo.

## C. PC aur mobile par same data

PC aur phone ko same records dikhane ke liye dono ko ek hi online backend URL use karna hoga. Localhost sirf usi PC ke liye hai. Agar phone par `localhost` daaloge to phone apne aap ko refer karega, tumhare PC ko nahi.

Public HTTPS hosting par Node server chalao, persistent database volume do, `.env` ke `APP_BASE_URL`, `GOOGLE_REDIRECT_URI` aur `APP_ORIGINS` update karo. Phir PC browser aur Android app dono mein wahi HTTPS URL use karo.

## Settings ka use

- Sign-in, account creation aur password change fields mein `Show` / `Hide` button diya gaya hai.
- Settings → App preferences mein Light/Dark/System appearance, default opening page, Compact layout aur Reduce motion choose kar sakte ho.
- Ye display preferences current browser ya phone par save hoti hain; dusre device par alag se set karni hongi.
- Settings mein profile, password update, Google Drive, AI provider, data export/backup aur server address controls bhi hain.

## D. APK banana

1. Android Studio + Android SDK Platform 35, Build-Tools aur Platform-Tools install karo (Capacitor 7 ke saath Android 6 / API 23 minimum target hai): <https://developer.android.com/studio>.
2. Ensure backend HTTPS par online hai. Android app mein sign-in screen ke Server URL field mein wahi backend URL do.
3. Project folder mein `BUILD-APK.bat` run karo.
4. Android Studio project khulega. **Build → Generate Signed Bundle / APK → APK** choose karo.
5. Release ke liye signing keystore banao aur safe backup rakho. Keystore/alias/password kisi ke saath share mat karna.
6. Signed APK ko `public\downloads\ap-legal-space.apk` mein copy karo.
7. Server restart karo. Homepage ke Download app button se Download Center khulega aur APK ready hone par actual version/size show hoga.

## E. Important

- Har lawyer ka Google Drive alag hoga; tumhara personal Drive unke documents store nahi karega.
- Client/case metadata app ke central database mein rahega for PC-mobile sync. Document files user ke own Drive mein rahenge.
- Free Drive quota Google Account ke shared quota se aata hai. Storage unlimited nahi.
- Public multi-device operation ko reliable online backend chahiye. Free hosting par sleep, limits aur data persistence risk ho sakta hai.
- Real client files se pehle backup, OAuth, account isolation aur security testing complete karo.
