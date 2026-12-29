$ErrorActionPreference = "Stop"

$sdk = "$env:LOCALAPPDATA\Android\Sdk"
$bt  = "$sdk\build-tools\36.0.0"
$jar = "$sdk\platforms\android-35\android.jar"

$appRoot = Split-Path -Parent $PSScriptRoot
$andDir  = $PSScriptRoot
$build   = "$andDir\build"
$resDir  = "$andDir\res"
$assets  = "$build\assets\www"
$outApk  = "$appRoot\RELA-Verba-Android.apk"

Remove-Item -Recurse -Force $build -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path "$resDir\mipmap-xxxhdpi", "$resDir\mipmap-xxhdpi", "$build\compiled", "$build\gen", "$build\classes", "$build\dex", $assets | Out-Null

# Copy launcher icons
Copy-Item "$appRoot\icons\icon-512.png" "$resDir\mipmap-xxxhdpi\ic_launcher.png" -Force
Copy-Item "$appRoot\icons\icon-192.png" "$resDir\mipmap-xxhdpi\ic_launcher.png" -Force

# Copy full offline web app + Barzan voice WAVs + Book MP3s + Images + DVD Video into APK assets/www
Copy-Item "$appRoot\index.html", "$appRoot\manifest.webmanifest" $assets -Force
Copy-Item -Recurse "$appRoot\css" "$assets\css" -Force
Copy-Item -Recurse "$appRoot\js" "$assets\js" -Force
Copy-Item -Recurse "$appRoot\icons" "$assets\icons" -Force
Copy-Item -Recurse "$appRoot\media" "$assets\media" -Force
Copy-Item -Recurse "$appRoot\media-barzan" "$assets\media-barzan" -Force

Write-Host "[1/6] Compiling resources with aapt2..."
& "$bt\aapt2.exe" compile --dir $resDir -o "$build\compiled\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }

Write-Host "[2/6] Linking resources & bundling offline assets (-0 mp3/wav/mp4)..."
& "$bt\aapt2.exe" link `
  -I $jar `
  --manifest "$andDir\AndroidManifest.xml" `
  -A "$build\assets" `
  -0 mp3 -0 wav -0 mp4 `
  --java "$build\gen" `
  -o "$build\unaligned.apk" `
  "$build\compiled\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

Write-Host "[3/6] Compiling Java source (Java 11 bytecode target)..."
$javaFiles = @(Get-ChildItem "$andDir\src", "$build\gen" -Recurse -Filter *.java | ForEach-Object { $_.FullName })
& javac --release 11 -classpath $jar -d "$build\classes" $javaFiles
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

Write-Host "[4/6] Converting bytecode to DEX with d8..."
$classFiles = @(Get-ChildItem "$build\classes" -Recurse -Filter *.class | ForEach-Object { $_.FullName })
& "$bt\d8.bat" --min-api 24 --lib $jar --output "$build\dex" $classFiles
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

Write-Host "[5/6] Packing classes.dex into APK & zipaligning..."
& jar uf "$build\unaligned.apk" -C "$build\dex" classes.dex
if ($LASTEXITCODE -ne 0) { throw "jar uf failed" }

& "$bt\zipalign.exe" -f -p 4 "$build\unaligned.apk" "$build\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

Write-Host "[6/6] Signing APK with apksigner..."
$ks = "$andDir\relaverba-release.keystore"
if (-not (Test-Path $ks)) {
  & keytool -genkeypair -v -keystore $ks -alias relaverba -keyalg RSA -keysize 2048 -validity 10000 -storepass relaverba2026 -keypass relaverba2026 -dname "CN=RELA Verba, OU=General English, O=Salahaddin University-Erbil, L=Erbil, C=IQ" | Out-Null
}
& "$bt\apksigner.bat" sign --ks $ks --ks-key-alias relaverba --ks-pass pass:relaverba2026 --key-pass pass:relaverba2026 --out $outApk "$build\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "apksigner failed" }

& "$bt\apksigner.bat" verify --verbose $outApk | Select-Object -First 6
$sizeMB = (Get-Item $outApk).Length / 1MB
Write-Host ("SUCCESS! Built & signed {0} ({1:N2} MB)" -f $outApk, $sizeMB)
