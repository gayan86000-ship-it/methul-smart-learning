# මෙතුල් Smart Learning

A mobile-first, single-student learning app prepared for Methul. It supports Grade 6 and Grade 7 and is designed to be installed on an Android phone as a Progressive Web App (PWA).

## Available in this version
- Personal welcome screen for Methul; no multi-student accounts
- Grade 6 and Grade 7 selection
- Mathematics, Science and English Language lessons in English
- Sinhala, History and ICT learning content in Sinhala
- Grade-specific sample lessons and interactive practice questions across eight subjects (not yet a complete official syllabus)
- Lesson completion tracking stored locally on the device
- Direct links to official Ministry of Education e-Thaksalawa course resources
- Daily quiz with randomized questions, subject-specific practice and a six-subject practice exam
- Quiz score history, printable progress report, downloadable JSON backup and validated backup restore
- PWA manifest, install prompt, app icon and offline cache

## Install on Android
1. Publish this repository using GitHub Pages (Settings → Pages → Deploy from a branch → main → /(root)).
2. Open the published HTTPS website in Google Chrome on the Android phone.
3. Tap **App Install** when it appears. If it does not appear, use Chrome's menu → **Install app** or **Add to Home screen**.

## Android APK build
A GitHub Actions workflow is configured to build a debug APK whenever the app files change on the main branch. It also supports manual runs from the repository's Actions tab. When a build succeeds, download the `methul-smart-learning-debug-apk` artifact from that workflow run. This is a debug/installable test build, not a Play Store release.

## Important
This is a working learning-app foundation, not yet a complete official Sri Lankan syllabus. The lessons currently included are sample learning material and should be expanded and checked against the current Grade 6 and Grade 7 curriculum. Progress is stored locally on the device; it does not yet sync to a parent phone. The app links to official e-Thaksalawa resources rather than copying or republishing their full content. The in-app lesson library is still sample content and is not yet a complete, independently verified Grade 6/7 syllabus. A verified past-paper archive, full coverage of all subjects and units, parent PIN/report access, cross-device cloud sync, and a verified live end-to-end AI tutor test remain outstanding. The AI tutor backend is configured separately; do not treat it as verified until its live endpoint is tested. The JSON backup can be downloaded from the progress report, stored or shared manually, and restored on this device using the Restore Backup control. Restoring replaces the current local progress history.

This project is independent of all Alawala Aluminium repositories.


English-medium subjects include IT and Civic Education for Grades 6 and 7.
