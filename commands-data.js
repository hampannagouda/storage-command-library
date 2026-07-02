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
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { INITIAL_COMMANDS };
}
