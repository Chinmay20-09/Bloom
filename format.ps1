$RootDir = $PSScriptRoot

Write-Output "cleaning backend"
Start-Process ruff -ArgumentList "format", "." -WorkingDirectory "$RootDir\backend" -NoNewWindow -Wait

Write-Output "cleaning frontend"
Start-Process npx.cmd -ArgumentList "@biomejs/biome", "format", "--write", "." -WorkingDirectory "$RootDir\frontend" -NoNewWindow -Wait
