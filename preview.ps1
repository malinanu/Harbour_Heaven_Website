# HARBOUR HEAVEN — Next.js Local Preview Launcher
# Automatically selects an available loopback port and runs Next.js dev server

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Root

function Get-AvailableLoopbackPort {
    $candidates = @(3000, 3005, 4321, 5500, 8888)
    foreach ($p in $candidates) {
        try {
            $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $p)
            $listener.Start()
            $listener.Stop()
            return $p
        } catch {
            continue
        }
    }
    $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0)
    $listener.Start()
    $assigned = $listener.LocalEndpoint.Port
    $listener.Stop()
    return $assigned
}

$port = Get-AvailableLoopbackPort
$url = "http://127.0.0.1:$port"
Write-Host "Starting HARBOUR HEAVEN Next.js preview at $url" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the server." -ForegroundColor DarkGray
Start-Process $url
npm run dev -- --port $port --hostname 127.0.0.1
