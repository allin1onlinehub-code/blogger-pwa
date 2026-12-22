ALL IN 1 NEWS Android APK project

यह अभी तैयार Android source project है; APK binary इस ZIP में नहीं है। APK GitHub Actions से build होगा।

GitHub repo: allin1onlinehub-code/blogger-pwa

1) ZIP को अपने कंप्यूटर में Extract करें।
2) अपने GitHub repo में root पर android-apk नाम का folder बनाएं।
3) इस ZIP के अंदर की सभी फाइलें android-apk folder में upload करें।
4) .github/workflows/build-android-apk.yml को repo के root वाले .github/workflows/ में रखें (अगर workflow folder मौजूद है तो उसमें जोड़ें)।
5) Commit changes करें।
6) GitHub > Actions > Build ALL IN 1 NEWS Android APK खोलें।
7) Run सफल होने पर run page के Artifacts में ALL-IN-1-NEWS-APK डाउनलोड करें।
8) ZIP खोलकर app-debug.apk फोन में भेजें और install करें।

App details:
- App name: ALL IN 1 NEWS
- Package: com.allin1news.app
- Website: https://allin1newslive.blogspot.com/
- WebView online app; इंटरनेट जरूरी है।
- यह debug APK है। Play Store पर publish करने के लिए अलग signed release build और privacy/data disclosures की जरूरत होगी।
- Android WebView app में PWA OneSignal push notifications अपने-आप नहीं जुड़तीं।
