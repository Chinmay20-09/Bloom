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
    # /T kills child processes spawned by npm/python; /F forces termination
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
