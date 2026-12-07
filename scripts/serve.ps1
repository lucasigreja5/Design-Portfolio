param(
  [int]$Port = 4173
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$prefix = "http://localhost:$Port/"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host "Serving $root"
Write-Host "Portfolio:      $prefix"
Write-Host "Design System:  ${prefix}design-system.html"
Write-Host "Press Ctrl+C to stop."

$mime = @{
  '.html'  = 'text/html; charset=utf-8'
  '.css'   = 'text/css; charset=utf-8'
  '.js'    = 'application/javascript; charset=utf-8'
  '.json'  = 'application/json; charset=utf-8'
  '.svg'   = 'image/svg+xml'
  '.png'   = 'image/png'
  '.jpg'   = 'image/jpeg'
  '.jpeg'  = 'image/jpeg'
  '.webp'  = 'image/webp'
  '.woff2' = 'font/woff2'
  '.mp4'   = 'video/mp4'
  '.webm'  = 'video/webm'
  '.md'    = 'text/markdown; charset=utf-8'
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $reqPath = $ctx.Request.Url.LocalPath.TrimStart('/')
    if ([string]::IsNullOrEmpty($reqPath)) { $reqPath = 'index.html' }

    $safeRel = $reqPath -replace '/', '\'
    $filePath = [System.IO.Path]::GetFullPath((Join-Path $root $safeRel))

    if (-not $filePath.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase)) {
      $ctx.Response.StatusCode = 403
    } elseif (Test-Path $filePath -PathType Leaf) {
      $ext = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
      $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }
      $ctx.Response.AddHeader('Accept-Ranges', 'bytes')

      $fileInfo = Get-Item -LiteralPath $filePath
      $total = [long]$fileInfo.Length
      $rangeHeader = $ctx.Request.Headers['Range']

      $stream = $null
      try {
        if ($rangeHeader -and $rangeHeader -match '^bytes=(\d*)-(\d*)$') {
          $startStr = $Matches[1]
          $endStr = $Matches[2]
          $validRange = $true
          $start = 0L
          $end = if ($total -gt 0) { $total - 1 } else { 0L }

          if ($total -eq 0 -or ($startStr -eq '' -and $endStr -eq '')) {
            $validRange = $false
          } elseif ($startStr -ne '' -and $endStr -ne '') {
            $start = [long]$startStr
            $end = [long]$endStr
          } elseif ($startStr -ne '') {
            $start = [long]$startStr
            $end = $total - 1
          } else {
            $suffix = [long]$endStr
            $start = [Math]::Max(0L, $total - $suffix)
            $end = $total - 1
          }

          if ($validRange -and $start -lt $total) {
            $end = [Math]::Min($end, $total - 1)
          }

          if (-not $validRange -or $start -lt 0 -or $start -ge $total -or $end -lt $start) {
            $ctx.Response.StatusCode = 416
            $ctx.Response.AddHeader('Content-Range', "bytes */$total")
          } else {
            $length = $end - $start + 1
            $ctx.Response.StatusCode = 206
            $ctx.Response.AddHeader('Content-Range', "bytes $start-$end/$total")
            $ctx.Response.ContentLength64 = $length

            if ($ctx.Request.HttpMethod -ne 'HEAD') {
              $stream = [System.IO.File]::OpenRead($filePath)
              $null = $stream.Seek($start, [System.IO.SeekOrigin]::Begin)
              $buffer = New-Object byte[] 65536
              $remaining = $length
              while ($remaining -gt 0) {
                $toRead = [int][Math]::Min([long]$buffer.Length, $remaining)
                $read = $stream.Read($buffer, 0, $toRead)
                if ($read -le 0) { break }
                $ctx.Response.OutputStream.Write($buffer, 0, $read)
                $remaining -= $read
              }
            }
          }
        } else {
          $ctx.Response.StatusCode = 200
          $ctx.Response.ContentLength64 = $total
          if ($total -gt 0 -and $ctx.Request.HttpMethod -ne 'HEAD') {
            $stream = [System.IO.File]::OpenRead($filePath)
            $stream.CopyTo($ctx.Response.OutputStream)
          }
        }
      } catch {
        # Client aborted connection or closed range request early; keep listener alive
      } finally {
        if ($stream) { $stream.Dispose() }
      }
    } else {
      $ctx.Response.StatusCode = 404
    }
    try {
      $ctx.Response.Close()
    } catch {
      # Ignore transport errors when closing aborted client responses
    }
  }
} finally {
  $listener.Stop()
}
