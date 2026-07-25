# ============================================
# FULL PROJECT EXPORTER
# Exports:
#   - Everything in the project folder (readable text files)
# Skips:
#   - Common junk/dependency/build folders
#   - Binary files
#   - Unreadable files
# ============================================

# ===== CONFIG =====
$projectRoot = $PSScriptRoot
$outputFile  = Join-Path $projectRoot "PROJECT_DUMP.txt"

# Folders to exclude anywhere in the tree (case-insensitive, matched as whole path segments)
$excludedFolders = @(
    "node_modules",
    ".git",
    ".svn",
    ".hg",
    "dist",
    "build",
    "out",
    "bin",
    "obj",
    "target",
    ".next",
    ".nuxt",
    ".venv",
    "venv",
    "env",
    "__pycache__",
    ".pytest_cache",
    ".mypy_cache",
    ".idea",
    ".vs",
    ".vscode",
    "coverage",
    ".turbo",
    ".cache",
    ".parcel-cache",
    "vendor",
    ".agents",
    ".claude",
    ".windsurf",
    "project_configuration"
						
)

$binaryExtensions = @(
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".ico",
    ".mp4", ".avi", ".mov", ".mkv", ".wmv",
    ".mp3", ".wav", ".ogg", ".aac", ".flac",
    ".ttf", ".otf", ".woff", ".woff2",
    ".exe", ".dll", ".so", ".bin",
    ".zip", ".rar", ".7z", ".tar", ".gz",
    ".pdf"
)

# ===== HELPERS =====
function Test-ExcludedPath {
    param([string]$fullPath)

    $relative = $fullPath.Substring($projectRoot.Length).TrimStart("\")
    $segments = $relative -split '\\'

    foreach ($segment in $segments) {
        if ($excludedFolders -contains $segment.ToLower()) {
            return $true
        }
    }
    return $false
}

function Write-FileContent {
    param(
        [string]$filePath,
        [int]$index,
        [int]$total
    )

    $relativePath = $filePath.Substring($projectRoot.Length).TrimStart("\")
    $percent = [math]::Round(($index / $total) * 100, 2)
    Write-Host "[$index/$total][$percent%] $relativePath"

    $extension = [System.IO.Path]::GetExtension($filePath).ToLower()
    if ($binaryExtensions -contains $extension) {
        Write-Host "  -> Skipped binary file"
        return
    }

    try {
        $stream = [System.IO.File]::OpenRead($filePath)
        try {
            $buffer = New-Object byte[] 512
            $bytesRead = $stream.Read($buffer, 0, $buffer.Length)
        }
        finally {
            $stream.Close()
        }

        if ($bytesRead -gt 0 -and ($buffer[0..($bytesRead - 1)] -contains 0)) {
            Write-Host "  -> Skipped binary content"
            return
        }

        $content = Get-Content $filePath -Raw -ErrorAction Stop
        Add-Content $outputFile "`r`n===== FILE: $relativePath ====="
        Add-Content $outputFile $content
    }
    catch {
        Write-Host "  -> Skipped unreadable file"
    }
}

# ===== START =====
New-Item -ItemType File -Path $outputFile -Force | Out-Null
Add-Content $outputFile "========== FULL PROJECT EXPORT =========="
Add-Content $outputFile "Project Root: $projectRoot"
Add-Content $outputFile "Generated On: $(Get-Date)"
Add-Content $outputFile "Excluded Folders: $($excludedFolders -join ', ')"
Add-Content $outputFile "==========================================="

# ===== COLLECT FILES =====
$allFiles = Get-ChildItem $projectRoot -Recurse -File -Force |
    Where-Object {
        $_.FullName -ne $outputFile -and
        -not (Test-ExcludedPath $_.FullName)
    } |
    Sort-Object FullName -Unique

$totalFiles = $allFiles.Count

Write-Host ""
Write-Host "======================================"
Write-Host "Full Project Export Starting..."
Write-Host "Files Found: $totalFiles"
Write-Host "======================================"
Write-Host ""

# ===== PROCESS FILES =====
$index = 0
foreach ($file in $allFiles) {
    $index++
    Write-FileContent -filePath $file.FullName -index $index -total $totalFiles
}

# ===== COMPLETE =====
Write-Host ""
Write-Host "======================================"
Write-Host "DONE ✅"
Write-Host "Export saved to:"
Write-Host $outputFile
Write-Host "======================================"