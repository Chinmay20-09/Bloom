# Command-line patterns that identify your Python and npm servers
$serverPatterns = @(
    "python.*-m\s+main",
    "npm.*run\s+dev"
)

# Find running processes matching any pattern, excluding this script's own PID
$matches = Get-CimInstance Win32_Process | Where-Object {
    $cmd = $_.CommandLine
    $_.ProcessId -ne $PID -and $cmd -and (
        $serverPatterns | Where-Object { $cmd -match $_ }
    )
}
foreach ($proc in $matches) {
    Write-Host "Stopping PID $($proc.ProcessId) ($($proc.Name)): $($proc.CommandLine)" -ForegroundColor Cyan
    taskkill /PID $proc.ProcessId /T /F | Out-Null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  Terminated PID $($proc.ProcessId)." -ForegroundColor Green
    } else {
        Write-Host "  Could not terminate PID $($proc.ProcessId) (may already have exited with parent)." -ForegroundColor DarkYellow
    }
}

# Get the directory where startup.ps1 is located
$RootDir = $PSScriptRoot

Write-Output "Starting the backend server..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$RootDir\backend'; python -m main"

Write-Output "Starting the frontend server..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$RootDir\frontend'; npm run dev"

# Wait for http://localhost:5173 to respond (handles both IPv4 and IPv6 automatically)
$url1 = "http://localhost:5173"
$url2 = "http://localhost:8000"
$timeout = 15
$elapsed = 0

Write-Host "Waiting for frontend server at $url1.." -ForegroundColor Yellow

while ($elapsed -lt $timeout) {
    try {
        $response = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 1 -ErrorAction Stop
        if ($response.StatusCode -eq 200) {
            break
        }
    } catch {
        Start-Sleep -Milliseconds 500
        $elapsed += 0.5
    }
}

if ($elapsed -lt $timeout) {
    Write-Host "Server is ready! Opening browser..." -ForegroundColor Green
    Start-Process $url1
    Start-Process $url2
} else {
    Write-Host "Timed out waiting for $url. Check the frontend terminal for errors." -ForegroundColor Red
}
