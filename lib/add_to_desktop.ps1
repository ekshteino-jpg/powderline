# Run by "START HERE - add Powder Line to my Desktop.bat". Puts a Powder Line icon on the Desktop and opens the game.
param([switch]$NoLaunch, [switch]$DryRun)
$here = Split-Path -Parent $PSScriptRoot
$game = Join-Path $here 'index.html'
$onedrive = $here -like '*OneDrive*'

function Say($text, $title = 'Powder Line') {
  if ($NoLaunch -or $DryRun) { Write-Host $text; return }
  try { Add-Type -AssemblyName System.Windows.Forms; [void][System.Windows.Forms.MessageBox]::Show($text, $title) } catch { Write-Host $text }
}

# opened from inside a zip (Windows shows it from a temp folder): the game needs a real folder
if ($here -like "$env:TEMP*" -or -not (Test-Path (Join-Path $here 'parks.js'))) {
  Say "The game files are not all here yet.`n`nIf this folder came from OneDrive: wait until the green ticks appear on the files, then press this again.`nIf it came from a zip: right-click the zip > Extract All first."
  exit 1
}

if ($DryRun) { Write-Host "would pin: $onedrive   would make: Desktop\Powder Line.lnk -> $game" ; exit 0 }

# OneDrive can keep files "online only"; the game needs them on the computer so it also works with no internet
$root = if ((Split-Path -Leaf $here) -eq 'details') { Split-Path -Parent $here } else { $here }      # the shared folder, one level above "details"
if ($onedrive) { & attrib.exe +P -U "$root\*" /S /D 2>$null | Out-Null }

$shell = New-Object -ComObject WScript.Shell
$desktop = [Environment]::GetFolderPath('Desktop')
function Link($path) {
  $s = $shell.CreateShortcut($path)
  $s.TargetPath = $game; $s.WorkingDirectory = $here; $s.IconLocation = (Join-Path $here 'icon.ico') + ',0'; $s.Description = 'Powder Line'; $s.Save()
}
Link (Join-Path $desktop 'Powder Line.lnk')
# in a folder that is not shared (not OneDrive), the file called "index" also becomes the logo
if (-not $onedrive) { Link (Join-Path $here 'index.lnk'); try { (Get-Item $game -Force).Attributes = 'Hidden' } catch {} }

if ($NoLaunch) { Write-Host "Desktop shortcut made: $desktop\Powder Line.lnk"; exit 0 }
Say "Done! Powder Line is now on your Desktop.`n`nIt updates by itself whenever the game is updated."
Start-Process $game
