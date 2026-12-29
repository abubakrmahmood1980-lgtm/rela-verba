$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$winDir  = $PSScriptRoot
$appRoot = Split-Path -Parent $winDir
$rootDir = Split-Path -Parent $appRoot
$pngIcon = "$appRoot\icons\icon-192.png"
$icoFile = "$winDir\RELA.ico"
$outExe  = "$rootDir\RELA.exe"

# Convert RELA Union Jack PNG into a valid Windows ICO (PNG-in-ICO format supported by Windows Vista–11 & csc.exe)
$pngBytes = [System.IO.File]::ReadAllBytes($pngIcon)
$ms = New-Object System.IO.MemoryStream
$bw = New-Object System.IO.BinaryWriter($ms)
$bw.Write([UInt16]0)   # Reserved
$bw.Write([UInt16]1)   # Type: Icon
$bw.Write([UInt16]1)   # Count: 1 image
$bw.Write([byte]192)   # Width
$bw.Write([byte]192)   # Height
$bw.Write([byte]0)     # Color palette
$bw.Write([byte]0)     # Reserved
$bw.Write([UInt16]1)   # Color planes
$bw.Write([UInt16]32)  # Bits per pixel
$bw.Write([UInt32]$pngBytes.Length)
$bw.Write([UInt32]22)  # Offset to PNG data
$bw.Write($pngBytes)
$bw.Flush()
[System.IO.File]::WriteAllBytes($icoFile, $ms.ToArray())
$bw.Dispose(); $ms.Dispose()
Write-Host "Created Windows icon:" $icoFile

# Compile standalone silent GUI RELA.exe using Windows built-in C# compiler
$csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
& $csc /nologo /target:winexe /optimize+ "/win32icon:$icoFile" "/out:$outExe" /reference:System.Windows.Forms.dll /reference:System.Drawing.dll "$winDir\RelaWindowsLauncher.cs"
if ($LASTEXITCODE -ne 0) { throw "csc compile failed" }

Write-Host "SUCCESS! Compiled Windows Portrait Mobile App:" $outExe
