plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
    id("app.cash.paparazzi")   // screenshots of the screens, drawn on the computer (src/test/.../ScreensTest.kt)
}

android {
    namespace = "family.faith.app"
    compileSdk = 35
    defaultConfig {
        applicationId = "family.faith.app"
        minSdk = 26
        targetSdk = 35
        // CI sets both from the run number, so every release is newer than the last
        // (Obtainium and Android compare them). Local builds stay 1 / 0.1.0.
        versionCode = (System.getenv("FAITH_VERSION_CODE") ?: "1").toInt()
        versionName = System.getenv("FAITH_VERSION_NAME") ?: "0.1.0"
    }
    // The one permanent release key (docs/android.md, "Signing key"). CI decodes the
    // FAITH_KEYSTORE_B64 secret to a file and sets FAITH_KEYSTORE. Without it, release
    // builds are signed with the debug key: they install, but can't update a signed one.
    signingConfigs {
        create("release") {
            val ks = System.getenv("FAITH_KEYSTORE")
            if (!ks.isNullOrBlank()) {
                storeFile = file(ks)
                storePassword = System.getenv("FAITH_KEYSTORE_PASSWORD")
                keyAlias = System.getenv("FAITH_KEY_ALIAS")?.takeIf { it.isNotBlank() } ?: "faith"
                keyPassword = System.getenv("FAITH_KEYSTORE_PASSWORD")
            }
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName(if (System.getenv("FAITH_KEYSTORE").isNullOrBlank()) "debug" else "release")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
    buildFeatures { compose = true }
}

dependencies {
    implementation(platform("androidx.compose:compose-bom:2025.04.01"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.activity:activity-compose:1.10.1")
    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.8.7")
    implementation("androidx.core:core-ktx:1.16.0")
    implementation("androidx.work:work-runtime-ktx:2.10.0")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2")
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20240303")
}
