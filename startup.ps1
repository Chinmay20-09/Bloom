# Get the directory where startup.ps1 is located
$RootDir = $PSScriptRoot

Write-Output "Starting the backend server..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$RootDir\backend'; python -m main"

Write-Output "Starting the frontend server..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$RootDir\frontend'; npm run dev"
