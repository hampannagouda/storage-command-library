const INITIAL_COMMANDS = [
  // ==========================================
  // --- LINUX BASIC COMMANDS ---
  // ==========================================
  {
    id: "linux-ls",
    category: "Linux",
    name: "ls",
    description: "Lists files and folders in the current directory.",
    syntax: "ls [options] [path]",
    example: "ls -la",
    expectedOutput: `total 16
drwxr-xr-x  4 root root 4096 Jul  1 14:00 .
drwxr-xr-x 20 root root 4096 Jul  1 10:00 ..
-rw-r--r--  1 root root  220 Jul  1 10:00 .bashrc
-rw-r--r--  1 root root  807 Jul  1 14:00 notes.txt`
  },
  {
    id: "linux-cd",
    category: "Linux",
    name: "cd",
    description: "Changes the active working directory.",
    syntax: "cd [directory_path]",
    example: "cd /var/log",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "linux-pwd",
    category: "Linux",
    name: "pwd",
    description: "Displays the absolute path of the current directory.",
    syntax: "pwd",
    example: "pwd",
    expectedOutput: "/var/log"
  },
  {
    id: "linux-mkdir",
    category: "Linux",
    name: "mkdir",
    description: "Creates a new empty directory.",
    syntax: "mkdir [directory_name]",
    example: "mkdir /mnt/backup",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "linux-cp",
    category: "Linux",
    name: "cp",
    description: "Copies files or directories from source to destination.",
    syntax: "cp [options] [source] [destination]",
    example: "cp notes.txt /mnt/backup/",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "linux-mv",
    category: "Linux",
    name: "mv",
    description: "Moves or renames files or directories.",
    syntax: "mv [source] [destination]",
    example: "mv logs.txt /var/log/old_logs.txt",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "linux-rm",
    category: "Linux",
    name: "rm",
    description: "Deletes files or directories.",
    syntax: "rm [options] [file_path]",
    example: "rm temp_file.txt",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "linux-cat",
    category: "Linux",
    name: "cat",
    description: "Reads a file and displays its content on the screen.",
    syntax: "cat [file_path]",
    example: "cat /etc/hostname",
    expectedOutput: "dev-storage-server"
  },
  {
    id: "linux-chmod",
    category: "Linux",
    name: "chmod",
    description: "Changes the read, write, and execute permissions of a file.",
    syntax: "chmod [permissions] [file_path]",
    example: "chmod 755 script.sh",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "linux-df",
    category: "Linux",
    name: "df",
    description: "Displays disk space usage metrics for all mounted systems.",
    syntax: "df -h",
    example: "df -h",
    expectedOutput: `Filesystem      Size  Used Avail Use% Mounted on
/dev/sda2        79G   22G   53G  30% /
/dev/sdb1        99G   45G   49G  48% /mnt/data`
  },
  {
    id: "linux-free",
    category: "Linux",
    name: "free",
    description: "Displays system memory (RAM) usage details.",
    syntax: "free -h",
    example: "free -h",
    expectedOutput: `              total        used        free      shared  buff/cache   available
Mem:           15Gi       3.2Gi       5.8Gi       112Mi       6.0Gi        11Gi
Swap:         2.0Gi          0B       2.0Gi`
  },
  {
    id: "linux-top",
    category: "Linux",
    name: "top",
    description: "Shows live running processes and CPU/memory statistics.",
    syntax: "top",
    example: "top",
    expectedOutput: `top - 14:02:10 up 4 days,  3:12,  1 user,  load average: 0.12, 0.08, 0.05
Tasks: 210 total,   1 running, 209 sleeping,   0 stopped,   0 zombie
%Cpu(s):  1.2 us,  0.5 sy,  0.0 ni, 98.3 id,  0.0 wa
MiB Mem :  16000.4 total,   5910.1 free,   3240.2 used
   PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
  1042 root      20   0  320420  44102  20412 S   1.8   0.3   0:44.12 systemd`
  },

  // ==========================================
  // --- SAN BASIC COMMANDS ---
  // ==========================================
  {
    id: "san-switchshow",
    category: "SAN",
    name: "switchshow",
    description: "Displays Brocade switch status and port configurations.",
    syntax: "switchshow",
    example: "switchshow",
    expectedOutput: `switchName:     FC_Switch_A1
switchState:    Online   
switchDomain:   1
Index Port Address  Media Speed State   Proto
============================================
  0    0   010000   id    16G   Online  FC  F-Port  10:00:00:10:9b:1a:2b:3c`
  },
  {
    id: "san-fabricshow",
    category: "SAN",
    name: "fabricshow",
    description: "Lists available switches joined in the SAN fabric network.",
    syntax: "fabricshow",
    example: "fabricshow",
    expectedOutput: `Switch ID   Worldwide Name          Enet IP Addr    Switch Name
---------------------------------------------------------------
1: fffc01   10:00:00:05:33:88:99:aa 192.168.1.10   "FC_Switch_A1"`
  },
  {
    id: "san-zoneshow",
    category: "SAN",
    name: "zoneshow",
    description: "Lists active zoning maps and aliases on the switch.",
    syntax: "zoneshow",
    example: "zoneshow",
    expectedOutput: `Active configuration:
 cfg:  cfg_active_zoneset_1
 zone: zone_esx_prod_1
       10:00:00:10:9b:1a:2b:3c; 50:0a:09:80:8d:4b:c1:01`
  },
  {
    id: "san-sfpshow",
    category: "SAN",
    name: "sfpshow",
    description: "Displays Brocade transceiver optical signal and power statistics.",
    syntax: "sfpshow [port_index]",
    example: "sfpshow 1/1",
    expectedOutput: `Connector:   LC Connector
TX Power:    -2.4  dBm (Normal)
RX Power:    -3.1  dBm (Normal)`
  },
  {
    id: "san-mds-flogi",
    category: "SAN",
    name: "show flogi database",
    description: "Displays fabric login registrations on a Cisco MDS switch.",
    syntax: "show flogi database",
    example: "show flogi database",
    expectedOutput: `INTERFACE  VSAN    FCID           PORT NAME               NODE NAME
---------------------------------------------------------------------------
fc1/1      10   0x010000  10:00:00:10:9b:1a:2b:3c  20:00:00:10:9b:1a:2b:3c`
  },
  {
    id: "san-mds-zoneset",
    category: "SAN",
    name: "show zoneset active",
    description: "Displays Cisco MDS active zoning layouts.",
    syntax: "show zoneset active vsan [vsan_id]",
    example: "show zoneset active vsan 10",
    expectedOutput: `zoneset name zs_prod_vsan10 vsan 10
  zone name z_esx_prod1 vsan 10
    *fcid 0x010000 [pwwn 10:00:00:10:9b:1a:2b:3c]`
  },
  {
    id: "san-mds-interface",
    category: "SAN",
    name: "show interface brief",
    description: "Lists operational statuses and speeds of Cisco MDS interfaces.",
    syntax: "show interface brief",
    example: "show interface brief",
    expectedOutput: `Interface  Vsan   Admin  Oper    Speed  Mode
-------------------------------------------------
fc1/1      10     up     up      16G    F`
  },
  {
    id: "san-fcinfo",
    category: "SAN",
    name: "Get-InitiatorPort",
    description: "Displays physical Fiber Channel HBA port details on Windows.",
    syntax: "Get-InitiatorPort",
    example: "Get-InitiatorPort",
    expectedOutput: `InstanceName          NodeAddress             PortAddress             ConnectionState
------------          -----------             -----------             ---------------
PCI\\VEN_1077...       20000024ff8b4a12        10000024ff8b4a12        Connected`
  },
  {
    id: "san-systool",
    category: "SAN",
    name: "systool fc_host",
    description: "Lists physical FC HBA port state and WWNs on Linux.",
    syntax: "systool -c fc_host -v",
    example: "systool -c fc_host -v",
    expectedOutput: `Class Device = "host1"
    port_name           = "0x21000024ff8b4a12"
    port_state          = "Online"`
  },

  // ==========================================
  // --- NAS BASIC COMMANDS ---
  // ==========================================
  {
    id: "nas-mount-nfs",
    category: "NAS",
    name: "mount nfs",
    description: "Mounts an NFS network directory from remote storage.",
    syntax: "mount -t nfs [nas_ip]:[export_path] [local_path]",
    example: "mount -t nfs 192.168.1.50:/vol/nfs_prod /mnt/nfs",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "nas-mount-cifs",
    category: "NAS",
    name: "mount cifs",
    description: "Mounts a Windows SMB/CIFS directory to a local folder.",
    syntax: "mount -t cifs -o username=[user],password=[pass] //[nas_ip]/[share] [local_path]",
    example: "mount -t cifs -o username=nas_user,password=Secret99 //192.168.1.50/cifs_share /mnt/smb",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "nas-showmount",
    category: "NAS",
    name: "showmount",
    description: "Lists NFS shares exported from a remote NAS storage server.",
    syntax: "showmount -e [nas_ip_or_hostname]",
    example: "showmount -e 192.168.1.50",
    expectedOutput: `Export list for 192.168.1.50:
/vol/nfs_prod       *
/vol/backup_share   192.168.1.0/24`
  },
  {
    id: "nas-exportfs",
    category: "NAS",
    name: "exportfs",
    description: "Displays shared directory export listings on local NFS server.",
    syntax: "exportfs -v",
    example: "exportfs -v",
    expectedOutput: `/vol/nfs_prod    192.168.1.10(rw,sync,no_root_squash)`
  },
  {
    id: "nas-smbclient",
    category: "NAS",
    name: "smbclient",
    description: "Queries a remote server for available SMB/CIFS share lists.",
    syntax: "smbclient -L //[server_ip] -U [username]",
    example: "smbclient -L //192.168.1.50 -U guest",
    expectedOutput: `Sharename       Type      Comment
---------       ----      -------
cifs_prod       Disk      Enterprise Data
IPC$            IPC       Remote IPC`
  },
  {
    id: "nas-ontap-vserver",
    category: "NAS",
    name: "vserver show",
    description: "Lists Storage Virtual Machines (SVMs) on NetApp ONTAP filer.",
    syntax: "vserver show",
    example: "vserver show",
    expectedOutput: `AdminState  OperationalState  Protocols
----------  ----------------  ---------
running     running           nfs, cifs`
  },
  {
    id: "nas-ontap-volume",
    category: "NAS",
    name: "volume show",
    description: "Lists size capacities and states of NetApp ONTAP volumes.",
    syntax: "volume show",
    example: "volume show",
    expectedOutput: `Vserver          Volume       Aggregate    State      Size       Used
---------------  ------------ ------------ ---------- ---------- ---------
svm_nas_prod     vol_nfs_01   aggr_sas_1   online     1.50TB     923.4GB`
  },
  {
    id: "nas-ontap-aggregate",
    category: "NAS",
    name: "storage aggregate show",
    description: "Lists active RAID aggregated storage pools on NetApp ONTAP.",
    syntax: "storage aggregate show",
    example: "storage aggregate show",
    expectedOutput: `Aggregate     Size Available Used% State   #Disks  Type
--------- -------- --------- ----- ------- ------  --------
aggr_sas_1  8.50TB    2.40TB   71% online      24  sas`
  },
  {
    id: "nas-nfsstat",
    category: "NAS",
    name: "nfsstat",
    description: "Displays RPC protocol statistics for active NFS connections.",
    syntax: "nfsstat",
    example: "nfsstat",
    expectedOutput: `Client rpc:
calls      retrans    authrefrsh
12402      0          12402`
  },

  // ==========================================
  // --- VMWARE BASIC COMMANDS ---
  // ==========================================
  {
    id: "vmware-version",
    category: "VMware",
    name: "vmware -v",
    description: "Displays active VMware ESXi hypervisor software version.",
    syntax: "vmware -v",
    example: "vmware -v",
    expectedOutput: "VMware ESXi 7.0.3 build-18644231"
  },
  {
    id: "vmware-esxcli-vm",
    category: "VMware",
    name: "esxcli vm process list",
    description: "Lists active running virtual machines on the ESXi host.",
    syntax: "esxcli vm process list",
    example: "esxcli vm process list",
    expectedOutput: `VM_Production_01
   World ID: 2104523
   Process ID: 0
   VMX Cartel World ID: 2104522
   DisplayName: VM_Production_01`
  },
  {
    id: "vmware-esxcli-adapter",
    category: "VMware",
    name: "esxcli storage core adapter list",
    description: "Lists storage controller host bus adapters (HBAs) on ESXi.",
    syntax: "esxcli storage core adapter list",
    example: "esxcli storage core adapter list",
    expectedOutput: `HBA Name  Driver    Link State  UID                   Description
--------  --------  ----------  --------------------  -----------
vmhba1    qlnativefc  link-up   fc.20000024ff8b4a12   QLogic QLE2562`
  },
  {
    id: "vmware-esxcli-device",
    category: "VMware",
    name: "esxcli storage core device list",
    description: "Lists LUN volumes and hardware disk identifiers.",
    syntax: "esxcli storage core device list",
    example: "esxcli storage core device list",
    expectedOutput: `naa.600a09803830445474244c454e644679
   Display Name: NETAPP Fibre Channel Disk
   Size: 2097152MB
   Is SSD: true`
  },
  {
    id: "vmware-esxcli-volume-list",
    category: "VMware",
    name: "esxcli storage vmfs volume list",
    description: "Lists VMFS volume datastores currently mounted on host.",
    syntax: "esxcli storage vmfs volume list",
    example: "esxcli storage vmfs volume list",
    expectedOutput: `VMFS UUID                            Volume Name       Extent Number  Mount Point
-----------------------------------  ----------------  -------------  ----------------------------------
5e384c2a-901d40c2-b9cf-1e9a7dfb2e81  datastore_prod_01             0  /vmfs/volumes/datastore_prod_01`
  },
  {
    id: "vmware-esxcli-nfs-list",
    category: "VMware",
    name: "esxcli storage nfs list",
    description: "Lists NFS network datastores configured on host.",
    syntax: "esxcli storage nfs list",
    example: "esxcli storage nfs list",
    expectedOutput: `Mount Class  Mounted  Host          Share          Share Name
-----------  -------  ------------  -------------  ----------
true         true     192.168.1.50  /vol/nfs_prod  nfs_datastore_01`
  },
  {
    id: "vmware-esxcli-psp",
    category: "VMware",
    name: "esxcli storage nmp device list",
    description: "Displays active multipathing path policy configurations.",
    syntax: "esxcli storage nmp device list",
    example: "esxcli storage nmp device list",
    expectedOutput: `naa.600a09803830445474244c454e644679
   Path Selection Policy: VMW_PSP_RR`
  },
  {
    id: "vmware-vmkfstools",
    category: "VMware",
    name: "vmkfstools",
    description: "Clones virtual disk storage files into thin formats.",
    syntax: "vmkfstools -i [source_vmdk] -d thin [destination_vmdk]",
    example: "vmkfstools -i disk.vmdk -d thin disk_clone.vmdk",
    expectedOutput: `Destination disk format: VMFS thin-provisioned
Cloning disk 'disk.vmdk'...
Clone: 100% done.`
  },

  // ==========================================
  // --- POWERSHELL BASIC COMMANDS (USER SPECIFIED) ---
  // ==========================================
  {
    id: "powershell-get-help",
    category: "PowerShell",
    name: "Get-Help",
    description: "Displays help for commands.",
    syntax: "Get-Help [command_name]",
    example: "Get-Help Get-Process",
    expectedOutput: `NAME
    Get-Process

SYNTAX
    Get-Process [[-Name] <string[]>] [-ComputerName <string[]>] [<CommonParameters>]`
  },
  {
    id: "powershell-get-command",
    category: "PowerShell",
    name: "Get-Command",
    description: "Lists available commands.",
    syntax: "Get-Command",
    example: "Get-Command",
    expectedOutput: `CommandType     Name                                               Version    Source
-----------     ----                                               -------    ------
Cmdlet          Get-Command                                        7.0.0.0    Microsoft.PowerShell.Core
Cmdlet          Get-Process                                        7.0.0.0    Microsoft.PowerShell.Core`
  },
  {
    id: "powershell-get-process",
    category: "PowerShell",
    name: "Get-Process",
    description: "Shows running processes.",
    syntax: "Get-Process",
    example: "Get-Process",
    expectedOutput: ` Handles  NPM(K)    PM(K)      WS(K)     CPU(s)     Id  SI ProcessName
 -------  ------    -----      -----     ------     --  -- -----------
     410      24    32410      48120       1.20   1044   1 notepad`
  },
  {
    id: "powershell-stop-process",
    category: "PowerShell",
    name: "Stop-Process",
    description: "Stops a process.",
    syntax: "Stop-Process -Name [process_name]",
    example: "Stop-Process -Name notepad",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "powershell-get-service",
    category: "PowerShell",
    name: "Get-Service",
    description: "Lists Windows services.",
    syntax: "Get-Service",
    example: "Get-Service",
    expectedOutput: `Status      Name               DisplayName
------      ----               -----------
Running     Spooler            Print Spooler
Stopped     wuauserv           Windows Update`
  },
  {
    id: "powershell-start-service",
    category: "PowerShell",
    name: "Start-Service",
    description: "Starts a service.",
    syntax: "Start-Service -Name [service_name]",
    example: "Start-Service -Name Spooler",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "powershell-stop-service",
    category: "PowerShell",
    name: "Stop-Service",
    description: "Stops a service.",
    syntax: "Stop-Service -Name [service_name]",
    example: "Stop-Service -Name Spooler",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "powershell-get-childitem",
    category: "PowerShell",
    name: "Get-ChildItem",
    description: "Lists files and folders.",
    syntax: "Get-ChildItem [directory_path]",
    example: "Get-ChildItem C:\\Users",
    expectedOutput: `    Directory: C:\\Users

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d-----         7/01/2026   6:00 PM                GoudaHam`
  },
  {
    id: "powershell-set-location",
    category: "PowerShell",
    name: "Set-Location",
    description: "Changes directory.",
    syntax: "Set-Location [directory_path]",
    example: "Set-Location C:\\Temp",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "powershell-new-item",
    category: "PowerShell",
    name: "New-Item",
    description: "Creates a file or folder.",
    syntax: "New-Item [item_name] -ItemType [File/Directory]",
    example: "New-Item test.txt -ItemType File",
    expectedOutput: `    Directory: C:\\Temp

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a----         7/01/2026   7:00 PM              0 test.txt`
  },
  {
    id: "powershell-copy-item",
    category: "PowerShell",
    name: "Copy-Item",
    description: "Copies files or folders.",
    syntax: "Copy-Item [source] [destination]",
    example: "Copy-Item file.txt D:\\Backup",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "powershell-move-item",
    category: "PowerShell",
    name: "Move-Item",
    description: "Moves files or folders.",
    syntax: "Move-Item [source] [destination]",
    example: "Move-Item file.txt D:\\Docs",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "powershell-remove-item",
    category: "PowerShell",
    name: "Remove-Item",
    description: "Deletes files or folders.",
    syntax: "Remove-Item [item_path]",
    example: "Remove-Item test.txt",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "powershell-rename-item",
    category: "PowerShell",
    name: "Rename-Item",
    description: "Renames a file or folder.",
    syntax: "Rename-Item [old_path] [new_name]",
    example: "Rename-Item old.txt new.txt",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "powershell-get-content",
    category: "PowerShell",
    name: "Get-Content",
    description: "Reads a file.",
    syntax: "Get-Content [file_path]",
    example: "Get-Content notes.txt",
    expectedOutput: "Learning storage commands is fun!"
  },
  {
    id: "powershell-set-content",
    category: "PowerShell",
    name: "Set-Content",
    description: "Writes content to a file.",
    syntax: "Set-Content [file_path] [text_content]",
    example: "Set-Content notes.txt \"Hello\"",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "powershell-add-content",
    category: "PowerShell",
    name: "Add-Content",
    description: "Appends content to a file.",
    syntax: "Add-Content [file_path] [text_content]",
    example: "Add-Content notes.txt \"World\"",
    expectedOutput: "" // Runs silently on success
  },
  {
    id: "powershell-clear-host",
    category: "PowerShell",
    name: "Clear-Host",
    description: "Clears the console.",
    syntax: "Clear-Host (or 'cls')",
    example: "cls",
    expectedOutput: "" // Screen is cleared
  },
  {
    id: "powershell-get-date",
    category: "PowerShell",
    name: "Get-Date",
    description: "Displays current date and time.",
    syntax: "Get-Date",
    example: "Get-Date",
    expectedOutput: "Wednesday, July 1, 2026 7:55:52 PM"
  },
  {
    id: "powershell-get-location",
    category: "PowerShell",
    name: "Get-Location",
    description: "Shows current directory.",
    syntax: "Get-Location",
    example: "Get-Location",
    expectedOutput: `Path
----
C:\\Temp`
  },
  {
    id: "powershell-get-history",
    category: "PowerShell",
    name: "Get-History",
    description: "Shows command history.",
    syntax: "Get-History",
    example: "Get-History",
    expectedOutput: `  Id CommandLine
  -- -----------
   1 Get-Process
   2 cls`
  },
  {
    id: "powershell-get-computerinfo",
    category: "PowerShell",
    name: "Get-ComputerInfo",
    description: "Displays system information.",
    syntax: "Get-ComputerInfo",
    example: "Get-ComputerInfo",
    expectedOutput: `WindowsVersion             : 2009
WindowsProductName         : Windows 10 Enterprise
OSArchitecture             : 64-bit
CsProcessors               : {Intel(R) Core(TM) i7...}`
  },

  // ==========================================
  // --- ADDITIONAL LINUX TROUBLESHOOTING ---
  // ==========================================
  {
    id: "linux-du",
    category: "Linux",
    name: "du",
    description: "Displays disk usage for files and directories.",
    syntax: "du [options] [path]",
    example: "du -sh /var/log/*",
    expectedOutput: `24M     /var/log/apache2
1.2G    /var/log/journal
120K    /var/log/syslog`
  },
  {
    id: "linux-find-large",
    category: "Linux",
    name: "find (large files)",
    description: "Locates files larger than a specified size in a directory tree.",
    syntax: "find [path] -type f -size +[size]",
    example: "find /var/log -type f -size +100M",
    expectedOutput: `/var/log/journal/a84c98f828a2/system.journal
/var/log/nginx/access.log.1`
  },
  {
    id: "linux-chown",
    category: "Linux",
    name: "chown",
    description: "Changes the owner and/or group of a file or directory.",
    syntax: "chown [owner]:[group] [file_path]",
    example: "chown -R www-data:www-data /var/www/html",
    expectedOutput: ""
  },
  {
    id: "linux-iostat",
    category: "Linux",
    name: "iostat",
    description: "Reports CPU statistics and input/output statistics for devices.",
    syntax: "iostat [options] [interval] [count]",
    example: "iostat -xz 1 3",
    expectedOutput: `Linux 5.15.0-76-generic (storage-node)

Device             r/s     w/s     rkB/s     wkB/s   await r_await w_await  %util
sda               0.12    4.80      2.40     64.20    4.20    1.50    4.80   2.10
sdb               0.02   92.40      0.80   1024.00   12.40    3.10   12.50  14.80`
  },
  {
    id: "linux-iotop",
    category: "Linux",
    name: "iotop",
    description: "Displays live disk I/O usage information by process in real-time.",
    syntax: "iotop -o",
    example: "iotop -o",
    expectedOutput: `Total DISK READ:      0.00 B/s | Total DISK WRITE:     12.40 M/s
    TID  PRIO  USER     DISK READ  DISK WRITE  SWAPIN     IO>    COMMAND
   1042 be/4  mysql       0.00 B/s   10.22 M/s  0.00 %  8.12 % mysqld [connection]
   3821 be/4  root        0.00 B/s    2.18 M/s  0.00 %  1.45 % dd if=/dev/zero of=/tmp/test`
  },
  {
    id: "linux-lsof",
    category: "Linux",
    name: "lsof",
    description: "Lists open files and the active processes that opened them.",
    syntax: "lsof [file_path_or_directory]",
    example: "lsof /mnt/data",
    expectedOutput: `COMMAND   PID USER   FD   TYPE DEVICE SIZE/OFF   NODE NAME
apache2  2048 root    3r   DIR   8,17     4096      2 /mnt/data
apache2  2049 www    3r   DIR   8,17     4096      2 /mnt/data`
  },
  {
    id: "linux-fuser",
    category: "Linux",
    name: "fuser",
    description: "Identifies processes using files, directories, or mount points.",
    syntax: "fuser [options] [file_or_directory]",
    example: "fuser -v /mnt/data",
    expectedOutput: `                     USER        PID ACCESS COMMAND
/mnt/data:           root       2048 ..c.. apache2
                     www-data   2049 ..c.. apache2`
  },

  // ==========================================
  // --- ADDITIONAL POWERSHELL STORAGE ---
  // ==========================================
  {
    id: "powershell-get-volume",
    category: "PowerShell",
    name: "Get-Volume",
    description: "Displays details about active volumes on Windows.",
    syntax: "Get-Volume",
    example: "Get-Volume -DriveLetter C",
    expectedOutput: `DriveLetter FriendlyName FileSystemType DriveType HealthStatus SizeRemaining      Size
----------- ------------ -------------- --------- ------------ -------------      ----
C           OS           NTFS           Fixed     Healthy           45.2 GB 119.89 GB`
  },
  {
    id: "powershell-get-disk",
    category: "PowerShell",
    name: "Get-Disk",
    description: "Lists physical disk devices and their statuses.",
    syntax: "Get-Disk",
    example: "Get-Disk",
    expectedOutput: `Number FriendlyName           OperationalStatus Total Size Partition Style
------ ------------           ----------------- ---------- ---------------
0      NVMe SAMSUNG 512GB     Online             476.94 GB GPT
1      PURE FlashArray LUN    Online             2.00 TB   RAW`
  },
  {
    id: "powershell-initialize-disk",
    category: "PowerShell",
    name: "Initialize-Disk",
    description: "Initializes a raw disk partition table (GPT/MBR).",
    syntax: "Initialize-Disk -Number [disk_number] -PartitionStyle [GPT/MBR]",
    example: "Initialize-Disk -Number 1 -PartitionStyle GPT",
    expectedOutput: ""
  },
  {
    id: "powershell-new-partition",
    category: "PowerShell",
    name: "New-Partition",
    description: "Creates a partition layout on an initialized disk.",
    syntax: "New-Partition -DiskNumber [number] -UseMaximumSize -AssignDriveLetter",
    example: "New-Partition -DiskNumber 1 -UseMaximumSize -AssignDriveLetter",
    expectedOutput: `DiskNumber PartitionNumber DriveLetter LbaOffset  Type   Size
---------- --------------- ----------- ---------  ----   ----
1          1               E           1048576    Basic  2.00 TB`
  },
  {
    id: "powershell-format-volume",
    category: "PowerShell",
    name: "Format-Volume",
    description: "Formats a partition volume with a file system.",
    syntax: "Format-Volume -DriveLetter [letter] -FileSystem [NTFS/ReFS] -NewFileSystemLabel [label]",
    example: "Format-Volume -DriveLetter E -FileSystem NTFS -NewFileSystemLabel \"DataVolume\"",
    expectedOutput: `DriveLetter FriendlyName FileSystemType DriveType HealthStatus SizeRemaining    Size
----------- ------------ -------------- --------- ------------ -------------    ----
E           DataVolume   NTFS           Fixed     Healthy            2.00 TB 2.00 TB`
  },

  // ==========================================
  // --- CLOUD STORAGE COMMANDS ---
  // ==========================================
  {
    id: "cloud-aws-s3-ls",
    category: "Cloud",
    name: "aws s3 ls",
    description: "Lists Amazon S3 buckets or object prefix paths.",
    syntax: "aws s3 ls [s3_path]",
    example: "aws s3 ls s3://my-storage-bucket",
    expectedOutput: `2026-07-01 12:00:00          0 
2026-07-02 14:30:15     102455 backups/db_backup.sql
2026-07-03 09:12:00    4205822 uploads/images.zip`
  },
  {
    id: "cloud-aws-s3-cp",
    category: "Cloud",
    name: "aws s3 cp",
    description: "Copies local files to S3 bucket prefix path or vice versa.",
    syntax: "aws s3 cp [source] [destination]",
    example: "aws s3 cp local_report.pdf s3://my-storage-bucket/reports/",
    expectedOutput: "upload: ./local_report.pdf to s3://my-storage-bucket/reports/local_report.pdf"
  },
  {
    id: "cloud-aws-s3-sync",
    category: "Cloud",
    name: "aws s3 sync",
    description: "Synchronizes local directories to S3 (only copies modified files).",
    syntax: "aws s3 sync [local_dir] [s3_path]",
    example: "aws s3 sync ./dist s3://my-storage-bucket/static-site",
    expectedOutput: `upload: dist/index.html to s3://my-storage-bucket/static-site/index.html
upload: dist/assets/index.js to s3://my-storage-bucket/static-site/assets/index.js`
  },
  {
    id: "cloud-az-container-create",
    category: "Cloud",
    name: "az storage container create",
    description: "Creates a new container inside Azure Blob storage.",
    syntax: "az storage container create --name [name] --account-name [account]",
    example: "az storage container create --name prod-backups --account-name enterprisefilestore",
    expectedOutput: `{
  "created": true
}`
  },
  {
    id: "cloud-az-blob-upload",
    category: "Cloud",
    name: "az storage blob upload",
    description: "Uploads a local file to Azure Blob storage container.",
    syntax: "az storage blob upload --container-name [container] --file [path] --name [name] --account-name [account]",
    example: "az storage blob upload --container-name prod-backups --file ./db.tar.gz --name database_latest.tar.gz --account-name enterprisefilestore",
    expectedOutput: `{
  "etag": "\\"0x8D9E3352B34B3AC\\"",
  "lastModified": "2026-07-07T14:38:00+00:00"
}`
  },

  // ==========================================
  // --- CONTAINER STORAGE COMMANDS ---
  // ==========================================
  {
    id: "containers-docker-vol-ls",
    category: "Containers",
    name: "docker volume ls",
    description: "Lists all locally managed Docker volumes.",
    syntax: "docker volume ls",
    example: "docker volume ls",
    expectedOutput: `DRIVER    VOLUME NAME
local     db_data
local     nginx_logs
local     shared_assets`
  },
  {
    id: "containers-docker-vol-create",
    category: "Containers",
    name: "docker volume create",
    description: "Creates a new named storage volume for docker containers.",
    syntax: "docker volume create [volume_name]",
    example: "docker volume create app_configs",
    expectedOutput: "app_configs"
  },
  {
    id: "containers-docker-vol-inspect",
    category: "Containers",
    name: "docker volume inspect",
    description: "Displays detailed configurations of a Docker volume, including mount paths.",
    syntax: "docker volume inspect [volume_name]",
    example: "docker volume inspect db_data",
    expectedOutput: `[
    {
        "CreatedAt": "2026-07-01T10:00:00Z",
        "Driver": "local",
        "Mountpoint": "/var/lib/docker/volumes/db_data/_data",
        "Name": "db_data",
        "Scope": "local"
    }
]`
  },
  {
    id: "containers-k8s-get-pv",
    category: "Containers",
    name: "kubectl get pv",
    description: "Lists Persistent Volumes (PV) configured in the Kubernetes cluster.",
    syntax: "kubectl get pv",
    example: "kubectl get pv",
    expectedOutput: `NAME             CAPACITY   ACCESS MODES   RECLAIM POLICY   STATUS   CLAIM                   STORAGECLASS   AGE
pv-nfs-share     50Gi       RWX            Retain           Bound    default/nfs-pvc         nfs-slow       5d
pv-ssd-disk      10Gi       RWO            Delete           Bound    default/mysql-pvc       gp2-fast       2d`
  },
  {
    id: "containers-k8s-get-pvc",
    category: "Containers",
    name: "kubectl get pvc",
    description: "Lists Persistent Volume Claims (PVC) created by applications.",
    syntax: "kubectl get pvc",
    example: "kubectl get pvc",
    expectedOutput: `NAME        STATUS   VOLUME         CAPACITY   ACCESS MODES   STORAGECLASS   AGE
nfs-pvc     Bound    pv-nfs-share   50Gi       RWX            nfs-slow       5d
mysql-pvc   Bound    pv-ssd-disk    10Gi       RWO            gp2-fast       2d`
  },
  {
    id: "containers-k8s-describe-pvc",
    category: "Containers",
    name: "kubectl describe pvc",
    description: "Shows detailed configurations and events of a Persistent Volume Claim.",
    syntax: "kubectl describe pvc [pvc_name]",
    example: "kubectl describe pvc mysql-pvc",
    expectedOutput: `Name:          mysql-pvc
Namespace:     default
StorageClass:  gp2-fast
Status:        Bound
Volume:        pv-ssd-disk
Events:
  Type    Reason                 Age   From                         Message
  ----    ------                 ----  ----                         -------
  Normal  ProvisioningSucceeded  5m    persistentvolume-controller  Successfully provisioned volume`
  }
];

const TROUBLESHOOTING_ISSUES = [
  {
    id: "issue-disk-full",
    issue: "Disk space is full / out of space",
    symptoms: ["no space left on device", "disk 100% full", "write error space", "disk full", "low disk space", "run out of space", "clean up disk"],
    steps: [
      { step: 1, desc: "Check general disk partition capacity", cmdId: "linux-df" },
      { step: 2, desc: "Find which folders consume the most space", cmdId: "linux-du" },
      { step: 3, desc: "Find and list files larger than 100MB", cmdId: "linux-find-large" }
    ]
  },
  {
    id: "issue-permission-denied",
    issue: "Permission Denied / access error on files",
    symptoms: ["permission denied", "chmod", "cannot write file", "sudo required", "access denied", "write permission", "read permission"],
    steps: [
      { step: 1, desc: "Add read/write/execute permissions to files", cmdId: "linux-chmod" },
      { step: 2, desc: "Change file owner or group to correct user", cmdId: "linux-chown" }
    ]
  },
  {
    id: "issue-nfs-mount-fail",
    issue: "NFS network share mounting failed or timeout",
    symptoms: ["mount.nfs: Connection timed out", "port mapper failure", "nfs mount failed", "cannot mount nfs", "timeout mounting"],
    steps: [
      { step: 1, desc: "Query remote NAS server for exported mounts", cmdId: "nas-showmount" },
      { step: 2, desc: "Mount the NFS share with verbose parameters", cmdId: "nas-mount-nfs" }
    ]
  },
  {
    id: "issue-slow-disk",
    issue: "Slow disk write/read performance / high latency",
    symptoms: ["slow performance", "disk high latency", "input/output error", "io delay", "slow speed", "disk latency", "io bottleneck"],
    steps: [
      { step: 1, desc: "Monitor live disk read/write statistics", cmdId: "linux-iostat" },
      { step: 2, desc: "Identify which process is causing heavy disk I/O", cmdId: "linux-iotop" }
    ]
  },
  {
    id: "issue-file-locked",
    issue: "File is locked or in use by another program / cannot delete",
    symptoms: ["file in use", "file locked", "device busy", "cannot delete file", "process locking", "who is using file"],
    steps: [
      { step: 1, desc: "List open files and the processes holding them", cmdId: "linux-lsof" },
      { step: 2, desc: "Find which PID is using a specific file or mount point", cmdId: "linux-fuser" }
    ]
  },
  {
    id: "issue-new-disk-win",
    issue: "Newly attached LUN/disk not showing up on Windows",
    symptoms: ["disk offline", "raw disk", "initialize volume powershell", "new lun win", "initialize disk", "partition volume", "format ntfs"],
    steps: [
      { step: 1, desc: "Scan and check active system physical disk status", cmdId: "powershell-get-disk" },
      { step: 2, desc: "Initialize the new disk to partition layout", cmdId: "powershell-initialize-disk" },
      { step: 3, desc: "Create a new partition and assign drive letter", cmdId: "powershell-new-partition" },
      { step: 4, desc: "Format the volume with NTFS file system", cmdId: "powershell-format-volume" }
    ]
  },
  {
    id: "issue-san-fc-down",
    issue: "SAN Fiber Channel path down or HBA link offline",
    symptoms: ["hba offline", "san path down", "no active fc ports", "wwn not visible", "fc path down", "sfpshow", "switch status"],
    steps: [
      { step: 1, desc: "Check Brocade switch state and port online status", cmdId: "san-switchshow" },
      { step: 2, desc: "Verify switch transceiver light level power (SFP)", cmdId: "san-sfpshow" },
      { step: 3, desc: "List Linux physical FC host HBA details and state", cmdId: "san-systool" },
      { step: 4, desc: "Check physical FC HBA port details on Windows host", cmdId: "san-fcinfo" }
    ]
  },
  {
    id: "issue-k8s-mount-err",
    issue: "Kubernetes PVC stuck / Volume Mount failure",
    symptoms: ["pod mount fail", "pvc error", "volume bind failed", "kubernetes mount", "pvc pending", "pvc stuck"],
    steps: [
      { step: 1, desc: "Check the status of Persistent Volume Claims", cmdId: "containers-k8s-get-pvc" },
      { step: 2, desc: "Describe the PVC to identify binding/provisioning errors", cmdId: "containers-k8s-describe-pvc" }
    ]
  },
  {
    id: "issue-s3-backup",
    issue: "Back up / synchronize folders to Amazon S3",
    symptoms: ["aws backup", "s3 sync folder", "upload folder to cloud", "backup to s3", "s3 bucket upload"],
    steps: [
      { step: 1, desc: "List existing AWS S3 buckets in account", cmdId: "cloud-aws-s3-ls" },
      { step: 2, desc: "Synchronize local folder to remote AWS S3 bucket", cmdId: "cloud-aws-s3-sync" }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { INITIAL_COMMANDS, TROUBLESHOOTING_ISSUES };
}
