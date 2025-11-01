# File extensions and capabilities
$extensions = @('*.dll', '*.exe', '*.doc', '*.ps1')
$capabilities = @('cap', 'av', 'scmpa')

Write-Output "Supported extensions: $($extensions -join ', ')"
Write-Output "Capabilities: $($capabilities -join ', ')"