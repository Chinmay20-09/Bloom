$RootDir = $PSScriptRoot

Write-Output "cleaning backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$RootDir\backend'; ruff format ."

Write-Output "cleaning forntend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$RootDir\frontend'; npx @biomejs/biome format --write ."