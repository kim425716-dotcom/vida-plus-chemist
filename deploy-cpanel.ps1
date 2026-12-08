param(
    [string]$FtpHost = "logictech.co.ke",
    [string]$FtpUsername,
    [string]$FtpPassword,
    [string]$RemoteDir = "/public_html/vidapluschemist",
    [string]$LocalDir = $PSScriptRoot
)

# ==============================================================================
# Vida Plus Chemist — Direct FTP Upload to cPanel
# ==============================================================================

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  Vida Plus Chemist — Direct cPanel FTP Uploader          " -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host ""

if ([string]::IsNullOrWhiteSpace($FtpUsername)) {
    $FtpUsername = Read-Host "Enter cPanel FTP Username"
}

if ([string]::IsNullOrWhiteSpace($FtpPassword)) {
    $securePass = Read-Host "Enter cPanel FTP Password" -AsSecureString
    $bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePass)
    $FtpPassword = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
}

if (-not (Test-Path $LocalDir)) {
    Write-Host "[!] Local directory not found: $LocalDir" -ForegroundColor Red
    exit 1
}

$cleanRemoteDir = $RemoteDir.Trim("/")

function Ensure-FtpDirectory([string]$dirPath) {
    try {
        $uri = "ftp://${FtpHost}/${dirPath}/"
        $req = [System.Net.FtpWebRequest]::Create($uri)
        $req.Credentials = New-Object System.Net.NetworkCredential($FtpUsername, $FtpPassword)
        $req.Method = [System.Net.WebRequestMethods+Ftp]::MakeDirectory
        $req.UseBinary = $true
        $req.KeepAlive = $false
        $resp = $req.GetResponse()
        $resp.Close()
        Write-Host "  [+] Created folder: $dirPath" -ForegroundColor DarkCyan
    } catch {
        # Directory may already exist
    }
}

function Send-FtpFile([string]$localFile, [string]$remoteFile) {
    $uri = "ftp://${FtpHost}/${remoteFile}"
    $req = [System.Net.FtpWebRequest]::Create($uri)
    $req.Credentials = New-Object System.Net.NetworkCredential($FtpUsername, $FtpPassword)
    $req.Method = [System.Net.WebRequestMethods+Ftp]::UploadFile
    $req.UseBinary = $true
    $req.KeepAlive = $false

    $content = [System.IO.File]::ReadAllBytes($localFile)
    $req.ContentLength = $content.Length
    $stream = $req.GetRequestStream()
    $stream.Write($content, 0, $content.Length)
    $stream.Close()
    $resp = $req.GetResponse()
    $resp.Close()
    Write-Host "  [OK] Uploaded: $remoteFile" -ForegroundColor Green
}

Write-Host "Connecting to ftp://${FtpHost}/${cleanRemoteDir}..." -ForegroundColor Yellow

$parts = $cleanRemoteDir.Split("/")
$currentPath = ""
foreach ($part in $parts) {
    $currentPath = if ($currentPath -eq "") { $part } else { "$currentPath/$part" }
    Ensure-FtpDirectory $currentPath
}

$uploadItems = @(
    "index.html",
    "services.html",
    "medicines.html",
    "about.html",
    "refill.html",
    "reviews.html",
    "visit.html",
    "styles.css",
    "script.js",
    ".htaccess"
)

$assetFiles = Get-ChildItem -Path (Join-Path $LocalDir "assets") -File
$filesToUpload = @()
foreach ($item in $uploadItems) {
    $full = Join-Path $LocalDir $item
    if (Test-Path $full) { $filesToUpload += Get-Item $full }
}
$filesToUpload += $assetFiles

Write-Host "Uploading $($filesToUpload.Count) website files..." -ForegroundColor Cyan

foreach ($file in $filesToUpload) {
    $relPath = $file.FullName.Substring($LocalDir.Length).TrimStart("\").Replace("\", "/")
    $targetRemotePath = "${cleanRemoteDir}/${relPath}"

    $subDir = [System.IO.Path]::GetDirectoryName($relPath).Replace("\", "/")
    if (-not [string]::IsNullOrWhiteSpace($subDir)) {
        $dirParts = $subDir.Split("/")
        $subAccum = $cleanRemoteDir
        foreach ($dp in $dirParts) {
            $subAccum = "$subAccum/$dp"
            Ensure-FtpDirectory $subAccum
        }
    }

    Send-FtpFile $file.FullName $targetRemotePath
}

Write-Host ""
Write-Host "Deployment Complete! Open: https://${FtpHost}/$($parts[-1])/" -ForegroundColor Green
