# PowerShell script to kill process on port 3000
# Usage: .\scripts\kill-port.ps1

$port = 3000
Write-Host "Checking for processes on port $port..." -ForegroundColor Yellow

$connections = netstat -ano | findstr ":$port"
if ($connections) {
    $processes = $connections | ForEach-Object {
        if ($_ -match '\s+(\d+)\s*$') {
            $matches[1]
        }
    } | Sort-Object -Unique

    foreach ($pid in $processes) {
        $process = Get-Process -Id $pid -ErrorAction SilentlyContinue
        if ($process) {
            Write-Host "Killing process $pid ($($process.ProcessName))..." -ForegroundColor Red
            Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
        }
    }
    Write-Host "Port $port is now free." -ForegroundColor Green
} else {
    Write-Host "No processes found on port $port." -ForegroundColor Green
}

